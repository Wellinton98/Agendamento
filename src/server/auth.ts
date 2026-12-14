import {
  randomBytes,
  scryptSync,
  timingSafeEqual,
} from 'node:crypto';
import { db } from './db.ts';

const SESSION_DAYS = 7;
const KEY_LENGTH = 64;

export interface AuthenticatedUser {
  id: number;
  negocio_id: number;
  nome: string;
  email: string;
  role: 'owner' | 'staff';
}

export function hashPassword(password: string): string {
  if (password.length < 10 || password.length > 128) {
    throw new Error('A senha deve ter entre 10 e 128 caracteres.');
  }
  const salt = randomBytes(16).toString('hex');
  const derived = scryptSync(password, salt, KEY_LENGTH).toString('hex');
  return `scrypt:${salt}:${derived}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const [scheme, salt, expectedHex] = stored.split(':');
  if (scheme !== 'scrypt' || !salt || !expectedHex) return false;
  try {
    const expected = Buffer.from(expectedHex, 'hex');
    const actual = scryptSync(password, salt, KEY_LENGTH);
    return expected.length === actual.length && timingSafeEqual(expected, actual);
  } catch {
    return false;
  }
}

export function createSession(userId: number): { token: string; expiresAt: string } {
  const token = randomBytes(32).toString('hex');
  const expiresAt = new Date(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000).toISOString();
  db.prepare('INSERT INTO sessao (usuario_id, token_hash, expira_em) VALUES (?, ?, ?)')
    .run(userId, hashToken(token), expiresAt);
  return { token, expiresAt };
}

export function hashToken(token: string): string {
  return scryptSync(token, 'agenda-session-token-v1', 32).toString('hex');
}

export function getSessionUser(token: string): AuthenticatedUser | null {
  const row = db.prepare(`
    SELECT u.id, u.negocio_id, u.nome, u.email, u.role
    FROM sessao s
    JOIN usuario u ON u.id = s.usuario_id
    WHERE s.token_hash = ? AND s.expira_em > ?
      AND u.ativo = 1
  `).get(hashToken(token), new Date().toISOString()) as AuthenticatedUser | undefined;
  return row ?? null;
}

export function revokeSession(token: string): void {
  db.prepare('DELETE FROM sessao WHERE token_hash = ?').run(hashToken(token));
}
