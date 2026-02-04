'use server';

/**
 * @fileOverview Simulates recording evidence (audio or video) during an emergency.
 *
 * - simulateEmergencyRecording - Simulates the emergency recording process.
 * - SimulateEmergencyRecordingInput - The input type for the simulateEmergencyRecording function.
 * - SimulateEmergencyRecordingOutput - The return type for the simulateEmergencyRecording function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SimulateEmergencyRecordingInputSchema = z.object({
  emergencyTriggered: z
    .boolean()
    .describe('Indicates whether an emergency has been triggered.'),
});
export type SimulateEmergencyRecordingInput = z.infer<
  typeof SimulateEmergencyRecordingInputSchema
>;

const SimulateEmergencyRecordingOutputSchema = z.object({
  recordingStarted: z
    .boolean()
    .describe('Indicates whether the recording has started.'),
  timestamp: z
    .string()
    .describe('The timestamp when the recording started.'),
  waveform: z
    .string()
    .describe('A mock audio waveform representation (example: \'   | | |   | | |   \').'),
});
export type SimulateEmergencyRecordingOutput = z.infer<
  typeof SimulateEmergencyRecordingOutputSchema
>;

export async function simulateEmergencyRecording(
  input: SimulateEmergencyRecordingInput
): Promise<SimulateEmergencyRecordingOutput> {
  return simulateEmergencyRecordingFlow(input);
}

const simulateEmergencyRecordingPrompt = ai.definePrompt({
  name: 'simulateEmergencyRecordingPrompt',
  input: {schema: SimulateEmergencyRecordingInputSchema},
  output: {schema: SimulateEmergencyRecordingOutputSchema},
  prompt: `You are simulating the emergency recording feature of a safety app.

  If an emergency has been triggered (emergencyTriggered is true), simulate the start of a recording.
  Provide a timestamp indicating when the recording started, and generate a mock audio waveform representation.
  The recordingStarted field should be true if the emergency has been triggered, false otherwise.

  If the emergency has not been triggered, set recordingStarted to false and leave the timestamp and waveform blank.

  The waveform should be a simple text-based visualization, for example: \'   | | |   | | |   \'.

  Output the result in JSON format.
  `,
});

const simulateEmergencyRecordingFlow = ai.defineFlow(
  {
    name: 'simulateEmergencyRecordingFlow',
    inputSchema: SimulateEmergencyRecordingInputSchema,
    outputSchema: SimulateEmergencyRecordingOutputSchema,
  },
  async input => {
    if (!input.emergencyTriggered) {
      return {
        recordingStarted: false,
        timestamp: '',
        waveform: '',
      };
    }

    const now = new Date();
    const timestamp = now.toISOString();
    const waveform = '   | | |   | | |   ';

    const {output} = await simulateEmergencyRecordingPrompt({
      emergencyTriggered: input.emergencyTriggered,
    });

    return {
      recordingStarted: true,
      timestamp: timestamp,
      waveform: waveform,
    };
  }
);
