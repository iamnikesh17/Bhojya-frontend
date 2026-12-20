"use client";

import { useState } from "react";
import { MoreHorizontalIcon, PlusIcon } from "lucide-react";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Switch } from "@/components/ui/switch";
import { getErrorMessage } from "@/lib/api/api-error";
import { cn } from "@/lib/utils";

import { useUpdateCategory } from "../hooks/use-update-category";
import type { Category } from "../types";
import { CategoryFormDialog } from "./category-form-dialog";
import { DeleteCategoryDialog } from "./delete-category-dialog";

type CategoryListProps = {
  restaurantId: string;
  categories: Category[];
  selectedCategoryId: string | null;
  onSelect: (categoryId: string) => void;
  /** false hides every write control. true or undefined ("don't know") shows them. */
  canManage: boolean | undefined;
};

/**
 * Which dialog is open, and for which category. ONE piece of state instead of
 * four booleans, so two dialogs can never be open at the same time.
 */
type DialogState =
  | { type: "closed" }
  | { type: "create" }
  | { type: "edit"; category: Category }
  | { type: "delete"; category: Category };

export function CategoryList({
  restaurantId,
  categories,
  selectedCategoryId,
  onSelect,
  canManage,
}: CategoryListProps) {
  const [dialog, setDialog] = useState<DialogState>({ type: "closed" });
  const updateMutation = useUpdateCategory();
  const showControls = canManage !== false;

  const close = () => setDialog({ type: "closed" });
  const nextSortOrder =
    categories.length === 0
      ? 0
      : Math.max(...categories.map((c) => c.sortOrder)) + 1;

  function toggleActive(category: Category, isActive: boolean) {
    updateMutation.mutate(
      { restaurantId, categoryId: category.id, input: { isActive } },
      // No success toast: the switch already moved, that IS the feedback.
      { onError: (error) => toast.error(getErrorMessage(error)) },
    );
  }

  return (
    <aside className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-semibold">Categories</h2>
        {showControls && (
          <Button
            size="sm"
            variant="outline"
            onClick={() => setDialog({ type: "create" })}
          >
            <PlusIcon aria-hidden />
            New
          </Button>
        )}
      </div>

      {categories.length === 0 ? (
        <p className="rounded-lg border border-dashed p-4 text-sm text-muted-foreground">
          No categories yet.{showControls && " Create one to start your menu."}
        </p>
      ) : (
        <ul className="space-y-1">
          {categories.map((category) => {
            const isSelected = category.id === selectedCategoryId;
            return (
              <li
                key={category.id}
                className={cn(
                  "flex items-center gap-2 rounded-md px-2 py-1",
                  isSelected && "bg-muted",
                )}
              >
                {/* The row's buttons sit SIDE BY SIDE: a button inside a button is invalid HTML. */}
                <button
                  type="button"
                  onClick={() => onSelect(category.id)}
                  aria-current={isSelected ? "true" : undefined}
                  className={cn(
                    "flex min-w-0 flex-1 items-center gap-2 py-1 text-left text-sm",
                    !category.isActive && "text-muted-foreground",
                  )}
                >
                  <span className="truncate">{category.name}</span>
                  {!category.isActive && (
                    <Badge variant="outline">Hidden</Badge>
                  )}
                </button>

                {showControls && (
                  <>
                    <Switch
                      checked={category.isActive}
                      onCheckedChange={(checked) =>
                        toggleActive(category, checked)
                      }
                      aria-label={
                        category.isActive
                          ? `Hide ${category.name}`
                          : `Show ${category.name}`
                      }
                    />
                    {/* modal={false}: a known Radix quirk. A modal menu that opens a Dialog can leave
                        the page unclickable after the dialog closes. */}
                    <DropdownMenu modal={false}>
                      <DropdownMenuTrigger asChild>
                        <Button
                          size="icon"
                          variant="ghost"
                          className="size-7"
                          aria-label={`${category.name} options`}
                        >
                          <MoreHorizontalIcon aria-hidden />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem
                          onSelect={() => setDialog({ type: "edit", category })}
                        >
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          variant="destructive"
                          onSelect={() =>
                            setDialog({ type: "delete", category })
                          }
                        >
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </>
                )}
              </li>
            );
          })}
        </ul>
      )}

      {/* Mounted only while needed: TypeScript knows `dialog.category` exists inside each branch. */}
      {(dialog.type === "create" || dialog.type === "edit") && (
        <CategoryFormDialog
          open
          onOpenChange={(open) => !open && close()}
          restaurantId={restaurantId}
          category={dialog.type === "edit" ? dialog.category : undefined}
          nextSortOrder={nextSortOrder}
          onCreated={onSelect}
        />
      )}

      {dialog.type === "delete" && (
        <DeleteCategoryDialog
          open
          onOpenChange={(open) => !open && close()}
          restaurantId={restaurantId}
          category={dialog.category}
        />
      )}
    </aside>
  );
}
