
'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { MapPin, PlusCircle } from 'lucide-react';


const formSchema = z.object({
  locationName: z.string().min(1, 'Location name is required'),
  floor: z.string().optional(),
  description: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;


export default function RegisterLocationPage() {
    const { toast } = useToast();
    const router = useRouter();

    const form = useForm<FormData>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            locationName: '',
            floor: '',
            description: '',
        },
    });

    function onSubmit(data: FormData) {
        // In a real app, this would be an API call to save the new location.
        console.log('New location data:', data);

        toast({
        title: 'Location Registered',
        description: `${data.locationName} has been added to the system.`,
        });
        
        // Redirect or clear form
        router.push('/dashboard'); 
    }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-4">
        <h1 className="flex-1 shrink-0 whitespace-nowrap text-xl font-semibold tracking-tight sm:grow-0">
          Register New Location
        </h1>
      </div>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
            <Card>
                <CardHeader>
                    <CardTitle className='flex items-center gap-2'><MapPin /> Location Details</CardTitle>
                    <CardDescription>
                    Add a new location where fire extinguishers will be placed.
                    </CardDescription>
                </CardHeader>
                <CardContent className="grid gap-6 md:grid-cols-2">
                    <FormField
                        control={form.control}
                        name="locationName"
                        render={({ field }) => (
                            <FormItem className="md:col-span-2">
                            <FormLabel>Location Name</FormLabel>
                            <FormControl>
                                <Input placeholder="e.g., Server Room, Wing A" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="floor"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Floor / Level</FormLabel>
                            <FormControl>
                                <Input placeholder="e.g., 1st Floor, Basement" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="description"
                        render={({ field }) => (
                            <FormItem className="md:col-span-2">
                            <FormLabel>Description</FormLabel>
                            <FormControl>
                                <Textarea placeholder="Add any relevant details about this location..." {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                </CardContent>
                <CardFooter className="border-t px-6 py-4">
                    <Button type="submit">
                        <PlusCircle className='mr-2' />
                        Register Location
                    </Button>
                </CardFooter>
            </Card>
        </form>
      </Form>
    </div>
  );
}
