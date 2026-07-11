/**
 * Role constants for a future auth/authorization module.
 * Not used by the scaffold yet — reference when adding JWT, guards, or role middleware.
 */
export const ROLES = {
  USER: 'user',
  ADMIN: 'admin',
} as const;

export type UserRole = (typeof ROLES)[keyof typeof ROLES];
