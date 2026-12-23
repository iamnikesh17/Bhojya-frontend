"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeftIcon } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import { ERROR_CODES, getErrorMessage, isApiError } from "@/lib/api/api-error";
import { applyServerErrors } from "@/lib/forms/apply-server-errors";

import { toItemBody, toItemFormValues } from "../api/menu.mappers";
import { useCanManageMenu } from "../hooks/use-can-manage-menu";
import { useItem } from "../hooks/use-item";
import { useUpdateItem } from "../hooks/use-update-item";
import { DeleteItemDialog } from "./delete-item-dialog";
import { ItemForm } from "./item-form";

export function EditItemView() {
  // [itemId] in the folder name -> useParams().itemId
  const { itemId } = useParams<{ itemId: string }>();
  const router = useRouter();
  const itemQuery = useItem(itemId);
  const updateMutation = useUpdateItem();
  const canManage = useCanManageMenu();

  if (itemQuery.isPending)
    return <p className="text-sm text-muted-foreground">Loading item…</p>;

  if (itemQuery.isError) {
    const notFound =
      isApiError(itemQuery.error) &&
      itemQuery.error.code === ERROR_CODES.NOT_FOUND;
    return (
      <div className="rounded-lg border border-dashed p-8 text-center">
        <p className="mb-4 text-sm text-muted-foreground">
          {notFound
            ? "This item doesn't exist any more."
            : getErrorMessage(itemQuery.error)}
        </p>
        <Button asChild variant="outline">
          <Link href={ROUTES.menu}>Back to menu</Link>
        </Button>
      </div>
    );
  }

  const item = itemQuery.data;
  const backHref = `${ROUTES.menu}?category=${item.categoryId}`;

  if (canManage === false) {
    return (
      <p className="text-sm text-muted-foreground">
        Only owners and managers can edit menu items.
      </p>
    );
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <Button asChild variant="ghost" size="sm" className="-ml-2">
        <Link href={backHref}>
          <ArrowLeftIcon aria-hidden />
          Back to menu
        </Link>
      </Button>
      <div className="flex items-center justify-between gap-4">
        <h1 className="truncate text-2xl font-semibold">Edit {item.name}</h1>
        <DeleteItemDialog
          item={item}
          onDeleted={() => router.replace(backHref)}
        />
      </div>

      <ItemForm
        // Paisa -> rupee text, null -> "", groups -> form rows. One converter, one place.
        defaultValues={toItemFormValues(item)}
        isPending={updateMutation.isPending}
        submitLabel="Save changes"
        cancelHref={backHref}
        requireChanges
        onSubmit={(values, form) =>
          updateMutation.mutate(
            // The WHOLE body, every time: modifierGroups is replaced, never merged, on the server.
            { itemId: item.id, body: toItemBody(values) },
            {
              onSuccess: (response) => {
                toast.success(response.message);
                // After a save the SERVER's copy is the truth (new modifier ids, trimmed text).
                // reset() makes it the form's new starting point, so isDirty is false again.
                form.reset(toItemFormValues(response.data));
              },
              onError: (error) => {
                if (!applyServerErrors(error, form))
                  toast.error(getErrorMessage(error));
              },
            },
          )
        }
      />
    </div>
  );
}
