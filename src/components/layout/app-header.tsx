import { UserMenu } from "@/features/auth/components/user-menu";

export function AppHeader() {
  return (
    <header className="border-b bg-background">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
        <span className="text-lg font-semibold">Bhojya</span>
        <UserMenu />
      </div>
    </header>
  );
}
