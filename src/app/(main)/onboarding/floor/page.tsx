
'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { Building, PlusCircle } from 'lucide-react';

const formSchema = z.object({
  floorName: z.string().min(1, 'Floor name is required'),
});

type FormData = z.infer<typeof formSchema>;

export default function RegisterFloorPage() {
    const { toast } = useToast();
    const router = useRouter();

    const form = useForm<FormData>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            floorName: '',
        },
    });

    function onSubmit(data: FormData) {
        console.log('New floor data:', data);
        toast({
        title: 'Floor Added',
        description: `${data.floorName} has been added.`,
        });
        router.push('/dashboard'); 
    }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-4">
        <h1 className="flex-1 shrink-0 whitespace-nowrap text-xl font-semibold tracking-tight sm:grow-0">
          Add Floor Name
        </h1>
      </div>
       <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
            <Card>
                <CardHeader>
                    <CardTitle className='flex items-center gap-2'><Building />Add Floor</CardTitle>
                    <CardDescription>
                    Register a new floor or level for your facility.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <FormField
                        control={form.control}
                        name="floorName"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Floor Name</FormLabel>
                            <FormControl>
                                <Input placeholder="e.g., Ground Floor, Basement, Level 1" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                </CardContent>
                <CardFooter className="border-t px-6 py-4">
                    <Button type="submit">
                        <PlusCircle className='mr-2' />
                        Add Floor
                    </Button>
                </CardFooter>
            </Card>
        </form>
      </Form>
    </div>
  );
}

