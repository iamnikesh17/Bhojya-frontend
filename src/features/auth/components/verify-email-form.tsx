"use client";

import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { REGEXP_ONLY_DIGITS } from "input-otp";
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
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { ROUTES } from "@/constants/routes";
import { getErrorMessage } from "@/lib/api/api-error";
import { applyServerErrors } from "@/lib/forms/apply-server-errors";

import { useVerifyEmail } from "../hooks/use-verify-email";
import { verifySchema, type VerifyInput } from "../schemas/auth.schema";

const OTP_LENGTH = 5;

type VerifyEmailFormProps = {
  email: string;
};

export function VerifyEmailForm({ email }: VerifyEmailFormProps) {
  const router = useRouter();
  const verifyMutation = useVerifyEmail();

  const form = useForm<VerifyInput>({
    resolver: zodResolver(verifySchema),
    // email is part of the request but not something the user types here.
    defaultValues: { email, otp: "" },
  });

  function onSubmit(values: VerifyInput) {
    verifyMutation.mutate(values, {
      onSuccess: (response) => {
        toast.success(response.message);
        // replace (not push): the Back button shouldn't return to a used OTP screen.
        router.replace(`${ROUTES.login}?email=${encodeURIComponent(email)}`);
      },
      onError: (error) => {
        form.resetField("otp");
        const handled = applyServerErrors(error, form);
        if (!handled) toast.error(getErrorMessage(error));
      },
    });
  }

  const isPending = verifyMutation.isPending;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Verify your email</CardTitle>
        <CardDescription>
          We sent a {OTP_LENGTH}-digit code to{" "}
          <span className="font-medium text-foreground">{email}</span>.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form onSubmit={form.handleSubmit(onSubmit)} noValidate>
          <FieldGroup>
            <Controller
              name="otp"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field
                  data-invalid={fieldState.invalid}
                  className="items-center"
                >
                  <FieldLabel htmlFor={field.name} className="sr-only">
                    Verification code
                  </FieldLabel>
                  <InputOTP
                    id={field.name}
                    maxLength={OTP_LENGTH}
                    pattern={REGEXP_ONLY_DIGITS}
                    value={field.value}
                    onChange={field.onChange}
                    onBlur={field.onBlur}
                    // Submit automatically once all 5 digits are typed or pasted.
                    onComplete={() => form.handleSubmit(onSubmit)()}
                    disabled={isPending}
                    aria-invalid={fieldState.invalid}
                    autoFocus
                  >
                    <InputOTPGroup>
                      {Array.from({ length: OTP_LENGTH }, (_, index) => (
                        <InputOTPSlot key={index} index={index} />
                      ))}
                    </InputOTPGroup>
                  </InputOTP>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Button type="submit" className="w-full" disabled={isPending}>
              {isPending ? "Verifying…" : "Verify email"}
            </Button>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  );
}
