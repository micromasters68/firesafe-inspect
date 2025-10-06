
import { NewExtinguisherForm } from '@/components/new-extinguisher-form';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function NewExtinguisherPage() {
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
          Register New Extinguisher
        </h1>
      </div>
      <NewExtinguisherForm />
    </div>
  );
}
