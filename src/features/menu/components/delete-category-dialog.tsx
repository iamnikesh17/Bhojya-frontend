"use client";

import { toast } from "sonner";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { getErrorMessage } from "@/lib/api/api-error";

import { useCategoryItemCount } from "../hooks/use-category-item-count";
import { useDeleteCategory } from "../hooks/use-delete-category";
import type { Category } from "../types";

type DeleteCategoryDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  restaurantId: string;
  category: Category;
};

/** AlertDialog, not Dialog: it's for "are you sure?" and can't be closed by clicking outside. */
export function DeleteCategoryDialog({
  open,
  onOpenChange,
  restaurantId,
  category,
}: DeleteCategoryDialogProps) {
  const deleteMutation = useDeleteCategory();
  const itemCount = useCategoryItemCount(category.id, open);

  function handleDelete(event: React.MouseEvent) {
    // AlertDialogAction closes the dialog on click by default. We want it to stay
    // open while the request runs, and close only on success.
    event.preventDefault();
    deleteMutation.mutate(
      { restaurantId, categoryId: category.id },
      {
        onSuccess: (response) => {
          toast.success(response.message);
          onOpenChange(false);
        },
        onError: (error) => toast.error(getErrorMessage(error)),
      },
    );
  }

  function warningText() {
    if (itemCount.isPending) return "Checking its items…";
    if (itemCount.isError)
      return "We couldn't count its items. Any items in it will be deleted too.";
    if (itemCount.data === 0) return "It has no items.";
    const items = itemCount.data === 1 ? "1 item" : `${itemCount.data} items`;
    return `This also deletes its ${items}.`;
  }

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete “{category.name}”?</AlertDialogTitle>
          <AlertDialogDescription>
            {warningText()} This can&apos;t be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={deleteMutation.isPending}>
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={handleDelete}
            // Wait for the count: nobody should confirm a warning they haven't read yet.
            disabled={itemCount.isPending || deleteMutation.isPending}
            className="bg-destructive text-white hover:bg-destructive/90"
          >
            {deleteMutation.isPending ? "Deleting…" : "Delete"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
