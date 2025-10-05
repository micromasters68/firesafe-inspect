'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import jsQR from 'jsqr';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, Loader2, ScanLine } from 'lucide-react';
import Link from 'next/link';

export default function ScanPage() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [isScanning, setIsScanning] = useState(true);
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    const getCameraPermission = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
        setHasCameraPermission(true);

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (error) {
        console.error('Error accessing camera:', error);
        setHasCameraPermission(false);
        toast({
          variant: 'destructive',
          title: 'Camera Access Denied',
          description: 'Please enable camera permissions in your browser settings to use this app.',
        });
      }
    };

    getCameraPermission();

    return () => {
        if (videoRef.current && videoRef.current.srcObject) {
            const stream = videoRef.current.srcObject as MediaStream;
            stream.getTracks().forEach(track => track.stop());
        }
    }
  }, [toast]);

  useEffect(() => {
    let animationFrameId: number;

    const scan = () => {
      if (!isScanning || !videoRef.current || !canvasRef.current || videoRef.current.readyState !== videoRef.current.HAVE_ENOUGH_DATA) {
        animationFrameId = requestAnimationFrame(scan);
        return;
      }

      const canvas = canvasRef.current;
      const video = videoRef.current;
      const context = canvas.getContext('2d');

      if (context) {
        canvas.height = video.videoHeight;
        canvas.width = video.videoWidth;
        context.drawImage(video, 0, 0, canvas.width, canvas.height);
        const imageData = context.getImageData(0, 0, canvas.width, canvas.height);
        const code = jsQR(imageData.data, imageData.width, imageData.height, {
          inversionAttempts: 'dontInvert',
        });

        if (code) {
            setIsScanning(false);
            try {
                const url = new URL(code.data);
                // Basic validation for internal URLs
                if (url.origin === window.location.origin && url.pathname.startsWith('/inspections/')) {
                     router.push(url.pathname);
                } else {
                    throw new Error("QR code is not for this application.");
                }
            } catch (e) {
                 toast({
                    variant: 'destructive',
                    title: 'Invalid QR Code',
                    description: 'The scanned QR code is not a valid inspection URL.',
                });
                setTimeout(() => setIsScanning(true), 2000); // Resume scanning after a delay
            }
        }
      }
      animationFrameId = requestAnimationFrame(scan);
    };

    if (hasCameraPermission) {
      animationFrameId = requestAnimationFrame(scan);
    }

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [isScanning, hasCameraPermission, router, toast]);

  return (
    <div className="flex flex-col items-center justify-center gap-4 p-4">
      <div className="w-full max-w-md">
        <Button variant="outline" size="sm" asChild className="mb-4">
          <Link href="/extinguishers">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Extinguishers
          </Link>
        </Button>
        <Card>
          <CardHeader>
            <CardTitle className='flex items-center gap-2'>
                <ScanLine className="h-6 w-6"/>
                QR Code Scanner
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="relative aspect-video w-full overflow-hidden rounded-md border bg-muted">
              <video
                ref={videoRef}
                className="h-full w-full object-cover"
                playsInline
                autoPlay
                muted
              />
              {hasCameraPermission === null && (
                 <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                    <Loader2 className="h-8 w-8 animate-spin text-white" />
                 </div>
              )}
               {isScanning && hasCameraPermission && (
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-64 h-64 border-4 border-dashed border-primary rounded-lg" />
                </div>
               )}
            </div>

            {hasCameraPermission === false && (
              <Alert variant="destructive" className="mt-4">
                <AlertTitle>Camera Access Required</AlertTitle>
                <AlertDescription>
                  Please grant camera access in your browser settings to scan QR codes.
                </AlertDescription>
              </Alert>
            )}
             {!isScanning && (
                <Alert className="mt-4">
                    <AlertTitle className='flex items-center gap-2'>
                        <Loader2 className="h-4 w-4 animate-spin"/>
                        Processing...
                    </AlertTitle>
                    <AlertDescription>
                    QR Code detected. Redirecting to inspection page.
                    </AlertDescription>
                </Alert>
             )}
          </CardContent>
        </Card>
      </div>
      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
}
