import { extinguishers } from '@/lib/data';
import { InspectionForm } from '@/components/inspection-form';
import { notFound } from 'next/navigation';
import { ArrowLeft, QrCode } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function InspectionPage({ params }: { params: { id: string } }) {
  const extinguisher = extinguishers.find(e => e.extinguisher_id === params.id);

  if (!extinguisher) {
    notFound();
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-4">
         <Button variant="outline" size="icon" className="h-7 w-7" asChild>
          <Link href="/extinguishers">
            <ArrowLeft className="h-4 w-4" />
            <span className="sr-only">Back</span>
          </Link>
        </Button>
        <h1 className="flex-1 shrink-0 whitespace-nowrap text-xl font-semibold tracking-tight sm:grow-0">
          Inspect: {extinguisher.extinguisher_id}
        </h1>
        <div className="ml-auto flex items-center gap-2">
            <Button variant="outline" size="sm" asChild>
                <Link href={`/extinguishers/${extinguisher.extinguisher_id}/qr`}>
                    <QrCode className="h-4 w-4 mr-2"/>
                    QR Code
                </Link>
            </Button>
        </div>
      </div>
      <InspectionForm extinguisher={extinguisher} />
    </div>
  );
}
