'use server';

import { complianceCheck, ComplianceCheckInput, ComplianceCheckOutput } from '@/ai/flows/compliance-check-tool';
import { z } from 'zod';

const FormSchema = z.object({
  extinguisherType: z.string(),
  lastInspectionDate: z.string(),
  weightReading: z.string(),
  pressureGaugeReading: z.string(),
  location: z.string(),
  inspectionDateTime: z.string(),
  gpsCoordinates: z.string(),
  notes: z.string().optional(),
});

type State = {
  message?: string | null;
  result?: ComplianceCheckOutput | null;
};

export async function runComplianceCheck(
  prevState: State,
  formData: FormData
): Promise<State> {
  const validatedFields = FormSchema.safeParse({
    extinguisherType: formData.get('extinguisherType'),
    lastInspectionDate: formData.get('lastInspectionDate'),
    weightReading: formData.get('weightReading'),
    pressureGaugeReading: formData.get('pressureGaugeReading'),
    location: formData.get('location'),
    inspectionDateTime: formData.get('inspectionDateTime'),
    gpsCoordinates: formData.get('gpsCoordinates'),
    notes: formData.get('notes'),
  });

  if (!validatedFields.success) {
    console.error(validatedFields.error);
    return {
      message: 'Invalid form data.',
    };
  }

  try {
    const complianceInput: ComplianceCheckInput = validatedFields.data;
    const result = await complianceCheck(complianceInput);
    return {
      message: 'Compliance check complete.',
      result: result,
    };
  } catch (error) {
    console.error(error);
    return {
      message: 'An error occurred during the compliance check.',
    };
  }
}
