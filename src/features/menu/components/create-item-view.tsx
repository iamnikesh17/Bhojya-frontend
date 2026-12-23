"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeftIcon } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import { getErrorMessage } from "@/lib/api/api-error";
import { applyServerErrors } from "@/lib/forms/apply-server-errors";

import { EMPTY_ITEM_FORM } from "../api/menu.mappers";
import { useCanManageMenu } from "../hooks/use-can-manage-menu";
import { useCreateItem } from "../hooks/use-create-item";
import { ItemForm } from "./item-form";

export function CreateItemView() {
  const router = useRouter();
  const categoryId = useSearchParams().get("category");
  const createMutation = useCreateItem();
  const canManage = useCanManageMenu();

  const backHref = categoryId
    ? `${ROUTES.menu}?category=${categoryId}`
    : ROUTES.menu;

  // Someone typed /menu/items/new by hand. Without a category there's nowhere to put the item.
  if (!categoryId) {
    return (
      <div className="rounded-lg border border-dashed p-8 text-center">
        <p className="mb-4 text-sm text-muted-foreground">
          Pick a category first, then add items to it.
        </p>
        <Button asChild variant="outline">
          <Link href={ROUTES.menu}>Go to menu</Link>
        </Button>
      </div>
    );
  }

  if (canManage === false) {
    return (
      <p className="text-sm text-muted-foreground">
        Only owners and managers can add menu items.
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
      <h1 className="text-2xl font-semibold">New item</h1>

      <ItemForm
        defaultValues={EMPTY_ITEM_FORM}
        isPending={createMutation.isPending}
        submitLabel="Create item"
        cancelHref={backHref}
        onSubmit={(values, form) =>
          createMutation.mutate(
            { categoryId, form: values },
            {
              onSuccess: (response) => {
                toast.success(response.message);
                // replace: Back from the menu shouldn't land on an empty "new item" form.
                router.replace(backHref);
              },
              onError: (error) => {
                // ERR-0002 with per-field meta -> red text under the field. Anything else
                // (ERR-0106 no permission, ERR-0001 category gone) -> a toast.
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
