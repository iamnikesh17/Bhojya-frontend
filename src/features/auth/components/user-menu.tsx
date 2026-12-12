"use client";

import { useRouter } from "next/navigation";
import { LogOutIcon } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import { getErrorMessage } from "@/lib/api/api-error";

import { useLogout } from "../hooks/use-logout";
import { useCurrentUser } from "../hooks/use-current-user";

export function UserMenu() {
  const router = useRouter();
  const user = useCurrentUser();
  const logoutMutation = useLogout();

  function handleLogout() {
    logoutMutation.mutate(undefined, {
      onSuccess: (response) => {
        toast.success(response.message);
        router.replace(ROUTES.login);
      },
      onError: (error) => toast.error(getErrorMessage(error)),
    });
  }

  return (
    <div className="flex items-center gap-3">
      <span className="text-sm font-medium">{user?.name}</span>
      <Button
        variant="outline"
        size="sm"
        onClick={handleLogout}
        disabled={logoutMutation.isPending}
      >
        <LogOutIcon aria-hidden />
        {logoutMutation.isPending ? "Logging out…" : "Log out"}
      </Button>
    </div>
  );
}
