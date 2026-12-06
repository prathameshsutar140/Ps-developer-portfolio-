import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const GITHUB_USERNAME = 'prathameshsutar140';
const PORT = Number(process.env.PORT) || 3000;
const CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes

interface GitHubCacheEntry {
  fetchedAt: number;
  data: unknown;
}

let githubCache: GitHubCacheEntry | null = null;
let profileReadmeCache: { fetchedAt: number; markdown: string } | null = null;
const repoDetailsCache = new Map<string, { fetchedAt: number; data: unknown }>();

interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
  website?: string; // honeypot
}

const contactRateLimit = new Map<string, number[]>();

function buildGitHubHeaders(): Record<string, string> {
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'prathamesh-sutar-portfolio',
  };
  if (process.env.GITHUB_TOKEN && process.env.GITHUB_TOKEN.trim().length > 0) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN.trim()}`;
  }
  return headers;
}

interface ActivityDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

function buildPublicActivityHeatmap(
  repos: Array<{ pushed_at?: string; created_at?: string }>,
  events: Array<{ created_at?: string; type?: string }>,
): {
  source: 'public_events_and_repos' | 'github_graphql';
  days: ActivityDay[];
  totalRecordedSignals: number;
} {
  const counts = new Map<string, number>();

  for (const ev of events) {
    if (!ev.created_at) continue;
    const day = ev.created_at.slice(0, 10);
    counts.set(day, (counts.get(day) ?? 0) + 1);
  }

  for (const repo of repos) {
    if (repo.pushed_at) {
      const pDay = repo.pushed_at.slice(0, 10);
      counts.set(pDay, (counts.get(pDay) ?? 0) + 1);
    }
    if (repo.created_at) {
      const cDay = repo.created_at.slice(0, 10);
      counts.set(cDay, (counts.get(cDay) ?? 0) + 1);
    }
  }

  // Last 26 weeks (182 days) ending today
  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);
  const days: ActivityDay[] = [];
  let totalRecordedSignals = 0;

  for (let i = 181; i >= 0; i--) {
    const d = new Date(today.getTime() - i * 86400000);
    const iso = d.toISOString().slice(0, 10);
    const count = counts.get(iso) ?? 0;
    totalRecordedSignals += count;
    let level: 0 | 1 | 2 | 3 | 4 = 0;
    if (count >= 5) level = 4;
    else if (count >= 3) level = 3;
    else if (count === 2) level = 2;
    else if (count === 1) level = 1;
    days.push({ date: iso, count, level });
  }

  return {
    source: 'public_events_and_repos',
    days,
    totalRecordedSignals,
  };
}

async function fetchGraphQLContributions(token: string): Promise<{
  totalContributions: number;
  days: ActivityDay[];
} | null> {
  try {
    const query = `
      query($login: String!) {
        user(login: $login) {
          contributionsCollection {
            contributionCalendar {
              totalContributions
              weeks {
                contributionDays {
                  date
                  contributionCount
                }
              }
            }
          }
        }
      }
    `;
    const res = await fetch('https://api.github.com/graphql', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
        'User-Agent': 'prathamesh-sutar-portfolio',
      },
      body: JSON.stringify({ query, variables: { login: GITHUB_USERNAME } }),
    });
    if (!res.ok) return null;
    const json = (await res.json()) as {
      data?: {
        user?: {
          contributionsCollection?: {
            contributionCalendar?: {
              totalContributions: number;
              weeks: Array<{
                contributionDays: Array<{ date: string; contributionCount: number }>;
              }>;
            };
          };
        };
      };
    };
    const calendar = json.data?.user?.contributionsCollection?.contributionCalendar;
    if (!calendar) return null;

    const allDays = calendar.weeks.flatMap((w) => w.contributionDays);
    const recent = allDays.slice(-182).map((d) => {
      const c = d.contributionCount;
      let level: 0 | 1 | 2 | 3 | 4 = 0;
      if (c >= 8) level = 4;
      else if (c >= 4) level = 3;
      else if (c >= 2) level = 2;
      else if (c >= 1) level = 1;
      return { date: d.date, count: c, level };
    });
    return {
      totalContributions: calendar.totalContributions,
      days: recent,
    };
  } catch {
    return null;
  }
}

async function createApp() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, timestamp: new Date().toISOString() });
  });

  app.get('/api/github/overview', async (req, res) => {
    const forceRefresh = req.query.refresh === '1';
    if (!forceRefresh && githubCache && Date.now() - githubCache.fetchedAt < CACHE_TTL_MS) {
      return res.json(githubCache.data);
    }

    const headers = buildGitHubHeaders();

    try {
      const [userRes, reposRes, eventsRes] = await Promise.all([
        fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, { headers }),
        fetch(
          `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`,
          { headers },
        ),
        fetch(`https://api.github.com/users/${GITHUB_USERNAME}/events/public?per_page=100`, {
          headers,
        }),
      ]);

      const rateLimitRemaining = userRes.headers.get('x-ratelimit-remaining');
      const rateLimitReset = userRes.headers.get('x-ratelimit-reset');

      if (userRes.status === 403 || userRes.status === 429) {
        if (githubCache) {
          return res.json({
            ...(githubCache.data as Record<string, unknown>),
            stale: true,
            rateLimited: true,
          });
        }
        return res.status(429).json({
          error: 'GitHub public API rate limit reached. Please retry shortly.',
          rateLimitRemaining,
          rateLimitReset,
        });
      }

      if (!userRes.ok || !reposRes.ok) {
        return res.status(502).json({
          error: 'Unable to reach GitHub API right now.',
        });
      }

      const user = (await userRes.json()) as Record<string, unknown>;
      const reposRaw = (await reposRes.json()) as Array<Record<string, unknown>>;
      const eventsRaw = eventsRes.ok
        ? ((await eventsRes.json()) as Array<Record<string, unknown>>)
        : [];

      const repos = reposRaw.map((r) => ({
        id: r.id,
        name: r.name,
        full_name: r.full_name,
        description: r.description,
        html_url: r.html_url,
        homepage: r.homepage,
        language: r.language,
        stargazers_count: r.stargazers_count,
        forks_count: r.forks_count,
        topics: Array.isArray(r.topics) ? r.topics : [],
        updated_at: r.updated_at,
        pushed_at: r.pushed_at,
        created_at: r.created_at,
        fork: r.fork,
      }));

      const events = eventsRaw.slice(0, 30).map((e) => ({
        id: e.id,
        type: e.type,
        repo: (e.repo as { name?: string } | undefined)?.name ?? '',
        created_at: e.created_at,
      }));

      let activity = buildPublicActivityHeatmap(
        repos as Array<{ pushed_at?: string; created_at?: string }>,
        events as Array<{ created_at?: string; type?: string }>,
      );

      let graphqlTotalContributions: number | null = null;
      if (process.env.GITHUB_TOKEN && process.env.GITHUB_TOKEN.trim().length > 0) {
        const gql = await fetchGraphQLContributions(process.env.GITHUB_TOKEN.trim());
        if (gql) {
          graphqlTotalContributions = gql.totalContributions;
          activity = {
            source: 'github_graphql',
            days: gql.days,
            totalRecordedSignals: gql.totalContributions,
          };
        }
      }

      const payload = {
        profile: {
          login: user.login,
          name: user.name,
          avatar_url: user.avatar_url,
          html_url: user.html_url,
          bio: user.bio,
          location: user.location,
          public_repos: user.public_repos,
          followers: user.followers,
          following: user.following,
          created_at: user.created_at,
        },
        repos,
        events,
        activity,
        graphqlTotalContributions,
        meta: {
          fetchedAt: new Date().toISOString(),
          rateLimitRemaining,
          rateLimitReset,
        },
      };

      githubCache = {
        fetchedAt: Date.now(),
        data: payload,
      };

      return res.json(payload);
    } catch (err) {
      if (githubCache) {
        return res.json({
          ...(githubCache.data as Record<string, unknown>),
          stale: true,
        });
      }
      return res.status(500).json({
        error: err instanceof Error ? err.message : 'GitHub fetch failed',
      });
    }
  });

  app.get('/api/github/profile-readme', async (req, res) => {
    const force = req.query.refresh === '1';
    if (!force && profileReadmeCache && Date.now() - profileReadmeCache.fetchedAt < CACHE_TTL_MS) {
      return res.json({ markdown: profileReadmeCache.markdown, cached: true });
    }
    try {
      const readmeRes = await fetch(
        `https://raw.githubusercontent.com/${GITHUB_USERNAME}/${GITHUB_USERNAME}/HEAD/README.md`,
        { headers: buildGitHubHeaders() },
      );
      if (!readmeRes.ok) {
        return res.status(readmeRes.status).json({ error: 'Unable to fetch profile README.md.' });
      }
      const markdown = await readmeRes.text();
      profileReadmeCache = { fetchedAt: Date.now(), markdown };
      return res.json({ markdown, cached: false });
    } catch (err) {
      return res.status(500).json({
        error: err instanceof Error ? err.message : 'Failed to fetch profile README.md',
      });
    }
  });

  app.get('/api/github/repo-details', async (req, res) => {
    const repo = typeof req.query.repo === 'string' ? req.query.repo.trim() : '';
    if (!repo || !/^[a-zA-Z0-9._-]+$/.test(repo)) {
      return res.status(400).json({ error: 'Invalid repository name.' });
    }

    const cached = repoDetailsCache.get(repo);
    if (cached && Date.now() - cached.fetchedAt < CACHE_TTL_MS) {
      return res.json(cached.data);
    }

    const headers = buildGitHubHeaders();
    try {
      const [contentsRes, readmeRes] = await Promise.all([
        fetch(`https://api.github.com/repos/${GITHUB_USERNAME}/${repo}/contents`, { headers }),
        fetch(`https://raw.githubusercontent.com/${GITHUB_USERNAME}/${repo}/HEAD/README.md`, {
          headers,
        }),
      ]);

      let files: Array<{
        name: string;
        path: string;
        type: 'file' | 'dir';
        size: number;
        html_url: string;
      }> = [];
      if (contentsRes.ok) {
        const raw = (await contentsRes.json()) as Array<Record<string, unknown>>;
        if (Array.isArray(raw)) {
          files = raw
            .map((item) => ({
              name: String(item.name ?? ''),
              path: String(item.path ?? ''),
              type: (item.type === 'dir' ? 'dir' : 'file') as 'file' | 'dir',
              size: Number(item.size ?? 0),
              html_url: String(item.html_url ?? ''),
            }))
            .sort((a, b) => {
              if (a.type !== b.type) return a.type === 'dir' ? -1 : 1;
              return a.name.localeCompare(b.name);
            });
        }
      }

      const readme = readmeRes.ok ? await readmeRes.text() : null;
      const data = { repo, readme, files };
      repoDetailsCache.set(repo, { fetchedAt: Date.now(), data });
      return res.json(data);
    } catch (err) {
      return res.status(500).json({
        error: err instanceof Error ? err.message : 'Unable to load repository details.',
      });
    }
  });

  app.post('/api/contact', async (req, res) => {
    const ip = req.ip || 'unknown';
    const now = Date.now();
    const recent = (contactRateLimit.get(ip) ?? []).filter((t) => now - t < 10 * 60 * 1000);
    if (recent.length >= 5) {
      return res.status(429).json({
        error: 'Too many messages sent recently. Please wait a few minutes or email directly.',
      });
    }

    const body = req.body as Partial<ContactPayload>;
    if (body.website && body.website.trim().length > 0) {
      // Honeypot triggered — pretend success silently
      return res.json({ ok: true, id: 'accepted' });
    }

    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const subject = typeof body.subject === 'string' ? body.subject.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (name.length < 2 || name.length > 100) {
      return res.status(400).json({ error: 'Please enter a valid name (2–100 characters).' });
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email) || email.length > 160) {
      return res.status(400).json({ error: 'Please enter a valid email address.' });
    }
    if (subject.length < 3 || subject.length > 140) {
      return res.status(400).json({ error: 'Please enter a clear subject (3–140 characters).' });
    }
    if (message.length < 10 || message.length > 4000) {
      return res.status(400).json({ error: 'Message must be between 10 and 4000 characters.' });
    }

    recent.push(now);
    contactRateLimit.set(ip, recent);

    const submission = {
      id: `msg_${now.toString(36)}_${Math.random().toString(36).slice(2, 7)}`,
      name,
      email,
      subject,
      message,
      receivedAt: new Date(now).toISOString(),
    };

    try {
      const dataDir = path.join(__dirname, '.data');
      if (!fs.existsSync(dataDir)) {
        fs.mkdirSync(dataDir, { recursive: true });
      }
      const logFile = path.join(dataDir, 'contact-submissions.json');
      let existing: unknown[] = [];
      if (fs.existsSync(logFile)) {
        try {
          existing = JSON.parse(fs.readFileSync(logFile, 'utf-8')) as unknown[];
          if (!Array.isArray(existing)) existing = [];
        } catch {
          existing = [];
        }
      }
      existing.unshift(submission);
      fs.writeFileSync(logFile, JSON.stringify(existing.slice(0, 200), null, 2), 'utf-8');
    } catch (fsErr) {
      console.error('Contact persistence warning:', fsErr);
    }

    const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();
    if (webhookUrl) {
      try {
        await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            text: `New Portfolio Inquiry from ${name} (${email})\nSubject: ${subject}\n\n${message}`,
            ...submission,
          }),
        });
      } catch (whErr) {
        console.error('Contact webhook warning:', whErr);
      }
    }

    return res.status(201).json({
      ok: true,
      id: submission.id,
      receivedAt: submission.receivedAt,
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.join(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Portfolio server running at http://localhost:${PORT}`);
  });
}

createApp();
