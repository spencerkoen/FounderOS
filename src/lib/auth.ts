export type Role = "OWNER" | "ADMIN" | "MEMBER";

export type SessionContext = {
  userId: string;
  workspaceId: string;
  role: Role;
};

const DEFAULT_SESSION: SessionContext = {
  userId: "user_demo_founder",
  workspaceId: "ws_demo_northstar",
  role: "OWNER"
};

export function getSessionContext(): SessionContext {
  return DEFAULT_SESSION;
}

export function assertWorkspaceRole(required: Role, session: SessionContext): void {
  const rank: Record<Role, number> = { MEMBER: 1, ADMIN: 2, OWNER: 3 };
  if (rank[session.role] < rank[required]) {
    throw new Error(`Insufficient role. Requires ${required}.`);
  }
}
