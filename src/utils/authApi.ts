export interface AuthUser {
  id: string;
  username: string;
  displayName: string;
  role: string;
  department: string;
}

export interface AuthStatusResponse {
  initialized: boolean;
  requiresSetup: boolean;
  envConfigured: boolean;
  registrationEnabled: boolean;
}

export interface AuthSessionResponse {
  token: string;
  expiresAt: number;
  user: AuthUser;
}

// Keep session token strictly in JS memory (never localStorage/sessionStorage)
let inMemoryToken: string | null = null;

export function getAuthToken(): string | null {
  return inMemoryToken;
}

export function setAuthToken(token: string | null): void {
  inMemoryToken = token;
}

async function parseApiError(res: Response): Promise<string> {
  try {
    const body = await res.json();
    if (body && typeof body === 'object' && typeof body.detail === 'string') {
      return body.detail;
    }
  } catch {
    // ignore JSON parse failure
  }
  return `${res.status} ${res.statusText}`;
}

export async function getAuthStatus(): Promise<AuthStatusResponse> {
  const res = await fetch('/api/auth/status', { method: 'GET' });
  if (!res.ok) {
    throw new Error(await parseApiError(res));
  }
  return res.json();
}

export async function setupInitialAdmin(payload: {
  username: string;
  displayName: string;
  password: string;
}): Promise<AuthSessionResponse> {
  const res = await fetch('/api/auth/setup', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    throw new Error(await parseApiError(res));
  }
  const data = (await res.json()) as AuthSessionResponse;
  setAuthToken(data.token);
  return data;
}

export async function loginAccount(
  username: string,
  password: string
): Promise<AuthSessionResponse> {
  const res = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });
  if (!res.ok) {
    throw new Error(await parseApiError(res));
  }
  const data = (await res.json()) as AuthSessionResponse;
  setAuthToken(data.token);
  return data;
}

export async function fetchCurrentUser(): Promise<AuthUser | null> {
  if (!inMemoryToken) return null;
  const res = await fetch('/api/auth/me', {
    method: 'GET',
    headers: { Authorization: `Bearer ${inMemoryToken}` },
  });
  if (!res.ok) {
    setAuthToken(null);
    return null;
  }
  const data = (await res.json()) as { user: AuthUser };
  return data.user;
}

export async function logoutAccount(): Promise<void> {
  const token = inMemoryToken;
  setAuthToken(null);
  if (!token) return;
  try {
    await fetch('/api/auth/logout', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
    });
  } catch {
    // Best-effort server session revocation
  }
}
