"use client";

import {
  ArrowLeftRight,
  LayoutDashboard,
  MessageCircle,
  PiggyBank,
  Settings,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";

const links = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/transactions", label: "Transactions", icon: ArrowLeftRight },
  { href: "/budgets", label: "Budgets", icon: PiggyBank },
  { href: "/assistant", label: "Assistant", icon: MessageCircle },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function AppSidebar({ footer }: { footer: React.ReactNode }) {
  const pathname = usePathname();
  const { setOpenMobile } = useSidebar();

  // On phones the sidebar covers the page, so close it after a link is tapped.
  const closeOnMobile = () => setOpenMobile(false);

  return (
    <Sidebar>
      <SidebarHeader className="h-14 justify-center px-4">
        <Link href="/" className="font-semibold" onClick={closeOnMobile}>
          PennyWise AI
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <nav aria-label="Main">
              <SidebarMenu>
                {links.map(({ href, label, icon: Icon }) => {
                  const isActive = pathname === href;

                  return (
                    <SidebarMenuItem key={href}>
                      <SidebarMenuButton
                        isActive={isActive}
                        render={
                          <Link
                            href={href}
                            aria-current={isActive ? "page" : undefined}
                            onClick={closeOnMobile}
                          />
                        }
                      >
                        <Icon aria-hidden="true" />
                        <span>{label}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </nav>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="border-t py-3">{footer}</SidebarFooter>
    </Sidebar>
  );
}
