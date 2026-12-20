import Link from "next/link";

import { ROUTES } from "@/constants/routes";
import { UserMenu } from "@/features/auth/components/user-menu";
import { RestaurantSwitcher } from "@/features/restaurants/components/restaurant-switcher";

export function AppHeader() {
  return (
    <header className="border-b bg-background">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4">
        <div className="flex items-center gap-4">
          <Link href={ROUTES.dashboard} className="text-lg font-semibold">
            Bhojya
          </Link>
          <RestaurantSwitcher />
          <Link
            href={ROUTES.restaurants}
            className="text-sm text-muted-foreground hover:text-foreground"
          >
            Restaurants
          </Link>

          <Link
            href={ROUTES.staff}
            className="text-sm text-muted-foreground hover:text-foreground"
          >
            Staff
          </Link>

          <Link
            href={ROUTES.menu}
            className="text-sm text-muted-foreground hover:text-foreground"
          >
            Menu
          </Link>
        </div>
        <UserMenu />
      </div>
    </header>
  );
}
