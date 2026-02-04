import Link from "next/link";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShieldAlert, Users, MapPin, Phone, HeartHandshake } from "lucide-react";

export default function Home() {
  const quickAccessTiles = [
    {
      title: "Emergency Contacts",
      icon: Users,
      href: "/contacts",
      description: "Manage your trusted contacts",
    },
    {
      title: "Live Location",
      icon: MapPin,
      href: "/location",
      description: "View your location status",
    },
    {
      title: "Helpline Numbers",
      icon: Phone,
      href: "/services",
      description: "Quick access to help",
    },
    {
      title: "Women Services",
      icon: HeartHandshake,
      href: "/services#women-services",
      description: "Dedicated support services",
    },
  ];

  return (
    <div className="flex flex-col items-center justify-center space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl font-headline">
          Stay Safe, Stay Connected
        </h1>
        <p className="mt-3 text-base text-muted-foreground sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl">
          Your personal safety companion. Tap SOS in an emergency.
        </p>
      </div>

      <Link href="/sos">
        <Button
          variant="destructive"
          className="relative w-48 h-48 rounded-full shadow-2xl bg-red-500 hover:bg-red-600 text-white animate-pulse"
          aria-label="Activate SOS"
        >
          <div className="flex flex-col items-center justify-center">
            <ShieldAlert className="w-16 h-16" />
            <span className="mt-2 text-2xl font-bold">SOS</span>
          </div>
        </Button>
      </Link>

      <div className="w-full max-w-4xl pt-8">
        <h2 className="text-2xl font-bold text-center mb-6 font-headline">Quick Actions</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {quickAccessTiles.map((tile) => (
            <Link href={tile.href} key={tile.title}>
              <Card className="hover:bg-secondary transition-colors h-full text-center">
                <CardHeader className="flex flex-col items-center">
                  <div className="p-3 rounded-full bg-primary/20 text-primary-foreground">
                    <tile.icon className="w-8 h-8 text-primary" />
                  </div>
                </CardHeader>
                <CardContent>
                  <CardTitle className="text-lg">{tile.title}</CardTitle>
                  <p className="text-sm text-muted-foreground mt-1">{tile.description}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
