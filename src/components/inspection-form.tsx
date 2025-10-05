'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import type { Extinguisher, ExtinguisherType } from '@/lib/types';
import { runComplianceCheck } from '@/app/actions';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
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
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { useEffect, useState } from 'react';
import { AlertTriangle, Check, Loader2, Sparkles } from 'lucide-react';
import { Separator } from './ui/separator';

const formSchema = z.object({
  extinguisherId: z.string(),
  extinguisherType: z.string(),
  location: z.string(),
  lastInspectionDate: z.string(),
  weightReading: z.string().min(1, 'Weight reading is required'),
  pressureGaugeReading: z.string().min(1, 'Pressure reading is required'),
  notes: z.string().optional(),
  checklist: z.record(z.boolean()),
});

type FormData = z.infer<typeof formSchema>;

const checklists: Record<ExtinguisherType, string[]> = {
  CO2: ['Weigh unit', 'Inspect horn/hose', 'Check valve assembly'],
  Powder: ['Weigh unit', 'Inspect nozzle', 'Check powder flow'],
  Water: ['Open unit', 'Inspect cartridge', 'Check liquid'],
};

const commonChecklist = [
  'Located in designated place',
  'Pressure gauge operable',
  'Tamper seals intact',
  'Exterior cleaned',
];

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Analyzing...
        </>
      ) : (
        <>
          <Sparkles className="mr-2 h-4 w-4" />
          Analyze with AI
        </>
      )}
    </Button>
  );
}

export function InspectionForm({ extinguisher }: { extinguisher: Extinguisher }) {
  const [isAlertOpen, setIsAlertOpen] = useState(false);
  const initialState = { message: null, result: null };
  const [state, dispatch] = useFormState(runComplianceCheck, initialState);
  
  const typeSpecificChecklist = checklists[extinguisher.type];
  const allChecklistItems = [...commonChecklist, ...typeSpecificChecklist];

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      extinguisherId: extinguisher.extinguisher_id,
      extinguisherType: extinguisher.type,
      location: extinguisher.location,
      lastInspectionDate: extinguisher.last_inspection_date,
      weightReading: '',
      pressureGaugeReading: '',
      notes: '',
      checklist: allChecklistItems.reduce((acc, item) => ({...acc, [item]: false }), {}),
    },
  });

  useEffect(() => {
    if (state.result) {
        setIsAlertOpen(true);
    }
  }, [state.result]);


  return (
    <>
      <Form {...form}>
        <form className="grid gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Inspection Details</CardTitle>
              <CardDescription>
                Record the physical readings for extinguisher {extinguisher.extinguisher_id}.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="weightReading"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Weight Reading (kg)</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., 5.1" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="pressureGaugeReading"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Pressure Gauge Reading (psi)</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., 150" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>

          <Card>
             <CardHeader>
              <CardTitle>Inspection Checklist</CardTitle>
              <CardDescription>
                Complete the checklist based on IS 2190:2024 standards.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-6">
                <div>
                    <h3 className="text-sm font-medium mb-4">Common Checks</h3>
                    <div className="grid sm:grid-cols-2 gap-4">
                        {commonChecklist.map(item => (
                            <FormField
                                key={item}
                                control={form.control}
                                name={`checklist.${item}`}
                                render={({ field }) => (
                                    <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                                        <FormControl>
                                            <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                                        </FormControl>
                                        <div className="space-y-1 leading-none">
                                            <FormLabel>{item}</FormLabel>
                                        </div>
                                    </FormItem>
                                )}
                            />
                        ))}
                    </div>
                </div>
                 <div>
                    <h3 className="text-sm font-medium mb-4">{extinguisher.type} Specific Checks</h3>
                     <div className="grid sm:grid-cols-2 gap-4">
                        {typeSpecificChecklist.map(item => (
                             <FormField
                                key={item}
                                control={form.control}
                                name={`checklist.${item}`}
                                render={({ field }) => (
                                    <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                                        <FormControl>
                                            <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                                        </FormControl>
                                        <div className="space-y-1 leading-none">
                                            <FormLabel>{item}</FormLabel>
                                        </div>
                                    </FormItem>
                                )}
                            />
                        ))}
                    </div>
                </div>
            </CardContent>
          </Card>

           <Card>
            <CardHeader>
              <CardTitle>Notes & Submission</CardTitle>
            </CardHeader>
            <CardContent>
              <FormField
                control={form.control}
                name="notes"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Additional Notes</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Any observations, defects, or comments..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>
          
          <div className="flex justify-end gap-2">
            <Button variant="outline">Save Inspection</Button>
            <form action={dispatch}>
                <input type="hidden" name="extinguisherType" value={form.getValues('extinguisherType')} />
                <input type="hidden" name="lastInspectionDate" value={form.getValues('lastInspectionDate')} />
                <input type="hidden" name="weightReading" value={form.getValues('weightReading')} />
                <input type="hidden" name="pressureGaugeReading" value={form.getValues('pressureGaugeReading')} />
                <input type="hidden" name="location" value={form.getValues('location')} />
                <input type="hidden" name="notes" value={form.getValues('notes')} />
                <SubmitButton />
            </form>
          </div>

        </form>
      </Form>
        <AlertDialog open={isAlertOpen} onOpenChange={setIsAlertOpen}>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle className="flex items-center gap-2">
                        {state.result?.isCompliant ? (
                            <Check className="h-6 w-6 text-green-500" />
                        ) : (
                            <AlertTriangle className="h-6 w-6 text-yellow-500" />
                        )}
                        AI Compliance Analysis
                    </AlertDialogTitle>
                    <AlertDialogDescription className="pt-4 text-left">
                        <h3 className="font-semibold text-foreground mb-2">Compliance Status:
                            <span className={state.result?.isCompliant ? 'text-green-600' : 'text-red-600'}>
                                {state.result?.isCompliant ? ' Compliant' : ' Not Compliant'}
                            </span>
                        </h3>
                        <Separator className="my-2" />
                        <p className="text-sm text-muted-foreground whitespace-pre-wrap">{state.result?.complianceDetails}</p>
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogAction>Close</AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    </>
  );
}
