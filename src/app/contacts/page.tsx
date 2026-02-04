"use client";

import { useAppContext } from "@/contexts/app-context";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { User, Phone, Heart, Trash2 } from "lucide-react";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Skeleton } from "@/components/ui/skeleton";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  phone: z.string().regex(/^\+?[0-9\s-]{10,15}$/, "Invalid phone number"),
  relationship: z.string().min(2, "Relationship must be at least 2 characters"),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function ContactsPage() {
  const { contacts, addContact, removeContact, isLoading } = useAppContext();

  const { register, handleSubmit, formState: { errors }, reset } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit: SubmitHandler<ContactFormData> = (data) => {
    addContact(data);
    reset();
  };

  return (
    <div className="container mx-auto max-w-2xl">
      <h1 className="text-3xl font-bold mb-6 font-headline">Emergency Contacts</h1>
      
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Add New Contact</CardTitle>
          <CardDescription>You can add up to 3 emergency contacts.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <Label htmlFor="name">Name</Label>
              <Input id="name" {...register("name")} placeholder="e.g., Jane Doe" />
              {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
            </div>
            <div>
              <Label htmlFor="phone">Phone Number</Label>
              <Input id="phone" {...register("phone")} type="tel" placeholder="e.g., +1234567890" />
              {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>}
            </div>
            <div>
              <Label htmlFor="relationship">Relationship</Label>
              <Input id="relationship" {...register("relationship")} placeholder="e.g., Mother" />
              {errors.relationship && <p className="text-red-500 text-sm mt-1">{errors.relationship.message}</p>}
            </div>
            <Button type="submit" disabled={contacts.length >= 3}>Add Contact</Button>
          </form>
        </CardContent>
      </Card>

      <div>
        <h2 className="text-2xl font-bold mb-4 font-headline">Your Contacts</h2>
        {isLoading ? (
            <div className="space-y-4">
                <Skeleton className="h-24 w-full" />
                <Skeleton className="h-24 w-full" />
            </div>
        ) : contacts.length === 0 ? (
          <p className="text-muted-foreground">You haven't added any emergency contacts yet.</p>
        ) : (
          <div className="space-y-4">
            {contacts.map((contact) => (
              <Card key={contact.id} className="flex items-center p-4">
                <div className="flex-1 space-y-1">
                  <p className="font-bold flex items-center gap-2"><User className="w-4 h-4 text-muted-foreground" />{contact.name}</p>
                  <p className="text-sm text-muted-foreground flex items-center gap-2"><Phone className="w-4 h-4 text-muted-foreground" />{contact.phone}</p>
                  <p className="text-sm text-muted-foreground flex items-center gap-2"><Heart className="w-4 h-4 text-muted-foreground" />{contact.relationship}</p>
                </div>
                <Button variant="ghost" size="icon" onClick={() => removeContact(contact.id)}>
                  <Trash2 className="w-5 h-5 text-red-500" />
                </Button>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
