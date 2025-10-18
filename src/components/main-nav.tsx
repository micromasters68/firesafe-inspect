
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

const menuItems = [
  // { href: '/onboarding', label: 'Onboarding', icon: Rocket },
  { href: '/admin', label: 'User Management', icon: Shield },
  { href: '/dashboard', label: 'Facility Manager View', icon: LayoutDashboard },
  { href: '/technician', label: 'Technician View', icon: User },
  // { href: '/extinguishers', label: 'Extinguishers', icon: FlameKindling },
  { href: '/reports', label: 'Reports', icon: FileText },
];

const helpMenuItems = [
    { href: '/settings', label: 'Settings', icon: Settings },
    { href: '/support', label: 'Support', icon: LifeBuoy },
]

export function MainNav({ className, ...props }: React.HTMLAttributes<HTMLElement>) {
  const pathname = usePathname();
  const [isOnboardingOpen, setIsOnboardingOpen] = React.useState(pathname.startsWith('/onboarding'));
  const [isExtinguishersOpen, setIsExtinguishersOpen] = React.useState(pathname.startsWith('/extinguishers') || pathname.startsWith('/onboarding/location'));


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
                    <SidebarMenuSubItem>
                        <SidebarMenuSubButton asChild isActive={pathname === '/onboarding/floors'}>
                            <Link href="/onboarding/floors">
                                <Building/>
                                <span>Floors</span>
                            </Link>
                        </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                </SidebarMenuSub>
            </CollapsibleContent>
          </SidebarMenuItem>
        </Collapsible>
        {menuItems.map((item) => (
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
        ))}
         <Collapsible asChild open={isExtinguishersOpen} onOpenChange={setIsExtinguishersOpen}>
          <SidebarMenuItem>
            <CollapsibleTrigger asChild>
                <SidebarMenuButton
                isActive={pathname.startsWith('/extinguishers') || pathname.startsWith('/onboarding/location')}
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
                    <SidebarMenuSubItem>
                        <SidebarMenuSubButton asChild isActive={pathname === '/onboarding/location'}>
                            <Link href="/onboarding/location">
                                <PlusCircle/>
                                <span>Register New Location</span>
                            </Link>
                        </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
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
