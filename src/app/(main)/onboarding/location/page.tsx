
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { MapPin, PlusCircle } from 'lucide-react';
import { extinguishers } from '@/lib/data';
import { useContext, useMemo, useEffect } from 'react';
import { AuthContext } from '@/contexts/auth-context';


const formSchema = z.object({
  locationName: z.string().min(1, 'Location name is required'),
  floor: z.string().min(1, 'Floor is required'),
  description: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;


export default function RegisterLocationPage() {
    const { toast } = useToast();
    const router = useRouter();
    const floors = useMemo(() => [...Array.from(new Set(extinguishers.map(e => e.floor)))], []);
    const authContext = useContext(AuthContext);

    useEffect(() => {
        if (authContext?.user?.role === 'technician') {
            router.push('/dashboard');
        }
    }, [authContext?.user, router]);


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

    if (authContext?.user?.role === 'technician') {
        return <p>Unauthorized</p>;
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
                            <FormItem>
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
                             <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select a floor" />
                                </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    {floors.map(floor => (
                                        <SelectItem key={floor} value={floor}>{floor}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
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
