export type User = {
  id: string;
  email: string;
  name: string;
  isVerified: boolean;
};

export type AuthUser = Pick<User, "id" | "email" | "name">;

export type VerifyResult = Pick<User, "id" | "email" | "isVerified">;
