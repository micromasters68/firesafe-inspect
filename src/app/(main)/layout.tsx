
'use client';

import * as React from 'react';
import Image from 'next/image';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarInset,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { MainNav } from '@/components/main-nav';
import { UserNav } from '@/components/user-nav';
import { Logo } from '@/components/logo';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { AuthProvider } from '@/contexts/auth-context';

// Create a context to share settings
export const SettingsContext = React.createContext<{
  customerName: string;
  setCustomerName: React.Dispatch<React.SetStateAction<string>>;
  logo: string | null;
  setLogo: React.Dispatch<React.SetStateAction<string | null>>;
}>({
  customerName: 'ACME Corp',
  setCustomerName: () => {},
  logo: null,
  setLogo: () => {},
});

export default function MainLayout({ children }: { children: React.ReactNode }) {
  const [customerName, setCustomerName] = React.useState('ACME Corp');
  const [logo, setLogo] = React.useState<string | null>('https://picsum.photos/seed/logo/100/100');

  return (
    <AuthProvider>
      <SettingsContext.Provider value={{ customerName, setCustomerName, logo, setLogo }}>
        <SidebarProvider>
            <Sidebar>
              <SidebarHeader>
                <div className="flex items-center gap-2 p-2">
                  {logo ? (
                      <Image
                          src={logo}
                          alt="Customer Logo"
                          width={32}
                          height={32}
                          className="rounded-sm object-contain"
                      />
                  ) : (
                      <Logo className="w-8 h-8 text-primary" />
                  )}
                  <span className="text-xl font-semibold font-headline">{customerName}</span>
                </div>
              </SidebarHeader>
              <SidebarContent>
                <MainNav />
              </SidebarContent>
              <SidebarFooter>
                {/* Can add footer items here */}
              </SidebarFooter>
            </Sidebar>
            <SidebarInset>
              <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background/80 backdrop-blur-lg px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6 py-4">
                <SidebarTrigger />
                <div className="relative ml-auto flex-1 md:grow-0">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                      type="search"
                      placeholder="Search..."
                      className="w-full rounded-lg bg-background pl-8 md:w-[200px] lg:w-[320px]"
                    />
                  </div>
                <UserNav />
              </header>
              <main className="p-4 sm:px-6 sm:py-0">{children}</main>
            </SidebarInset>
        </SidebarProvider>
      </SettingsContext.Provider>
    </AuthProvider>
  );
}
