/** The single list of roles. The type, the Zod schema and the select options all come from it. */
export const MEMBER_ROLES = ["owner", "manager", "waiter", "chef"] as const;

export type MemberRole = (typeof MEMBER_ROLES)[number];

export const ROLE_LABELS: Record<MemberRole, string> = {
  owner: "Owner",
  manager: "Manager",
  waiter: "Waiter",
  chef: "Chef",
};

export type Membership = {
  id: string;
  userId: string;
  role: MemberRole;
};
