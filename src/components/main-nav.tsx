
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
} from '@/components/ui/sidebar';
import { LayoutDashboard, FlameKindling, FileText, Settings, LifeBuoy, User, Shield, Rocket, ChevronRight, MapPin, PlusCircle, Building, Map } from 'lucide-react';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from './ui/collapsible';
import * as React from 'react';
import { AuthContext } from '@/contexts/auth-context';

export function MainNav({ className, ...props }: React.HTMLAttributes<HTMLElement>) {
  const pathname = usePathname();
  const [isOnboardingOpen, setIsOnboardingOpen] = React.useState(pathname.startsWith('/onboarding'));
  const [isExtinguishersOpen, setIsExtinguishersOpen] = React.useState(pathname.startsWith('/extinguishers'));
  const [isFloorsOpen, setIsFloorsOpen] = React.useState(pathname.startsWith('/onboarding/floors') || pathname.startsWith('/onboarding/location'));
  const [isRegisterLocationOpen, setIsRegisterLocationOpen] = React.useState(pathname.startsWith('/extinguishers/new'));

  const authContext = React.useContext(AuthContext);
  const userRole = authContext?.user?.role;

  const menuItems = [
    { href: '/admin', label: 'User Management', icon: Shield, roles: ['super-user', 'facility-manager'] },
    { href: '/dashboard', label: 'Facility Manager View', icon: LayoutDashboard, roles: ['super-user', 'facility-manager'] },
    { href: '/technician', label: 'Technician View', icon: User, roles: ['technician'] },
    { href: '/reports', label: 'Reports', icon: FileText, roles: ['super-user', 'facility-manager'] },
  ];

  const helpMenuItems = [
      { href: '/settings', label: 'Settings', icon: Settings },
      { href: '/support', label: 'Support', icon: LifeBuoy },
  ]

  const canView = (roles: string[] | undefined) => {
    if (!roles || !userRole) return true;
    return roles.includes(userRole);
  }

  return (
    <nav className={cn('flex flex-col justify-between h-full', className)} {...props}>
      <SidebarMenu>
        <Collapsible asChild open={isOnboardingOpen} onOpenChange={setIsOnboardingOpen}>
          <SidebarMenuItem>
            <CollapsibleTrigger asChild>
                <SidebarMenuButton
                isActive={pathname.startsWith('/onboarding')}
                tooltip="Onboarding"
                >
                <Rocket className="h-4 w-4" />
                <span>Onboarding</span>
                <ChevronRight className="ml-auto h-4 w-4 transition-transform ui-open:rotate-90" />
                </SidebarMenuButton>
            </CollapsibleTrigger>
            <CollapsibleContent asChild>
                <SidebarMenuSub>
                    <Collapsible asChild open={isFloorsOpen} onOpenChange={setIsFloorsOpen}>
                      <SidebarMenuItem className='ml-[-1rem]'>
                        <CollapsibleTrigger asChild>
                            <SidebarMenuSubButton asChild className={cn("w-[calc(100%_+_1rem)]", (pathname.startsWith('/onboarding/floors') || pathname.startsWith('/onboarding/location')) && "bg-sidebar-accent text-sidebar-accent-foreground")}>
                                  <Link href="/onboarding/floors">
                                    <>
                                      <Building/>
                                      <span>Floors</span>
                                      <ChevronRight className="ml-auto h-4 w-4 transition-transform ui-open:rotate-90" />
                                    </>
                                  </Link>
                            </SidebarMenuSubButton>
                        </CollapsibleTrigger>
                        <CollapsibleContent asChild>
                          <SidebarMenuSub>
                            {canView(['super-user', 'facility-manager']) && (
                            <SidebarMenuSubItem>
                                <Collapsible asChild open={isRegisterLocationOpen} onOpenChange={setIsRegisterLocationOpen}>
                                  <SidebarMenuItem className='ml-[-1rem]'>
                                    <CollapsibleTrigger asChild>
                                        <SidebarMenuSubButton asChild className={cn("w-[calc(100%_+_1rem)]", pathname.startsWith('/extinguishers/new') && "bg-sidebar-accent text-sidebar-accent-foreground")}>
                                            <Link href="/onboarding/location">
                                                <>
                                                  <PlusCircle/>
                                                  <span>Register New Location</span>
                                                  <ChevronRight className="ml-auto h-4 w-4 transition-transform ui-open:rotate-90" />
                                                </>
                                            </Link>
                                        </SidebarMenuSubButton>
                                    </CollapsibleTrigger>
                                    <CollapsibleContent asChild>
                                        <SidebarMenuSub>
                                            <SidebarMenuSubItem>
                                                <SidebarMenuSubButton asChild isActive={pathname === '/extinguishers/new'}>
                                                    <Link href="/extinguishers/new">
                                                        <FlameKindling/>
                                                        <span>Register Extinguisher</span>
                                                    </Link>
                                                </SidebarMenuSubButton>
                                            </SidebarMenuSubItem>
                                        </SidebarMenuSub>
                                    </CollapsibleContent>
                                  </SidebarMenuItem>
                                </Collapsible>
                            </SidebarMenuSubItem>
                            )}
                          </SidebarMenuSub>
                        </CollapsibleContent>
                      </SidebarMenuItem>
                    </Collapsible>
                </SidebarMenuSub>
            </CollapsibleContent>
          </SidebarMenuItem>
        </Collapsible>
        {menuItems.map((item) => (
          canView(item.roles) && (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname === item.href}
                tooltip={item.label}
              >
                <Link href={item.href}>
                  <item.icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          )
        ))}
         <Collapsible asChild open={isExtinguishersOpen} onOpenChange={setIsExtinguishersOpen}>
          <SidebarMenuItem>
            <CollapsibleTrigger asChild>
                <SidebarMenuButton
                isActive={pathname.startsWith('/extinguishers') && !pathname.startsWith('/extinguishers/new')}
                tooltip="Extinguishers"
                >
                <FlameKindling className="h-4 w-4" />
                <span>Extinguishers</span>
                <ChevronRight className="ml-auto h-4 w-4 transition-transform ui-open:rotate-90" />
                </SidebarMenuButton>
            </CollapsibleTrigger>
            <CollapsibleContent asChild>
                <SidebarMenuSub>
                     <SidebarMenuSubItem>
                        <SidebarMenuSubButton asChild isActive={pathname === '/extinguishers'}>
                            <Link href="/extinguishers">
                                <FlameKindling/>
                                <span>Registry</span>
                            </Link>
                        </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                </SidebarMenuSub>
            </CollapsibleContent>
          </SidebarMenuItem>
        </Collapsible>
      </SidebarMenu>
      <SidebarMenu>
        {helpMenuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                asChild
                isActive={pathname.startsWith(item.href)}
                tooltip={item.label}
                >
                <Link href={item.href}>
                    <item.icon className="h-4 w-4" />
                    <span>{item.label}</span>
                </Link>
                </SidebarMenuButton>
            </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </nav>
  );
}
