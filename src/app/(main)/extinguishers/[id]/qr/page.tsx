
'use client';

import { useEffect, useState } from 'react';
import { notFound, useParams } from 'next/navigation';
import QRCode from 'qrcode';
import { extinguishers } from '@/lib/data';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Download } from 'lucide-react';
import Link from 'next/link';
import { Skeleton } from '@/components/ui/skeleton';

export default function QRCodePage() {
  const params = useParams();
  const id = params.id as string;
  const [qrCodeUrl, setQrCodeUrl] = useState('');

  const extinguisher = extinguishers.find((e) => e.extinguisher_id === id);

  useEffect(() => {
    if (typeof window !== 'undefined' && extinguisher) {
      const inspectionUrl = `${window.location.origin}/inspections/${extinguisher.extinguisher_id}`;
      QRCode.toDataURL(inspectionUrl, { width: 400 })
        .then((url) => {
          setQrCodeUrl(url);
        })
        .catch((err) => {
          console.error(err);
        });
    }
  }, [extinguisher]);

  if (!extinguisher) {
    notFound();
  }

  return (
    <div className="flex flex-col items-center justify-center gap-4 p-4">
       <div className="w-full max-w-md">
         <Button variant="outline" size="sm" asChild className='mb-4'>
            <Link href="/extinguishers">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Extinguishers
            </Link>
         </Button>
        <Card>
            <CardHeader>
            <CardTitle>QR Code for {extinguisher.extinguisher_id}</CardTitle>
            <CardDescription>
                Scan this code to quickly access the inspection page.
            </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center gap-4">
            {qrCodeUrl ? (
                <Image
                src={qrCodeUrl}
                alt={`QR Code for ${extinguisher.extinguisher_id}`}
                width={300}
                height={300}
                className="rounded-lg border"
                />
            ) : (
                <Skeleton className="h-[300px] w-[300px]" />
            )}
            <p className="text-sm text-muted-foreground text-center">
                Location: {extinguisher.location}
            </p>
             <Button asChild className="w-full">
                <a href={qrCodeUrl} download={`qrcode-ext-${extinguisher.extinguisher_id}.png`}>
                    <Download className="h-4 w-4 mr-2"/>
                    Download QR Code
                </a>
            </Button>
            </CardContent>
        </Card>
       </div>
    </div>
  );
}
