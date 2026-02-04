"use client";

import { useEffect, useState } from "react";
import { simulateEmergencyRecording, SimulateEmergencyRecordingOutput } from "@/ai/flows/emergency-evidence-recording";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mic } from "lucide-react";

export default function EmergencyEvidence() {
  const [recordingData, setRecordingData] = useState<SimulateEmergencyRecordingOutput | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const runSimulation = async () => {
      setIsLoading(true);
      try {
        const result = await simulateEmergencyRecording({ emergencyTriggered: true });
        setRecordingData(result);
      } catch (error) {
        console.error("Error simulating emergency recording:", error);
        setRecordingData({
          recordingStarted: false,
          timestamp: "",
          waveform: "Error",
        });
      } finally {
        setIsLoading(false);
      }
    };

    runSimulation();
  }, []);

  return (
    <Card className="w-full max-w-sm bg-secondary">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <Mic className="w-5 h-5" />
          Emergency Evidence
        </CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading && <p className="text-sm text-muted-foreground">Initializing recording...</p>}
        
        {recordingData?.recordingStarted && (
          <div className="space-y-2">
            <p className="text-sm font-semibold text-green-600 animate-pulse">Recording Started</p>
            <div className="flex items-center justify-center h-10 bg-background/50 rounded-md gap-1 p-2">
              {Array.from({ length: 15 }).map((_, i) => (
                <div key={i} className="waveform-bar w-1 bg-accent rounded-full" style={{height: `${Math.random() * 80 + 20}%`}}></div>
              ))}
            </div>
            <p className="text-xs text-muted-foreground">
              Started at: {new Date(recordingData.timestamp).toLocaleTimeString()}
            </p>
          </div>
        )}
        
        {!isLoading && !recordingData?.recordingStarted && (
          <p className="text-sm text-muted-foreground">Recording failed to start.</p>
        )}
      </CardContent>
    </Card>
  );
}
