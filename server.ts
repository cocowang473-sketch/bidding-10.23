import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import express, { Request, Response } from 'express';

interface AuthUser {
  id: string;
  username: string;
  displayName: string;
  role: string;
  department: string;
}

interface StoredCredential {
  username: string;
  displayName: string;
  salt: string;
  passwordHashHex: string;
  role: string;
  department: string;
}

interface SessionRecord {
  token: string;
  user: AuthUser;
  expiresAt: number;
}

const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';
const TOKEN_DAYS = Math.max(1, Number(process.env.AUTH_TOKEN_DAYS) || 7);
const SESSION_TTL_MS = TOKEN_DAYS * 24 * 60 * 60 * 1000;

let claimedAdmin: StoredCredential | null = null;
const sessions = new Map<string, SessionRecord>();

function hashScrypt(password: string, salt: string): Buffer {
  return crypto.scryptSync(password, salt, 64);
}

function constantTimeStringEqual(a: string, b: string): boolean {
  const hashA = crypto.createHash('sha256').update(a, 'utf8').digest();
  const hashB = crypto.createHash('sha256').update(b, 'utf8').digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

function isPlaceholderSecret(val: string): boolean {
  const lower = val.trim().toLowerCase();
  if (!lower) return true;
  if (lower === '...' || (lower.startsWith('<') && lower.endsWith('>'))) {
    return true;
  }
  return /^(changeme|your_|example|replace_|todo)/.test(lower);
}

function getEnvCredential(): {
  username: string;
  password: string;
  displayName: string;
} | null {
  const envPassword = (process.env.AUTH_PASSWORD || '').trim();
  if (isPlaceholderSecret(envPassword)) return null;
  const envUsername = (process.env.AUTH_USERNAME || 'admin').trim() || 'admin';
  const envDisplayName = (process.env.AUTH_DISPLAY_NAME || '商务造价管理员').trim();
  return {
    username: envUsername,
    password: envPassword,
    displayName: envDisplayName,
  };
}

function isAuthInitialized(): boolean {
  return Boolean(getEnvCredential() || claimedAdmin);
}

function createSession(user: AuthUser): SessionRecord {
  const token = crypto.randomBytes(32).toString('hex');
  const record: SessionRecord = {
    token,
    user,
    expiresAt: Date.now() + SESSION_TTL_MS,
  };
  sessions.set(token, record);
  return record;
}

function extractBearerToken(req: Request): string | null {
  const header = req.headers.authorization || '';
  if (!header.toLowerCase().startsWith('bearer ')) return null;
  const token = header.slice(7).trim();
  return token || null;
}

function getActiveSession(req: Request): SessionRecord | null {
  const token = extractBearerToken(req);
  if (!token) return null;
  const record = sessions.get(token);
  if (!record) return null;
  if (Date.now() > record.expiresAt) {
    sessions.delete(token);
    return null;
  }
  return record;
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '1mb' }));

  // Check whether an account has been configured or claimed yet
  app.get('/api/auth/status', (_req: Request, res: Response) => {
    const envConfigured = Boolean(getEnvCredential());
    const initialized = isAuthInitialized();
    res.json({
      initialized,
      requiresSetup: false,
      envConfigured,
      registrationEnabled: false,
    });
  });

  // One-time first-run admin setup when no env password is set and no admin has been claimed
  app.post('/api/auth/setup', (req: Request, res: Response) => {
    if (isAuthInitialized()) {
      return res.status(409).json({
        detail: '系统账号已完成初始化，且不开放注册功能，请直接登录。',
      });
    }

    const username = typeof req.body?.username === 'string' ? req.body.username.trim() : '';
    const displayName =
      typeof req.body?.displayName === 'string' ? req.body.displayName.trim() : '';
    const password = typeof req.body?.password === 'string' ? req.body.password : '';

    if (username.length < 3 || username.length > 128) {
      return res.status(400).json({ detail: '账号长度需在 3 到 128 个字符之间。' });
    }
    if (!/^[a-zA-Z0-9._@+-]+$/.test(username)) {
      return res.status(400).json({ detail: '账号仅支持字母、数字及 @ . _ + - 字符。' });
    }
    if (password.length < 8 || password.length > 128) {
      return res.status(400).json({ detail: '密码长度需在 8 到 128 个字符之间。' });
    }

    const salt = crypto.randomBytes(16).toString('hex');
    const derived = hashScrypt(password, salt);

    claimedAdmin = {
      username,
      displayName: displayName || (username.includes('@') ? username.split('@')[0] : username),
      salt,
      passwordHashHex: derived.toString('hex'),
      role: '管理员',
      department: '国际工程招投标造价部',
    };

    const user: AuthUser = {
      id: 'usr-admin-1',
      username: claimedAdmin.username,
      displayName: claimedAdmin.displayName,
      role: claimedAdmin.role,
      department: claimedAdmin.department,
    };
    const session = createSession(user);

    return res.status(201).json({
      token: session.token,
      expiresAt: session.expiresAt,
      user: session.user,
    });
  });

  // Standard account & password login (no self-registration)
  app.post('/api/auth/login', (req: Request, res: Response) => {
    const username = typeof req.body?.username === 'string' ? req.body.username.trim() : '';
    const password = typeof req.body?.password === 'string' ? req.body.password : '';

    if (!username || !password) {
      return res.status(400).json({ detail: '请输入邮箱账号和密码。' });
    }

    const envCred = getEnvCredential();
    if (envCred) {
      const userMatches = constantTimeStringEqual(
        username.toLowerCase(),
        envCred.username.toLowerCase()
      );
      const passMatches = constantTimeStringEqual(password, envCred.password);
      if (!userMatches || !passMatches) {
        return res.status(401).json({ detail: '账号或密码错误，请核对后重试。' });
      }
      const user: AuthUser = {
        id: 'usr-env-admin',
        username: envCred.username,
        displayName: envCred.displayName,
        role: '管理员',
        department: '国际工程招投标造价部',
      };
      const session = createSession(user);
      return res.json({
        token: session.token,
        expiresAt: session.expiresAt,
        user: session.user,
      });
    }

    // First-run preview claim when no env password is configured yet
    if (!claimedAdmin) {
      if (username.length < 3 || username.length > 128) {
        return res.status(400).json({ detail: '账号长度需在 3 到 128 个字符之间。' });
      }
      if (!/^[a-zA-Z0-9._@+-]+$/.test(username)) {
        return res.status(400).json({ detail: '账号仅支持字母、数字及 @ . _ + - 字符。' });
      }
      if (password.length < 8 || password.length > 128) {
        return res.status(400).json({
          detail: '首次登录需使用至少 8 位字符的密码以完成账号初始化。',
        });
      }

      const salt = crypto.randomBytes(16).toString('hex');
      const derived = hashScrypt(password, salt);
      claimedAdmin = {
        username,
        displayName: username.includes('@') ? username.split('@')[0] : username,
        salt,
        passwordHashHex: derived.toString('hex'),
        role: '管理员',
        department: '国际工程招投标造价部',
      };

      const user: AuthUser = {
        id: 'usr-admin-1',
        username: claimedAdmin.username,
        displayName: claimedAdmin.displayName,
        role: claimedAdmin.role,
        department: claimedAdmin.department,
      };
      const session = createSession(user);
      return res.json({
        token: session.token,
        expiresAt: session.expiresAt,
        user: session.user,
      });
    }

    const userMatches = constantTimeStringEqual(
      username.toLowerCase(),
      claimedAdmin.username.toLowerCase()
    );
    const derived = hashScrypt(password, claimedAdmin.salt);
    const storedBuf = Buffer.from(claimedAdmin.passwordHashHex, 'hex');
    const passMatches =
      derived.length === storedBuf.length && crypto.timingSafeEqual(derived, storedBuf);

    if (!userMatches || !passMatches) {
      return res.status(401).json({ detail: '账号或密码错误，请核对后重试。' });
    }

    const user: AuthUser = {
      id: 'usr-admin-1',
      username: claimedAdmin.username,
      displayName: claimedAdmin.displayName,
      role: claimedAdmin.role,
      department: claimedAdmin.department,
    };
    const session = createSession(user);
    return res.json({
      token: session.token,
      expiresAt: session.expiresAt,
      user: session.user,
    });
  });

  // Verify current session
  app.get('/api/auth/me', (req: Request, res: Response) => {
    const session = getActiveSession(req);
    if (!session) {
      return res.status(401).json({ detail: '未登录或会话已过期' });
    }
    return res.json({ user: session.user, expiresAt: session.expiresAt });
  });

  // Revoke session token
  app.post('/api/auth/logout', (req: Request, res: Response) => {
    const token = extractBearerToken(req);
    if (token) {
      sessions.delete(token);
    }
    return res.json({ ok: true });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(import.meta.dirname, 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('/{*splat}', (req: Request, res: Response) => {
        if (req.path.startsWith('/api/')) {
          return res.status(404).json({ detail: 'Not found' });
        }
        return res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  app.listen(PORT, HOST, () => {
    console.log(`BidCraft server listening on http://${HOST}:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
