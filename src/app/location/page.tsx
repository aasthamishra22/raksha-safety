"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useAppContext } from "@/contexts/app-context";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AlertCircle, CheckCircle } from "lucide-react";

export default function LocationPage() {
  const { isEmergencyActive, setEmergencyActive } = useAppContext();
  const router = useRouter();
  const mapImage = PlaceHolderImages.find(img => img.id === "map-background");

  const handleStopSharing = () => {
    setEmergencyActive(false);
    router.push("/");
  };

  return (
    <div className="container mx-auto max-w-4xl">
      <h1 className="text-3xl font-bold mb-6 font-headline">Live Location</h1>
      
      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            {isEmergencyActive ? (
              <AlertCircle className="w-5 h-5 text-red-500" />
            ) : (
              <CheckCircle className="w-5 h-5 text-green-500" />
            )}
            Location Sharing Status
          </CardTitle>
        </CardHeader>
        <CardContent>
          {isEmergencyActive ? (
            <div className="text-center">
              <p className="text-lg font-semibold text-red-600">
                SHARING ACTIVE
              </p>
              <p className="text-muted-foreground mt-1">
                Your location is being shared with your emergency contacts.
              </p>
              <Button onClick={handleStopSharing} variant="destructive" className="mt-4">
                Stop Sharing
              </Button>
            </div>
          ) : (
             <div className="text-center">
              <p className="text-lg font-semibold text-green-600">
                NOT SHARING
              </p>
              <p className="text-muted-foreground mt-1">
                Your location is not being shared. Activate SOS in an emergency.
              </p>
            </div>
          )}
        </CardContent>
      </Card>
      
      <Card>
        <CardContent className="p-2 md:p-4">
          <div className="aspect-[4/3] w-full overflow-hidden rounded-lg relative">
            {mapImage ? (
              <Image
                src={mapImage.imageUrl}
                alt={mapImage.description}
                fill
                className="object-cover"
                data-ai-hint={mapImage.imageHint}
                priority
              />
            ) : (
              <div className="w-full h-full bg-muted flex items-center justify-center">
                <p>Map not available</p>
              </div>
            )}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                <div className="w-4 h-4 bg-blue-500 rounded-full animate-ping"></div>
                <div className="w-3 h-3 bg-blue-600 rounded-full absolute"></div>
                <p className="mt-4 bg-black/50 text-white text-xs px-2 py-1 rounded">Your Location</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
