import { Suspense } from "react";
import type { Metadata } from "next";
import { z } from "zod";

import { LoginForm } from "@/features/auth/components/login-form";

export const metadata: Metadata = {
  title: "Log in | Bhojya",
};

type LoginPageProps = {
  searchParams: Promise<{ email?: string | string[] }>;
};

export default function LoginPage({ searchParams }: LoginPageProps) {
  return (
    <Suspense
      fallback={
        <p className="text-center text-sm text-muted-foreground">Loading…</p>
      }
    >
      <LoginContent searchParams={searchParams} />
    </Suspense>
  );
}

async function LoginContent({ searchParams }: LoginPageProps) {
  const { email } = await searchParams;

  // ?email= is optional here: use it to pre-fill only if it's a real email.
  const parsed = z.email().safeParse(email);
  const defaultEmail = parsed.success ? parsed.data : "";

  return <LoginForm defaultEmail={defaultEmail} />;
}
