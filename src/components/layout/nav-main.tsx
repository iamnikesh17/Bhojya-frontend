"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";

import { isActivePath, NAV_GROUPS } from "./nav-items";

export function NavMain() {
  const pathname = usePathname();
  // On phones the sidebar is a slide-over sheet. Close it after a tap, or it covers the page.
  const { isMobile, setOpenMobile } = useSidebar();

  return (
    <>
      {NAV_GROUPS.map((group) => (
        <SidebarGroup key={group.label}>
          <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
          <SidebarMenu>
            {group.items.map((item) => (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  asChild
                  isActive={isActivePath(pathname, item.href)}
                  // Shown only when the sidebar is collapsed to icons.
                  tooltip={item.title}
                >
                  <Link
                    href={item.href}
                    onClick={() => isMobile && setOpenMobile(false)}
                  >
                    <item.icon aria-hidden />
                    <span>{item.title}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      ))}
    </>
  );
}
