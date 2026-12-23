"use client";

import Link from "next/link";
import { Controller, useForm, type UseFormReturn } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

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
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";

import { itemFormSchema, type ItemFormInput } from "../schemas/item.schema";

type ItemFormProps = {
  defaultValues: ItemFormInput;
  isPending: boolean;
  submitLabel: string;
  cancelHref: string;
  /** Edit mode: "Save" stays disabled until something changes. */
  requireChanges?: boolean;
  /** The form is passed back so the page can set server errors or reset() after a save. */
  onSubmit: (values: ItemFormInput, form: UseFormReturn<ItemFormInput>) => void;
};

/**
 * ONE form for create AND edit. It doesn't know which it is, or what an API is:
 * it gets starting values and hands back valid values. The pages decide what to do with them.
 * Step 5 adds the "Options" card here, step 6 the "Photo" card.
 */
export function ItemForm({
  defaultValues,
  isPending,
  submitLabel,
  cancelHref,
  requireChanges,
  onSubmit,
}: ItemFormProps) {
  const form = useForm<ItemFormInput>({
    resolver: zodResolver(itemFormSchema),
    defaultValues,
  });

  const { isDirty } = form.formState;

  return (
    <form
      onSubmit={form.handleSubmit((values) => onSubmit(values, form))}
      noValidate
      className="space-y-6"
    >
      <Card>
        <CardHeader>
          <CardTitle>Details</CardTitle>
          <CardDescription>What customers see on the menu.</CardDescription>
        </CardHeader>
        <CardContent>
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
                    placeholder="Chicken momo"
                    aria-invalid={fieldState.invalid}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              name="description"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>Description</FieldLabel>
                  <Textarea
                    {...field}
                    id={field.name}
                    rows={3}
                    placeholder="10 pieces, served with tomato achar"
                    aria-invalid={fieldState.invalid}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              name="price"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>Price</FieldLabel>
                  <div className="relative">
                    <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-sm text-muted-foreground">
                      Rs
                    </span>
                    {/*
                      type="text", NOT type="number": a number input turns "450.50" into 450.5
                      and lets the browser decide what's valid. We want the exact text, so that
                      rupeesToPaisa can convert it without floats. inputMode="decimal" still gives
                      phones the number keyboard.
                    */}
                    <Input
                      {...field}
                      id={field.name}
                      type="text"
                      inputMode="decimal"
                      placeholder="450.00"
                      className="pl-9 tabular-nums"
                      aria-invalid={fieldState.invalid}
                    />
                  </div>
                  <FieldDescription>
                    In rupees. Up to 2 decimals.
                  </FieldDescription>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              name="isAvailable"
              control={form.control}
              render={({ field }) => (
                <Field orientation="horizontal">
                  <FieldContent>
                    <FieldLabel htmlFor={field.name}>Available</FieldLabel>
                    <FieldDescription>
                      Turn off when it runs out. It stays on the menu, greyed
                      out.
                    </FieldDescription>
                  </FieldContent>
                  {/* A Switch has no text value: wire checked/onCheckedChange instead of {...field}. */}
                  <Switch
                    id={field.name}
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </Field>
              )}
            />
          </FieldGroup>
        </CardContent>
      </Card>

      <div className="flex justify-end gap-2">
        <Button asChild variant="outline">
          <Link href={cancelHref}>Cancel</Link>
        </Button>
        <Button
          type="submit"
          disabled={isPending || (requireChanges && !isDirty)}
        >
          {isPending ? "Saving…" : submitLabel}
        </Button>
      </div>
    </form>
  );
}
