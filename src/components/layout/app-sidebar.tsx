"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";
import { SidebarUserMenu } from "@/features/auth/components/sidebar-user-menu";
import { SidebarRestaurantSwitcher } from "@/features/restaurants/components/sidebar-restaurant-switcher";

import { NavMain } from "./nav-main";

/**
 * Three slots, top to bottom: WHERE (restaurant), WHAT (pages), WHO (you).
 * collapsible="icon": collapsing shrinks it to an icon strip instead of hiding it.
 * variant="inset": the page sits in a rounded card next to the sidebar.
 */
export function AppSidebar() {
  return (
    <Sidebar collapsible="icon" variant="inset">
      <SidebarHeader>
        <SidebarRestaurantSwitcher />
      </SidebarHeader>
      <SidebarContent>
        <NavMain />
      </SidebarContent>
      <SidebarFooter>
        <SidebarUserMenu />
      </SidebarFooter>
      {/* The thin strip on the sidebar's edge: click it to collapse or expand. */}
      <SidebarRail />
    </Sidebar>
  );
}
