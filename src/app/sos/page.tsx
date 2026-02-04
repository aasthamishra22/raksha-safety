"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAppContext } from "@/contexts/app-context";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Shield, ShieldAlert, ShieldCheck } from "lucide-react";
import EmergencyEvidence from "@/components/emergency-evidence";
import { cn } from "@/lib/utils";

const ACTIVATION_TIME = 2000; // 2 seconds

export default function SosPage() {
  const { isEmergencyActive, setEmergencyActive, contacts } = useAppContext();
  const router = useRouter();
  const [isHolding, setIsHolding] = useState(false);
  const [activationProgress, setActivationProgress] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const activateSos = () => {
    if (contacts.length === 0) {
      alert("Please add at least one emergency contact before activating SOS.");
      return;
    }
    setEmergencyActive(true);
  };
  
  useEffect(() => {
    if (isEmergencyActive) {
      const redirectTimer = setTimeout(() => {
        router.push('/location');
      }, 5000);
      return () => clearTimeout(redirectTimer);
    }
  }, [isEmergencyActive, router]);

  const handlePressStart = () => {
    if (isEmergencyActive) return;
    setIsHolding(true);
    const startTime = Date.now();
    timerRef.current = setInterval(() => {
      const elapsedTime = Date.now() - startTime;
      const progress = Math.min((elapsedTime / ACTIVATION_TIME) * 100, 100);
      setActivationProgress(progress);
      if (progress >= 100) {
        clearInterval(timerRef.current!);
        activateSos();
      }
    }, 50);
  };

  const handlePressEnd = () => {
    if (isEmergencyActive) return;
    setIsHolding(false);
    if (timerRef.current) clearInterval(timerRef.current);
    if (activationProgress < 100) {
      setActivationProgress(0);
    }
  };

  const handleStop = () => {
    setEmergencyActive(false);
    setActivationProgress(0);
    router.push('/');
  };

  return (
    <div className="container mx-auto max-w-lg text-center flex flex-col items-center justify-center h-full">
      {isEmergencyActive ? (
        <div className="space-y-6 flex flex-col items-center">
          <ShieldCheck className="w-24 h-24 text-green-500" />
          <h1 className="text-3xl font-bold text-green-500 font-headline">EMERGENCY ACTIVATED</h1>
          <p className="text-muted-foreground">
            Help request sent to your emergency contacts. Your location is being shared.
            Redirecting to live map...
          </p>
          <EmergencyEvidence />
          <Button onClick={handleStop} variant="outline" size="lg">
            Deactivate SOS
          </Button>
        </div>
      ) : (
        <div className="space-y-6 flex flex-col items-center">
          <ShieldAlert className="w-24 h-24 text-red-500" />
          <h1 className="text-3xl font-bold font-headline">Emergency SOS</h1>
          <p className="text-muted-foreground">
            Press and hold the button to send an alert to your emergency contacts and share your live location.
          </p>
          
          <div className="relative w-64 h-64">
            <button
              onMouseDown={handlePressStart}
              onMouseUp={handlePressEnd}
              onMouseLeave={handlePressEnd}
              onTouchStart={(e) => {e.preventDefault(); handlePressStart();}}
              onTouchEnd={(e) => {e.preventDefault(); handlePressEnd();}}
              disabled={isHolding}
              className={cn(
                "w-64 h-64 rounded-full flex items-center justify-center transition-transform duration-200",
                isHolding ? 'bg-red-700 scale-95' : 'bg-red-500 hover:bg-red-600',
                "text-white font-bold text-3xl shadow-2xl focus:outline-none focus:ring-4 focus:ring-red-400"
              )}
              aria-label="Press and hold to activate SOS"
            >
              <div className="flex flex-col items-center">
                <Shield className="w-16 h-16"/>
                HOLD
              </div>
            </button>
            {isHolding && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <svg className="w-full h-full" viewBox="0 0 100 100">
                    <circle className="text-gray-300" strokeWidth="5" stroke="currentColor" fill="transparent" r="45" cx="50" cy="50" />
                    <circle
                      className="text-white"
                      strokeWidth="5"
                      strokeDasharray="283"
                      strokeDashoffset={`calc(283 - (283 * ${activationProgress}) / 100)`}
                      strokeLinecap="round"
                      stroke="currentColor"
                      fill="transparent"
                      r="45"
                      cx="50"
                      cy="50"
                      style={{transform: 'rotate(-90deg)', transformOrigin: '50% 50%'}}
                    />
                  </svg>
              </div>
            )}
          </div>
          
          <div className="w-full max-w-xs">
            {isHolding && (
                <p className="text-sm text-muted-foreground mt-2 animate-pulse">
                    Activating... Keep holding.
                </p>
            )}
            {!isHolding && activationProgress === 0 && (
                <p className="text-sm text-muted-foreground mt-2">
                    {contacts.length === 0 ? "Add contacts to enable SOS" : "You are safe."}
                </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
