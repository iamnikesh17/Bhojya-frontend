"use client";

import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { PlusIcon } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { getErrorMessage } from "@/lib/api/api-error";
import { applyServerErrors } from "@/lib/forms/apply-server-errors";

import { useCreateRestaurant } from "../hooks/use-create-restaurant";
import {
  createRestaurantSchema,
  type CreateRestaurantInput,
} from "../schemas/restaurant.schema";
import { useActiveRestaurantStore } from "../store/active-restaurant.store";

const EMPTY_FORM: CreateRestaurantInput = {
  name: "",
  address: "",
  phone: "",
  currency: "",
};

export function CreateRestaurantDialog() {
  // A "controlled" dialog: WE hold open/closed, so we can close it after a successful create.
  const [open, setOpen] = useState(false);
  const createMutation = useCreateRestaurant();

  const form = useForm<CreateRestaurantInput>({
    resolver: zodResolver(createRestaurantSchema),
    defaultValues: EMPTY_FORM,
  });

  // Radix calls this for every way of closing: Cancel, Esc, clicking outside.
  // Resetting here means the next open always starts with a clean form.
  function handleOpenChange(nextOpen: boolean) {
    setOpen(nextOpen);
    if (!nextOpen) form.reset(EMPTY_FORM);
  }

  function onSubmit(values: CreateRestaurantInput) {
    createMutation.mutate(values, {
      onSuccess: (response) => {
        toast.success(response.message);
        handleOpenChange(false);
        useActiveRestaurantStore
          .getState()
          .setActiveRestaurantId(response.data.id);
        // No manual list update: useCreateRestaurant invalidated the list, so it refetches.
      },
      onError: (error) => {
        const handled = applyServerErrors(error, form);
        if (!handled) toast.error(getErrorMessage(error));
      },
    });
  }

  const isPending = createMutation.isPending;

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button>
          <PlusIcon aria-hidden />
          New restaurant
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>New restaurant</DialogTitle>
          <DialogDescription>
            You&apos;ll be its owner. Only the name is required.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={form.handleSubmit(onSubmit)} noValidate>
          <FieldGroup>
            <Controller
              name="name"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>Name</FieldLabel>
                  <Input
                    {...field}
                    id={field.name}
                    placeholder="Momo House"
                    aria-invalid={fieldState.invalid}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              name="address"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>Address</FieldLabel>
                  <Input
                    {...field}
                    id={field.name}
                    placeholder="Thamel, Kathmandu"
                    aria-invalid={fieldState.invalid}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              name="phone"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>Phone</FieldLabel>
                  <Input
                    {...field}
                    id={field.name}
                    type="tel"
                    placeholder="98XXXXXXXX"
                    aria-invalid={fieldState.invalid}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              name="currency"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>Currency</FieldLabel>
                  <Input
                    {...field}
                    id={field.name}
                    placeholder="NPR"
                    maxLength={3}
                    className="uppercase"
                    aria-invalid={fieldState.invalid}
                  />
                  <FieldDescription>Leave empty for NPR.</FieldDescription>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <DialogFooter>
              <DialogClose asChild>
                <Button type="button" variant="outline" disabled={isPending}>
                  Cancel
                </Button>
              </DialogClose>
              <Button type="submit" disabled={isPending}>
                {isPending ? "Creating…" : "Create restaurant"}
              </Button>
            </DialogFooter>
          </FieldGroup>
        </form>
      </DialogContent>
    </Dialog>
  );
}
