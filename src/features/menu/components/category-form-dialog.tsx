"use client";

import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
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

import { useCreateCategory } from "../hooks/use-create-category";
import { useUpdateCategory } from "../hooks/use-update-category";
import {
  categoryFormSchema,
  type CategoryFormInput,
} from "../schemas/category.schema";
import type { Category } from "../types";

type CategoryFormDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  restaurantId: string;
  /** Given = rename this category. Missing = create a new one. ONE dialog, two jobs. */
  category?: Category;
  /** Where a new category goes by default: after the last one. */
  nextSortOrder: number;
  /** Called with the new category's id after a create, so the page can select it. */
  onCreated?: (categoryId: string) => void;
};

export function CategoryFormDialog({
  open,
  onOpenChange,
  ...formProps
}: CategoryFormDialogProps) {
  const isEdit = formProps.category !== undefined;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>{isEdit ? "Edit category" : "New category"}</DialogTitle>
          <DialogDescription>
            Categories group your menu, like Starters or Drinks.
          </DialogDescription>
        </DialogHeader>
        {/*
          The form lives INSIDE DialogContent. Radix unmounts the content when the dialog
          closes, so every open starts with a fresh useForm and fresh defaultValues.
          No manual reset needed (compare with CreateRestaurantDialog).
        */}
        <CategoryForm {...formProps} onDone={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  );
}

type CategoryFormProps = Omit<
  CategoryFormDialogProps,
  "open" | "onOpenChange"
> & {
  onDone: () => void;
};

function CategoryForm({
  restaurantId,
  category,
  nextSortOrder,
  onCreated,
  onDone,
}: CategoryFormProps) {
  const createMutation = useCreateCategory();
  const updateMutation = useUpdateCategory();

  const form = useForm<CategoryFormInput>({
    resolver: zodResolver(categoryFormSchema),
    defaultValues: category
      ? {
          name: category.name,
          sortOrder: category.sortOrder,
          isActive: category.isActive,
        }
      : { name: "", sortOrder: nextSortOrder, isActive: true },
  });

  function handleError(error: Error) {
    const handled = applyServerErrors(error, form);
    // ERR-0106 lands here: getErrorMessage already knows its friendly text.
    if (!handled) toast.error(getErrorMessage(error));
  }

  function onSubmit(values: CategoryFormInput) {
    if (category) {
      // Edit sends only what this form changes. isActive has its own switch in the list.
      updateMutation.mutate(
        {
          restaurantId,
          categoryId: category.id,
          input: { name: values.name, sortOrder: values.sortOrder },
        },
        {
          onSuccess: (response) => {
            toast.success(response.message);
            onDone();
          },
          onError: handleError,
        },
      );
      return;
    }

    createMutation.mutate(
      { restaurantId, input: values },
      {
        onSuccess: (response) => {
          toast.success(response.message);
          onCreated?.(response.data.id);
          onDone();
        },
        onError: handleError,
      },
    );
  }

  const isPending = createMutation.isPending || updateMutation.isPending;

  return (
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
                placeholder="Momo"
                autoFocus
                aria-invalid={fieldState.invalid}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Controller
          name="sortOrder"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>Position</FieldLabel>
              <Input
                {...field}
                id={field.name}
                type="number"
                min={0}
                // An input ALWAYS gives text. Turn it into a number before RHF stores it,
                // because the schema expects a number. Empty box -> NaN -> "Enter a number".
                onChange={(event) => field.onChange(event.target.valueAsNumber)}
                value={Number.isNaN(field.value) ? "" : field.value}
                aria-invalid={fieldState.invalid}
              />
              <FieldDescription>Lower numbers show first.</FieldDescription>
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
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
            {isPending ? "Saving…" : category ? "Save" : "Create category"}
          </Button>
        </DialogFooter>
      </FieldGroup>
    </form>
  );
}
