
'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Map, Upload } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function FloorMapPage() {
  const [floorMap, setFloorMap] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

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

  const handleSave = () => {
    toast({
        title: "Floor Map Saved",
        description: "Your new floor map has been uploaded.",
    });
  }

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-lg font-semibold md:text-2xl">Floor Map</h1>
      <Card>
        <CardHeader>
          <CardTitle className='flex items-center gap-2'><Map />Upload Floor Map</CardTitle>
          <CardDescription>
            Upload a floor plan image for your facility.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label>Floor Map Image</Label>
            <div 
                className="relative flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer hover:bg-muted"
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
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        <Upload className="w-8 h-8 mb-4 text-muted-foreground" />
                        <p className="mb-2 text-sm text-muted-foreground"><span className="font-semibold">Click to upload</span> or drag and drop</p>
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
            <Button onClick={handleSave}>Save Map</Button>
        </CardFooter>
      </Card>
    </div>
  );
}
