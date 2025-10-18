'use server';

/**
 * @fileOverview An AI-powered tool to analyze extinguisher details against IS 2190:2024.
 *
 * - complianceCheck - A function that performs the compliance check.
 * - ComplianceCheckInput - The input type for the complianceCheck function.
 * - ComplianceCheckOutput - The return type for the complianceCheck function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ComplianceCheckInputSchema = z.object({
  extinguisherType: z.string().describe('The type of fire extinguisher (e.g., CO2, Powder, Water, Wet Chemical, Foam).'),
  lastInspectionDate: z.string().describe('The date of the last inspection (YYYY-MM-DD).'),
  weightReading: z.string().describe('Weight reading of the extinguisher.'),
  pressureGaugeReading: z.string().describe('Pressure gauge reading of the extinguisher.'),
  location: z.string().describe('The location of the extinguisher (e.g., Server Room).'),
  inspectionDateTime: z.string().describe('The date and time of the current inspection.'),
  gpsCoordinates: z.string().describe('The GPS coordinates where the inspection was performed.'),
  notes: z.string().optional().describe('Any additional notes regarding the extinguisher.'),
});
export type ComplianceCheckInput = z.infer<typeof ComplianceCheckInputSchema>;

const ComplianceCheckOutputSchema = z.object({
  isCompliant: z.boolean().describe('Whether the extinguisher is compliant with IS 2190:2024.'),
  complianceDetails: z.string().describe('Detailed report of the compliance check, including any issues found and recommendations.'),
});
export type ComplianceCheckOutput = z.infer<typeof ComplianceCheckOutputSchema>;

export async function complianceCheck(input: ComplianceCheckInput): Promise<ComplianceCheckOutput> {
  return complianceCheckFlow(input);
}

const prompt = ai.definePrompt({
  name: 'complianceCheckPrompt',
  input: {schema: ComplianceCheckInputSchema},
  output: {schema: ComplianceCheckOutputSchema},
  prompt: `You are an expert in fire safety and compliance with IS 2190:2024 standards. Analyze the following fire extinguisher details and determine if it is compliant.

Extinguisher Type: {{{extinguisherType}}}
Last Inspection Date: {{{lastInspectionDate}}}
Current Inspection Time: {{{inspectionDateTime}}}
GPS Coordinates: {{{gpsCoordinates}}}
Weight Reading: {{{weightReading}}}
Pressure Gauge Reading: {{{pressureGaugeReading}}}
Location: {{{location}}}
Notes: {{{notes}}}

Provide a detailed compliance report, including any issues found and recommendations, and set the isCompliant field appropriately.
`,
});

const complianceCheckFlow = ai.defineFlow(
  {
    name: 'complianceCheckFlow',
    inputSchema: ComplianceCheckInputSchema,
    outputSchema: ComplianceCheckOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
