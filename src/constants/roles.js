/**
 * ===========================================
 * User Roles
 * ===========================================
 */

export const ROLES = Object.freeze({
  ADMIN: "ADMIN",
  LIBRARIAN: "LIBRARIAN",
  STUDENT: "STUDENT",
});

/**
 * Array of all valid roles
 */

export const ALL_ROLES = Object.values(ROLES);

/**
 * Default role assigned during registration
 */

export const DEFAULT_ROLE = ROLES.STUDENT;