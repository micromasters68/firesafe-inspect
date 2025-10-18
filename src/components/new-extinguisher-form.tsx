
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
import { useState, useRef } from 'react';
import Image from 'next/image';
import { MapPin } from 'lucide-react';
import { Label } from './ui/label';
import { cn } from '@/lib/utils';

const formSchema = z.object({
  extinguisher_id: z.string().min(1, 'ID is required'),
  type: z.enum(['CO2', 'Powder', 'Water', 'Wet Chemical', 'Foam']),
  location: z.string().min(1, 'Location is required'),
  capacity: z.string().min(1, 'Capacity is required'),
  rating: z.string().min(1, 'Rating is required'),
  rechargeable: z.boolean(),
  map_location: z.object({
    x: z.number(),
    y: z.number(),
  }),
});

type FormData = z.infer<typeof formSchema>;

export function NewExtinguisherForm() {
  const { toast } = useToast();
  const router = useRouter();
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const [mapPin, setMapPin] = useState<{x: number, y: number} | null>(null);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      extinguisher_id: `EXT-${(extinguishers.length + 1).toString().padStart(3, '0')}`,
      type: 'Powder',
      location: '',
      capacity: '',
      rating: '',
      rechargeable: true,
      map_location: { x: 0, y: 0 },
    },
  });

  const handleMapClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!mapContainerRef.current) return;
    const rect = mapContainerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    
    setMapPin({ x, y });
    form.setValue('map_location', { x, y });
  };


  function onSubmit(data: FormData) {
    if (!mapPin) {
        toast({
            variant: "destructive",
            title: "Location not set",
            description: "Please select a location on the map.",
        });
        return;
    }
    // In a real app, this would be an API call.
    const newExtinguisher = {
      ...data,
      floor: '1st Floor', // Placeholder, needs dynamic selection
      zone: 'A' as const, // Placeholder
      photo_url: `https://picsum.photos/seed/ext${extinguishers.length + 1}/200/200`,
      created_by: 'supervisor_anjana', // Mock user
      created_at: format(new Date(), 'yyyy-MM-dd'),
      last_inspection_date: format(new Date(), 'yyyy-MM-dd'),
      status: 'Due' as const,
    };
    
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
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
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
                      <FormLabel>Location Description</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Office Area, 3rd Floor" {...field} />
                      </FormControl>
                       <FormDescription>A human-readable name for where the extinguisher is.</FormDescription>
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
            </Card>
          </div>
          <div className="lg:col-span-1">
             <Card>
                <CardHeader>
                    <CardTitle>Map Location</CardTitle>
                    <CardDescription>Click on the map to place the extinguisher.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div 
                        ref={mapContainerRef}
                        onClick={handleMapClick}
                        className="relative w-full aspect-square rounded-lg overflow-hidden border cursor-crosshair bg-muted/50"
                    >
                        <Image 
                            src="/images/building-map.png" 
                            alt="A floor plan showing extinguisher locations" 
                            fill
                            style={{objectFit: 'cover'}}
                            data-ai-hint="floor plan"
                            className="pointer-events-none"
                        />
                         {mapPin && (
                            <div 
                                className={cn(
                                    "absolute w-4 h-4 rounded-full border-2 transform -translate-x-1/2 -translate-y-1/2 shadow-lg flex items-center justify-center bg-primary border-primary-foreground"
                                )}
                                style={{ left: `${mapPin.x}%`, top: `${mapPin.y}%` }}
                            >
                                <MapPin className="w-2 h-2 text-primary-foreground" />
                            </div>
                        )}
                    </div>
                    <div className="mt-4 text-sm text-muted-foreground">
                        {mapPin ? (
                            <p>
                                Coordinates: X: {mapPin.x.toFixed(2)}%, Y: {mapPin.y.toFixed(2)}%
                            </p>
                        ) : (
                            <p>No location selected.</p>
                        )}
                    </div>
                </CardContent>
            </Card>
          </div>
        </div>
        <div className="mt-6 flex justify-end">
            <Button type="submit">Register Extinguisher</Button>
        </div>
      </form>
    </Form>
  );
}

    