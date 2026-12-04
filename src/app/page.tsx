
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, useContext } from 'react';
import { Loader2 } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Logo } from '@/components/logo';
import { AuthContext } from '@/contexts/auth-context';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { users } from '@/lib/data';

export default function LoginPage() {
  const router = useRouter();
  const authContext = useContext(AuthContext);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const handleLogin = (uid: string) => {
    setIsLoggingIn(true);
    authContext?.login(uid);
    setTimeout(() => {
      router.push('/dashboard');
    }, 400);
  };

  return (
    <div className="w-full lg:grid lg:min-h-[100vh] lg:grid-cols-2 xl:min-h-[100vh]">
      <div className="flex items-center justify-center py-12">
        <div className="mx-auto grid w-[350px] gap-6">
          <div className="grid gap-2 text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Logo className="h-8 w-8 text-primary" />
              <h1 className="text-3xl font-bold font-headline">FireSafe Inspect</h1>
            </div>
            <p className="text-balance text-muted-foreground">Select a user to log in</p>
          </div>
          <div className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="user">Select User</Label>
              <Select disabled={isLoggingIn} onValueChange={(uid) => handleLogin(uid)}>
                <SelectTrigger>
                  {isLoggingIn ? (
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Loader2 className="h-4 w-4 animate-spin text-primary" />
                      <span>Logging in...</span>
                    </div>
                  ) : (
                    <SelectValue placeholder="Select a user to login" />
                  )}
                </SelectTrigger>
                <SelectContent>
                  {users.map((user) => (
                    <SelectItem key={user.uid} value={user.uid}>
                      <div className="flex items-center gap-2">
                        <Image src={user.avatar} alt={user.name} width={24} height={24} className="rounded-full" />
                        <div>
                          <p>{user.name}</p>
                          <p className="text-xs text-muted-foreground">{user.role}</p>
                        </div>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <p className="text-center text-sm text-muted-foreground">
              Login is simplified for demonstration. No password required.
            </p>
          </div>
        </div>
      </div>
      <div className="hidden bg-muted lg:block relative">
        <Image
          src="/images/firesafe-login.png"
          alt="A friendly technician in a control room, ready to assist."
          data-ai-hint="technician illustration"
          fill
          className="object-cover"
        />
      </div>
    </div>
  );
}
