import { Suspense } from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { z } from "zod";

import { ROUTES } from "@/constants/routes";
import { VerifyEmailForm } from "@/features/auth/components/verify-email-form";

export const metadata: Metadata = {
  title: "Verify email | Bhojya",
};

type VerifyPageProps = {
  searchParams: Promise<{ email?: string | string[] }>;
};

export default function VerifyPage({ searchParams }: VerifyPageProps) {
  // The search params are only known at request time, so this part
  // streams in; everything outside the Suspense is prerendered.
  return (
    <Suspense
      fallback={
        <p className="text-center text-sm text-muted-foreground">Loading…</p>
      }
    >
      <VerifyContent searchParams={searchParams} />
    </Suspense>
  );
}

async function VerifyContent({ searchParams }: VerifyPageProps) {
  const { email } = await searchParams;

  // Never trust the URL: anyone can type /verify?email=whatever.
  const parsed = z.email().safeParse(email);
  if (!parsed.success) redirect(ROUTES.register);

  return <VerifyEmailForm email={parsed.data} />;
}
