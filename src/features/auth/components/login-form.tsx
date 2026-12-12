"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { ROUTES } from "@/constants/routes";
import { ERROR_CODES, getErrorMessage, isApiError } from "@/lib/api/api-error";
import { applyServerErrors } from "@/lib/forms/apply-server-errors";

import { useLogin } from "../hooks/use-login";
import { loginSchema, type LoginInput } from "../schemas/auth.schema";

type LoginFormProps = {
  defaultEmail?: string;
};

export function LoginForm({ defaultEmail = "" }: LoginFormProps) {
  const router = useRouter();
  const loginMutation = useLogin();

  const form = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: defaultEmail, password: "" },
  });

  function handleLoginError(error: unknown, values: LoginInput) {
    if (isApiError(error)) {
      switch (error.code) {
        case ERROR_CODES.EMAIL_NOT_VERIFIED:
          toast.info(error.message);
          router.push(
            `${ROUTES.verify}?email=${encodeURIComponent(values.email)}`,
          );
          return;

        case ERROR_CODES.INVALID_CREDENTIALS:
          // Not tied to one field: we don't reveal whether email or password was wrong.
          form.setError("root", { type: "server", message: error.message });
          form.resetField("password");
          return;
      }
    }

    const handled = applyServerErrors(error, form);
    if (!handled) toast.error(getErrorMessage(error));
  }

  function onSubmit(values: LoginInput) {
    loginMutation.mutate(values, {
      onSuccess: (response) => {
        toast.success(response.message);
        router.replace(ROUTES.dashboard);
      },
      onError: (error) => handleLoginError(error, values),
    });
  }

  const isPending = loginMutation.isPending;
  const rootError = form.formState.errors.root;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Welcome back</CardTitle>
        <CardDescription>Log in to your Bhojya account.</CardDescription>
      </CardHeader>

      <CardContent>
        <form onSubmit={form.handleSubmit(onSubmit)} noValidate>
          <FieldGroup>
            <Controller
              name="email"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>Email</FieldLabel>
                  <Input
                    {...field}
                    id={field.name}
                    type="email"
                    autoComplete="email"
                    placeholder="you@restaurant.com"
                    aria-invalid={fieldState.invalid}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              name="password"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>Password</FieldLabel>
                  <Input
                    {...field}
                    id={field.name}
                    type="password"
                    autoComplete="current-password"
                    aria-invalid={fieldState.invalid}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            {rootError && (
              <FieldError className="text-center">
                {rootError.message}
              </FieldError>
            )}

            <Button type="submit" className="w-full" disabled={isPending}>
              {isPending ? "Logging in…" : "Log in"}
            </Button>

            <p className="text-center text-sm text-muted-foreground">
              New to Bhojya?{" "}
              <Link
                href={ROUTES.register}
                className="font-medium text-foreground underline-offset-4 hover:underline"
              >
                Create an account
              </Link>
            </p>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  );
}
