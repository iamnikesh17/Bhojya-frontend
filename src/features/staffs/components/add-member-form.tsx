"use client";

import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ERROR_CODES, getErrorMessage, isApiError } from "@/lib/api/api-error";
import { applyServerErrors } from "@/lib/forms/apply-server-errors";

import { useAddMember } from "../hooks/use-add-member";
import {
  addMemberSchema,
  type AddMemberInput,
} from "../schemas/add-member.schema";
import { MEMBER_ROLES, ROLE_LABELS } from "../types";

const EMPTY_FORM: AddMemberInput = { email: "", role: "waiter" };

type AddMemberFormProps = {
  restaurantId: string;
};

export function AddMemberForm({ restaurantId }: AddMemberFormProps) {
  const addMemberMutation = useAddMember();

  const form = useForm<AddMemberInput>({
    resolver: zodResolver(addMemberSchema),
    defaultValues: EMPTY_FORM,
  });

  /** Same pattern as the login form: known codes get special treatment, the rest a toast. */
  function handleAddMemberError(error: unknown) {
    if (isApiError(error)) {
      switch (error.code) {
        case ERROR_CODES.NOT_FOUND:
          // It's about the email, so show it UNDER the email field.
          form.setError("email", {
            type: "server",
            message:
              "No Bhojya account uses this email. Ask them to register first.",
          });
          return;

        case ERROR_CODES.INSUFFICIENT_PERMISSION:
          toast.error(
            "Only owners and managers can add staff to this restaurant.",
          );
          return;

        case ERROR_CODES.ACCESS_DENIED:
          // The hook already refreshed the restaurant list.
          toast.error("You're no longer a member of this restaurant.");
          return;
      }
    }

    const handled = applyServerErrors(error, form);
    if (!handled) toast.error(getErrorMessage(error));
  }

  function onSubmit(input: AddMemberInput) {
    addMemberMutation.mutate(
      { restaurantId, input },
      {
        onSuccess: (response) => {
          // Also covers "already a member": the backend returns 200 with their membership.
          toast.success(response.message);
          form.reset(EMPTY_FORM);
        },
        onError: handleAddMemberError,
      },
    );
  }

  const isPending = addMemberMutation.isPending;

  return (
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
                autoComplete="off"
                placeholder="staff@restaurant.com"
                aria-invalid={fieldState.invalid}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Controller
          name="role"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>Role</FieldLabel>
              {/* Select isn't a native input, so we connect value/onChange by hand instead of {...field}. */}
              <Select
                name={field.name}
                value={field.value}
                onValueChange={field.onChange}
              >
                <SelectTrigger
                  id={field.name}
                  aria-invalid={fieldState.invalid}
                  onBlur={field.onBlur}
                >
                  <SelectValue placeholder="Pick a role" />
                </SelectTrigger>
                <SelectContent>
                  {MEMBER_ROLES.map((role) => (
                    <SelectItem key={role} value={role}>
                      {ROLE_LABELS[role]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Button type="submit" disabled={isPending} className="w-full sm:w-auto">
          {isPending ? "Adding…" : "Add member"}
        </Button>
      </FieldGroup>
    </form>
  );
}
