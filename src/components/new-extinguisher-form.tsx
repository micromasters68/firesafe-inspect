
'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormDescription,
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
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { extinguishers } from '@/lib/data';
import { format } from 'date-fns';

const formSchema = z.object({
  extinguisher_id: z.string().min(1, 'ID is required'),
  type: z.enum(['CO2', 'Powder', 'Water', 'Wet Chemical', 'Foam']),
  location: z.string().min(1, 'Location is required'),
  capacity: z.string().min(1, 'Capacity is required'),
  rating: z.string().min(1, 'Rating is required'),
  rechargeable: z.boolean(),
});

type FormData = z.infer<typeof formSchema>;

export function NewExtinguisherForm() {
  const { toast } = useToast();
  const router = useRouter();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      extinguisher_id: `EXT-${(extinguishers.length + 1).toString().padStart(3, '0')}`,
      type: 'Powder',
      location: '',
      capacity: '',
      rating: '',
      rechargeable: true,
    },
  });

  function onSubmit(data: FormData) {
    // In a real app, this would be an API call.
    const newExtinguisher = {
      ...data,
      photo_url: `https://picsum.photos/seed/ext${extinguishers.length + 1}/200/200`,
      created_by: 'supervisor_anjana', // Mock user
      created_at: format(new Date(), 'yyyy-MM-dd'),
      last_inspection_date: format(new Date(), 'yyyy-MM-dd'),
      status: 'Due' as const,
    };
    
    // For demonstration, we push to the mock data array.
    // This is not persistent and will be lost on page refresh.
    // A proper backend would be needed for persistence.
    extinguishers.push(newExtinguisher);

    toast({
      title: 'Extinguisher Registered',
      description: `${data.extinguisher_id} has been added to the registry.`,
    });
    router.push('/extinguishers');
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <Card>
          <CardHeader>
            <CardTitle>Extinguisher Details</CardTitle>
            <CardDescription>
              Fill out the form to add a new extinguisher to the system.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-6 md:grid-cols-2">
            <FormField
              control={form.control}
              name="extinguisher_id"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Extinguisher ID</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., EXT-026" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="type"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Type</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select extinguisher type" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="CO2">CO2</SelectItem>
                      <SelectItem value="Powder">Powder</SelectItem>
                      <SelectItem value="Water">Water</SelectItem>
                      <SelectItem value="Wet Chemical">Wet Chemical</SelectItem>
                      <SelectItem value="Foam">Foam</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="location"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Location</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Office Area, 3rd Floor" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="capacity"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Capacity</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., 5 kg or 9 L" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="rating"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Fire Rating</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., 5B:C or 2A" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
                control={form.control}
                name="rechargeable"
                render={({ field }) => (
                    <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                    <div className="space-y-0.5">
                        <FormLabel className="text-base">
                        Rechargeable
                        </FormLabel>
                        <FormDescription>
                        Can this extinguisher be recharged after use?
                        </FormDescription>
                    </div>
                    <FormControl>
                        <Switch
                        checked={field.value}
                        onCheckedChange={field.onChange}
                        />
                    </FormControl>
                    </FormItem>
                )}
                />
          </CardContent>
          <CardFooter className="border-t px-6 py-4">
            <Button type="submit">Register Extinguisher</Button>
          </CardFooter>
        </Card>
      </form>
    </Form>
  );
}
