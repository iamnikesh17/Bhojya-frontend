"use client";

import { useRouter } from "next/navigation";
import { ChevronsUpDownIcon, LogOutIcon } from "lucide-react";
import { toast } from "sonner";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { ROUTES } from "@/constants/routes";
import { getErrorMessage } from "@/lib/api/api-error";

import { useLogout } from "../hooks/use-logout";
import { useCurrentUser } from "../hooks/use-current-user";

/** Bottom of the sidebar: who's logged in, and Log out. Same logout logic as the old UserMenu. */
export function SidebarUserMenu() {
  const router = useRouter();
  const user = useCurrentUser();
  const logoutMutation = useLogout();
  const { isMobile } = useSidebar();

  function handleLogout() {
    logoutMutation.mutate(undefined, {
      onSuccess: (response) => {
        toast.success(response.message);
        router.replace(ROUTES.login);
      },
      onError: (error) => toast.error(getErrorMessage(error)),
    });
  }

  const name = user?.name ?? "";
  const avatarLetter = name.charAt(0).toUpperCase() || "?";

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
            >
              <div className="flex size-8 items-center justify-center rounded-full bg-muted text-sm font-medium">
                {avatarLetter}
              </div>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-medium">{name}</span>
                <span className="truncate text-xs text-muted-foreground">
                  {user?.email}
                </span>
              </div>
              <ChevronsUpDownIcon className="ml-auto size-4" aria-hidden />
            </SidebarMenuButton>
          </DropdownMenuTrigger>

          <DropdownMenuContent
            className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg"
            side={isMobile ? "bottom" : "right"}
            align="end"
            sideOffset={4}
          >
            <DropdownMenuLabel className="font-normal">
              <p className="truncate text-sm font-medium">{name}</p>
              <p className="truncate text-xs text-muted-foreground">
                {user?.email}
              </p>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            {/* onSelect, not onClick: it also fires from the keyboard (Enter). */}
            <DropdownMenuItem
              onSelect={handleLogout}
              disabled={logoutMutation.isPending}
            >
              <LogOutIcon aria-hidden />
              {logoutMutation.isPending ? "Logging out…" : "Log out"}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
