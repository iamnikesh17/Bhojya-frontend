import Image from "next/image";
import Link from "next/link";
import { ImageIcon, PencilIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import { formatPaisa } from "@/lib/money";

import type { MenuItem } from "../types";

type ItemRowProps = {
  item: MenuItem;
  showEdit: boolean;
};

/** One item. No hooks, no state: a "presentational" component, easy to read and reuse. */
export function ItemRow({ item, showEdit }: ItemRowProps) {
  const groupCount = item.modifierGroups?.length ?? 0;

  return (
    <li className="flex items-center gap-3 py-3">
      <div className="relative size-12 shrink-0 overflow-hidden rounded-md bg-muted">
        {item.imageUrl ? (
          // next/image resizes and lazy-loads. It needs Cloudinary allowed in next.config.ts.
          <Image
            src={item.imageUrl}
            alt=""
            fill
            sizes="48px"
            className="object-cover"
          />
        ) : (
          <ImageIcon
            className="absolute inset-0 m-auto size-5 text-muted-foreground"
            aria-hidden
          />
        )}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <p className="truncate font-medium">{item.name}</p>
          {!item.isAvailable && <Badge variant="outline">Unavailable</Badge>}
        </div>
        <p className="truncate text-sm text-muted-foreground">
          {item.description || "No description"}
          {groupCount > 0 &&
            ` · ${groupCount} option group${groupCount === 1 ? "" : "s"}`}
        </p>
      </div>

      {/* Paisa from the server -> rupees on screen. The ONLY place money is formatted is formatPaisa. */}
      <p className="shrink-0 font-medium tabular-nums">
        {formatPaisa(item.price)}
      </p>

      {showEdit && (
        <Button
          asChild
          size="icon"
          variant="ghost"
          aria-label={`Edit ${item.name}`}
        >
          <Link href={ROUTES.menuItemEdit(item.id)}>
            <PencilIcon aria-hidden />
          </Link>
        </Button>
      )}
    </li>
  );
}
