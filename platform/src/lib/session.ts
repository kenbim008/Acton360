import type { UserRole } from "@prisma/client";

export interface SessionPayload {
  sub: string;
  email: string;
  role: UserRole;
  fullName: string;
}
