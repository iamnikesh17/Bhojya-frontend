"use client";

import Link from "next/link";
import { ChevronsUpDownIcon, PlusIcon, StoreIcon } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  useSidebar,
} from "@/components/ui/sidebar";
import { ROUTES } from "@/constants/routes";

import { useActiveRestaurant } from "../hooks/use-active-restaurant";
import { useActiveRestaurantStore } from "../store/active-restaurant.store";

/** "Momo House" -> "MH". The little square logo. */
function initials(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? "")
    .join("");
}

/**
 * The SAME logic as the old header Select (useActiveRestaurant + the Zustand store),
 * only a different look. That's the payoff of keeping logic in hooks.
 */
export function SidebarRestaurantSwitcher() {
  const { activeRestaurant, restaurants, isPending } = useActiveRestaurant();
  const setActiveRestaurantId = useActiveRestaurantStore(
    (state) => state.setActiveRestaurantId,
  );
  const { isMobile } = useSidebar();

  if (isPending) return <SidebarMenuSkeleton showIcon />;

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
            >
              <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-primary text-xs font-semibold text-primary-foreground">
                {activeRestaurant ? (
                  initials(activeRestaurant.name)
                ) : (
                  <StoreIcon className="size-4" aria-hidden />
                )}
              </div>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-semibold">
                  {activeRestaurant?.name ?? "No restaurant"}
                </span>
                <span className="truncate text-xs text-muted-foreground">
                  Bhojya
                </span>
              </div>
              <ChevronsUpDownIcon className="ml-auto" aria-hidden />
            </SidebarMenuButton>
          </DropdownMenuTrigger>

          <DropdownMenuContent
            className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg"
            side={isMobile ? "bottom" : "right"}
            align="start"
            sideOffset={4}
          >
            <DropdownMenuLabel className="text-xs text-muted-foreground">
              Restaurants
            </DropdownMenuLabel>
            <DropdownMenuRadioGroup
              value={activeRestaurant?.id}
              onValueChange={setActiveRestaurantId}
            >
              {restaurants.map((restaurant) => (
                <DropdownMenuRadioItem
                  key={restaurant.id}
                  value={restaurant.id}
                >
                  <span className="truncate">{restaurant.name}</span>
                </DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href={ROUTES.restaurants}>
                <PlusIcon aria-hidden />
                Add restaurant
              </Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
