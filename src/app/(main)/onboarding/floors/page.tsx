
'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { useState, useRef } from 'react';
import Image from 'next/image';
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
import { Building, PlusCircle, Map, Upload } from 'lucide-react';
import { Label } from '@/components/ui/label';

const formSchema = z.object({
  floorName: z.string().min(1, 'Floor name is required'),
});

type FormData = z.infer<typeof formSchema>;

export default function RegisterFloorsPage() {
    const { toast } = useToast();
    const router = useRouter();
    const [floorMap, setFloorMap] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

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
        if (floorMap) {
            toast({
                title: "Floor Map Uploaded",
                description: "Your new floor map has been saved.",
            });
        }
        router.push('/dashboard'); 
    }

    const handleMapChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
          const reader = new FileReader();
          reader.onloadend = () => {
            setFloorMap(reader.result as string);
          };
          reader.readAsDataURL(file);
        }
    };


  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-4">
        <h1 className="flex-1 shrink-0 whitespace-nowrap text-xl font-semibold tracking-tight sm:grow-0">
          Add Floors and Maps
        </h1>
      </div>
       <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
            <Card>
                <CardHeader>
                    <CardTitle className='flex items-center gap-2'><Building />Add Floor Details</CardTitle>
                    <CardDescription>
                    Register a new floor or level and upload its corresponding map.
                    </CardDescription>
                </CardHeader>
                <CardContent className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-4">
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
                    </div>
                     <div className="space-y-2">
                        <Label>Floor Map Image (Optional)</Label>
                        <div 
                            className="relative flex flex-col items-center justify-center w-full h-48 border-2 border-dashed rounded-lg cursor-pointer hover:bg-muted"
                            onClick={() => fileInputRef.current?.click()}
                        >
                            {floorMap ? (
                                <Image
                                    src={floorMap}
                                    alt="Floor map preview"
                                    layout="fill"
                                    objectFit='contain'
                                    className="rounded-md p-2"
                                />
                            ) : (
                                <div className="flex flex-col items-center justify-center text-center p-4">
                                    <Upload className="w-8 h-8 mb-2 text-muted-foreground" />
                                    <p className="mb-2 text-sm text-muted-foreground"><span className="font-semibold">Click to upload</span></p>
                                    <p className="text-xs text-muted-foreground">PNG, JPG, or SVG</p>
                                </div>
                            )}
                        </div>
                        <Input 
                            type="file" 
                            ref={fileInputRef}
                            className="hidden"
                            accept="image/png, image/jpeg, image/svg+xml"
                            onChange={handleMapChange}
                        />
                    </div>
                </CardContent>
                <CardFooter className="border-t px-6 py-4">
                    <Button type="submit">
                        <PlusCircle className='mr-2' />
                        Save Floor
                    </Button>
                </CardFooter>
            </Card>
        </form>
      </Form>
    </div>
  );
}
