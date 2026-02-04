import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone, Building, Scale, ShieldCheck } from "lucide-react";

const helplines = [
  { name: "Police", number: "112", description: "National Emergency Number" },
  { name: "Women Helpline", number: "181", description: "For women in distress" },
  { name: "Ambulance", number: "102", description: "Medical emergencies" },
  { name: "Child Helpline", number: "1098", description: "For children in need" },
];

const womenServices = [
  {
    id: "taxi",
    title: "Women-Only Taxi Services",
    icon: Building,
    content:
      "Provides safe and reliable transportation options exclusively for women, operated by verified drivers. Services are available in major cities, often with features like real-time tracking and an in-app SOS button.",
  },
  {
    id: "legal",
    title: "Legal Aid Services",
    icon: Scale,
    content:
      "Offers free or low-cost legal assistance to women on matters such as domestic violence, property rights, and harassment. Connects you with qualified lawyers and NGOs specializing in women's rights.",
  },
  {
    id: "crisis-centers",
    title: "One-Stop Crisis Centers",
    icon: ShieldCheck,
    content:
      "Integrated centers providing medical, legal, psychological, and counseling support to women affected by violence. These centers are often located within or near hospitals.",
  },
];

export default function ServicesPage() {
  return (
    <div className="container mx-auto max-w-4xl">
      <h1 className="text-3xl font-bold mb-8 font-headline">Government Services</h1>

      <section id="helplines" className="mb-12">
        <h2 className="text-2xl font-bold mb-4 font-headline">Helpline Numbers</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {helplines.map((helpline) => (
            <Card key={helpline.number}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-lg">{helpline.name}</CardTitle>
                <Phone className="w-5 h-5 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold">{helpline.number}</p>
                <p className="text-xs text-muted-foreground">{helpline.description}</p>
                 <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="outline" className="mt-4 w-full">
                      Call (Simulated)
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Simulated Call</AlertDialogTitle>
                      <AlertDialogDescription>
                        This is a UI preview. In a real app, this action would call {helpline.name} at {helpline.number}. No actual call will be made.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction>OK</AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section id="women-services">
        <h2 className="text-2xl font-bold mb-4 font-headline">Women-Only Government Services</h2>
        <Accordion type="single" collapsible className="w-full">
          {womenServices.map((service) => (
            <AccordionItem value={service.id} key={service.id}>
              <AccordionTrigger className="text-lg hover:no-underline">
                <div className="flex items-center gap-3">
                  <service.icon className="w-5 h-5 text-accent" />
                  {service.title}
                </div>
              </AccordionTrigger>
              <AccordionContent className="text-base text-muted-foreground pl-10">
                {service.content}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </div>
  );
}
