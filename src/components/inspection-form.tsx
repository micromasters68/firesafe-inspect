
'use client';

import { useActionState, useEffect, useState, useRef } from 'react';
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
import { AlertTriangle, Camera, Check, Languages, Loader2, Mic, MicOff, Sparkles, Upload, Clock, MapPin } from 'lucide-react';
import { Separator } from './ui/separator';
import Image from 'next/image';
import { useToast } from '@/hooks/use-toast';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { CameraCaptureDialog } from './camera-capture-dialog';

const formSchema = z.object({
  extinguisherId: z.string(),
  extinguisherType: z.string(),
  location: z.string(),
  lastInspectionDate: z.string(),
  inspectionDateTime: z.string(),
  gpsCoordinates: z.string(),
  weightReading: z.string().min(1, 'Weight reading is required'),
  pressureGaugeReading: z.string().min(1, 'Pressure reading is required'),
  notes: z.string().optional(),
  checklist: z.record(z.boolean()),
  photo: z.any().optional(),
});

type FormData = z.infer<typeof formSchema>;

const checklists: Record<ExtinguisherType, string[]> = {
  CO2: [
    'Located in designated place',
    'Tamper seals intact',
    'Exterior cleaned',
    'Weigh unit', 
    'Inspect horn/hose', 
    'Check valve assembly'
  ],
  Powder: [
    'Located in designated place',
    'Pressure gauge operable',
    'Tamper seals intact',
    'Exterior cleaned',
    'Weigh unit', 
    'Inspect nozzle', 
    'Check powder flow'
  ],
  Water: [
    'Located in designated place',
    'Pressure gauge operable',
    'Tamper seals intact',
    'Exterior cleaned',
    'Open unit', 
    'Inspect cartridge', 
    'Check liquid'
  ],
  'Wet Chemical': [
    'Located in designated place',
    'Pressure gauge operable',
    'Tamper seals intact',
    'Exterior cleaned',
    'Check nozzle for blockage',
    'Verify chemical expiry date',
  ],
  'Foam': [
    'Located in designated place',
    'Pressure gauge operable',
    'Tamper seals intact',
    'Exterior cleaned',
    'Check nozzle for blockage',
    'Verify foam concentrate level',
  ],
};

const languages = [
    { value: 'en-IN', label: 'English' },
    { value: 'hi-IN', label: 'Hindi' },
    { value: 'te-IN', label: 'Telugu' },
    { value: 'ta-IN', label: 'Tamil' },
    { value: 'kn-IN', label: 'Kannada' },
    { value: 'ml-IN', label: 'Malayalam' },
    { value: 'bn-IN', label: 'Bengali' },
    { value: 'mr-IN', label: 'Marathi' },
];


export function InspectionForm({ extinguisher }: { extinguisher: Extinguisher }) {
  const [isAlertOpen, setIsAlertOpen] = useState(false);
  const [isCameraDialogOpen, setIsCameraDialogOpen] = useState(false);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const initialState = { message: null, result: null };
  const [state, dispatch] = useActionState(runComplianceCheck, initialState);
  
  const [isRecording, setIsRecording] = useState(false);
  const [recognitionLang, setRecognitionLang] = useState('en-IN');
  const recognitionRef = useRef<any>(null);
  const { toast } = useToast();
  
  const [dateTime, setDateTime] = useState('');
  const [gpsCoords, setGpsCoords] = useState('');

  const relevantChecklist = checklists[extinguisher.type] || [];

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      extinguisherId: extinguisher.extinguisher_id,
      extinguisherType: extinguisher.type,
      location: extinguisher.location,
      lastInspectionDate: extinguisher.last_inspection_date,
      inspectionDateTime: '',
      gpsCoordinates: '',
      weightReading: '',
      pressureGaugeReading: '',
      notes: '',
      checklist: relevantChecklist.reduce((acc, item) => ({...acc, [item]: false }), {}),
    },
  });

  useEffect(() => {
    const currentDateTime = new Date().toLocaleString();
    setDateTime(currentDateTime);
    form.setValue('inspectionDateTime', currentDateTime);

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const coords = `${position.coords.latitude.toFixed(5)}, ${position.coords.longitude.toFixed(5)}`;
          setGpsCoords(coords);
          form.setValue('gpsCoordinates', coords);
        },
        (error) => {
          setGpsCoords('Unavailable');
          form.setValue('gpsCoordinates', 'Unavailable');
           toast({
            variant: "destructive",
            title: "GPS Error",
            description: "Could not retrieve GPS coordinates. Please ensure location services are enabled.",
        });
        }
      );
    } else {
        setGpsCoords('Not supported');
        form.setValue('gpsCoordinates', 'Not supported');
    }
  }, [form, toast]);


  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false; 
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = recognitionLang;

      recognitionRef.current.onresult = (event: any) => {
        const transcript = event.results[event.results.length - 1][0].transcript.trim();
        if (transcript) {
          const currentNotes = form.getValues('notes') || '';
          form.setValue('notes', (currentNotes + ' ' + transcript).trim());
        }
        setIsRecording(false);
      };

      recognitionRef.current.onend = () => {
         setIsRecording(false);
      };

      recognitionRef.current.onerror = (event: any) => {
        if (event.error === 'aborted') {
            setIsRecording(false);
            return;
        }
        if (event.error === 'no-speech') {
            toast({
                title: "No Speech Detected",
                description: "Please try speaking again.",
            });
            setIsRecording(false);
            return;
        }
        console.error('Speech recognition error', event.error);
        toast({
            variant: "destructive",
            title: "Speech Recognition Error",
            description: event.error,
        });
        setIsRecording(false);
      };

    } else {
        toast({
            variant: "destructive",
            title: "Unsupported Browser",
            description: "Your browser does not support voice-to-text.",
        });
    }

    return () => {
        if(recognitionRef.current) {
            recognitionRef.current.abort();
        }
    }
  }, [toast, form, recognitionLang]);


  const handleToggleRecording = () => {
    if (!recognitionRef.current) return;

    if (isRecording) {
      recognitionRef.current.stop();
      setIsRecording(false);
    } else {
      try {
        recognitionRef.current.lang = recognitionLang;
        recognitionRef.current.start();
        setIsRecording(true);
      } catch (err) {
        console.error("Error starting speech recognition:", err);
         toast({
            variant: "destructive",
            title: "Could not start recording",
            description: "Please check microphone permissions and try again.",
        });
        setIsRecording(false);
      }
    }
  };


  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
        const reader = new FileReader();
        reader.onloadend = () => {
            setPhotoPreview(reader.result as string);
        };
        reader.readAsDataURL(file);
        form.setValue('photo', file);
    }
  }

  const handleCapture = (dataUri: string) => {
    setPhotoPreview(dataUri);
    // Convert base64 to a Blob so it can be handled like a file
    fetch(dataUri)
      .then(res => res.blob())
      .then(blob => {
        const file = new File([blob], "capture.jpg", { type: "image/jpeg" });
        form.setValue('photo', file);
      });
  }
  
  useEffect(() => {
    if (state.result) {
        setIsAlertOpen(true);
    }
  }, [state.result]);

  const isPending = form.formState.isSubmitting;

  return (
    <>
      <Form {...form}>
        <form 
          action={dispatch}
          className="grid gap-6"
        >
          {/* Hidden inputs to pass data not directly in form fields */}
            <input type="hidden" {...form.register('extinguisherType')} />
            <input type="hidden" {...form.register('lastInspectionDate')} />
            <input type="hidden" {...form.register('location')} />
            <input type="hidden" {...form.register('inspectionDateTime')} />
            <input type="hidden" {...form.register('gpsCoordinates')} />

          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-6">
                <Card>
                    <CardHeader>
                    <CardTitle>Inspection Details</CardTitle>
                    <CardDescription>
                        Record the physical readings for extinguisher {extinguisher.extinguisher_id}.
                    </CardDescription>
                    </CardHeader>
                    <CardContent className="grid gap-4">
                     <div className="grid sm:grid-cols-2 gap-4">
                        <div className="flex items-center space-x-2">
                            <Clock className="h-5 w-5 text-muted-foreground" />
                            <div className="flex flex-col">
                                <span className="text-sm font-medium">Date & Time</span>
                                <span className="text-sm text-muted-foreground">{dateTime || 'Loading...'}</span>
                            </div>
                        </div>
                        <div className="flex items-center space-x-2">
                            <MapPin className="h-5 w-5 text-muted-foreground" />
                            <div className="flex flex-col">
                                <span className="text-sm font-medium">GPS Coordinates</span>
                                <span className="text-sm text-muted-foreground">{gpsCoords || 'Loading...'}</span>
                            </div>
                        </div>
                    </div>
                    <Separator />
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
                        <CardTitle>Photo Evidence</CardTitle>
                        <CardDescription>Upload a photo of the extinguisher's condition.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <FormField
                        control={form.control}
                        name="photo"
                        render={({ field }) => (
                            <FormItem>
                            <FormControl>
                                <div className="relative flex flex-col items-center justify-center w-full h-48 border-2 border-dashed rounded-lg bg-muted/50">
                                {photoPreview ? (
                                    <Image src={photoPreview} alt="Photo preview" layout="fill" objectFit="contain" className="rounded-lg" />
                                ) : (
                                    <div className="text-center p-4">
                                        <p className="mb-2 text-sm text-muted-foreground">
                                            No photo selected.
                                        </p>
                                    </div>
                                )}
                                </div>
                            </FormControl>
                             <div className="flex gap-2 mt-2">
                                <Button type="button" variant="outline" className="w-full" onClick={() => fileInputRef.current?.click()}>
                                    <Upload className="mr-2 h-4 w-4" />
                                    Upload File
                                </Button>
                                <Button type="button" variant="outline" className="w-full" onClick={() => setIsCameraDialogOpen(true)}>
                                    <Camera className="mr-2 h-4 w-4" />
                                    Take Photo
                                </Button>
                            </div>
                            <Input 
                                type="file" 
                                ref={fileInputRef}
                                className="hidden"
                                accept="image/*"
                                onChange={handlePhotoChange}
                            />
                            <FormMessage />
                            </FormItem>
                        )}
                        />
                    </CardContent>
                </Card>
            </div>
            <div className="flex flex-col gap-6">
                <Card>
                    <CardHeader>
                    <CardTitle>Inspection Checklist</CardTitle>
                    <CardDescription>
                        Complete the checklist based on IS 2190:2024 standards for a {extinguisher.type} extinguisher.
                    </CardDescription>
                    </CardHeader>
                    <CardContent className="grid gap-4">
                        <div className="grid gap-3">
                            {relevantChecklist.map(item => (
                                <FormField
                                    key={item}
                                    control={form.control}
                                    name={`checklist.${item}`}
                                    render={({ field }) => (
                                        <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-3">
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
                    </CardContent>
                </Card>
            </div>
          </div>
          
          <Card>
            <CardHeader>
              <CardTitle>Notes &amp; Submission</CardTitle>
            </CardHeader>
            <CardContent>
              <FormField
                control={form.control}
                name="notes"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Additional Notes</FormLabel>
                    <div className="relative">
                        <FormControl>
                        <Textarea placeholder="Any observations, defects, or comments..." {...field} className="pr-20"/>
                        </FormControl>
                        <div className="absolute bottom-2 right-2 flex items-center gap-2">
                             <Select value={recognitionLang} onValueChange={setRecognitionLang}>
                                <SelectTrigger className="w-auto h-8 px-2">
                                    <Languages className="h-4 w-4" />
                                </SelectTrigger>
                                <SelectContent align="end">
                                    {languages.map(lang => (
                                        <SelectItem key={lang.value} value={lang.value}>
                                            {lang.label}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            <Button
                                type="button"
                                size="icon"
                                variant={isRecording ? "destructive" : "outline"}
                                className="h-8 w-8"
                                onClick={handleToggleRecording}
                            >
                                {isRecording ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                                <span className="sr-only">{isRecording ? 'Stop recording' : 'Start recording'}</span>
                            </Button>
                        </div>
                    </div>
                    {isRecording && <FormDescription className='pt-2'>Recording in {languages.find(l => l.value === recognitionLang)?.label}... Speak into your microphone.</FormDescription>}
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>
          
          <div className="flex justify-end gap-2">
            <Button variant="outline">Save Inspection</Button>
            <Button type="submit" disabled={isPending}>
              {isPending ? (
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
                    <div className="pt-4 text-left">
                        <div className="font-semibold text-foreground mb-2">Compliance Status:
                            <span className={state.result?.isCompliant ? 'text-green-600' : 'text-red-600'}>
                                {state.result?.isCompliant ? ' Compliant' : ' Not Compliant'}
                            </span>
                        </div>
                        <Separator className="my-2" />
                        <AlertDialogDescription asChild>
                            <div className="text-sm text-muted-foreground whitespace-pre-wrap">
                                {state.result?.complianceDetails}
                            </div>
                        </AlertDialogDescription>
                    </div>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogAction>Close</AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
        <CameraCaptureDialog 
            isOpen={isCameraDialogOpen}
            onClose={() => setIsCameraDialogOpen(false)}
            onCapture={handleCapture}
        />
    </>
  );
}
