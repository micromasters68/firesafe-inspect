
'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useToast } from '@/hooks/use-toast';
import { users } from '@/lib/data';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { UserCog } from 'lucide-react';
import type { User } from '@/lib/types';
import { useEffect } from 'react';
import { Label } from '@/components/ui/label';


const formSchema = z.object({
  role: z.enum(['admin', 'facility-manager', 'technician', 'super-user']),
});

type FormData = z.infer<typeof formSchema>;

interface EditUserDialogProps {
  isOpen: boolean;
  onClose: () => void;
  user: User;
  onUserUpdated: (user: User) => void;
}

export function EditUserDialog({ isOpen, onClose, user, onUserUpdated }: EditUserDialogProps) {
  const { toast } = useToast();
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      role: user.role,
    },
  });

  useEffect(() => {
    if (user) {
      form.reset({
        role: user.role,
      });
    }
  }, [user, form]);


  function onSubmit(data: FormData) {
    // In a real app, this would be an API call.
    const userIndex = users.findIndex(u => u.uid === user.uid);
    if (userIndex !== -1) {
        const updatedUser = { ...users[userIndex], ...data };
        users[userIndex] = updatedUser;
        onUserUpdated(updatedUser);
    }

    toast({
      title: 'User Updated',
      description: `${user.name}'s role has been updated to ${data.role}.`,
    });
    
    onClose();
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <DialogHeader>
              <DialogTitle className='flex items-center gap-2'>
                <UserCog /> Edit User: {user.name}
              </DialogTitle>
              <DialogDescription>
                Change the role for this user.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
                <div className="space-y-2">
                    <Label>Full Name</Label>
                    <Input value={user.name} readOnly disabled />
                </div>
                 <div className="space-y-2">
                    <Label>Email Address</Label>
                    <Input value={user.email} readOnly disabled />
                </div>
                <FormField
                control={form.control}
                name="role"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Role</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                        <SelectTrigger>
                            <SelectValue placeholder="Select a role" />
                        </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                        <SelectItem value="super-user">Super User</SelectItem>
                        <SelectItem value="admin">Admin</SelectItem>
                        <SelectItem value="facility-manager">Facility Manager</SelectItem>
                        <SelectItem value="technician">Technician</SelectItem>
                        </SelectContent>
                    </Select>
                    <FormMessage />
                    </FormItem>
                )}
                />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button type="submit">Save Changes</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
