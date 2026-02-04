"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useToast } from "@/hooks/use-toast";

export interface Contact {
  id: string;
  name: string;
  phone: string;
  relationship: string;
}

interface AppContextType {
  isEmergencyActive: boolean;
  setEmergencyActive: (active: boolean) => void;
  contacts: Contact[];
  addContact: (contact: Omit<Contact, 'id'>) => void;
  removeContact: (id: string) => void;
  isLoading: boolean;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [isEmergencyActive, setEmergencyActiveState] = useState(false);
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    try {
      const storedContacts = localStorage.getItem('raksha-contacts');
      if (storedContacts) {
        setContacts(JSON.parse(storedContacts));
      }
    } catch (error) {
      console.error("Failed to load contacts from localStorage", error);
    }
    setIsLoading(false);
  }, []);

  useEffect(() => {
    if (!isLoading) {
      try {
        localStorage.setItem('raksha-contacts', JSON.stringify(contacts));
      } catch (error) {
        console.error("Failed to save contacts to localStorage", error);
      }
    }
  }, [contacts, isLoading]);

  const setEmergencyActive = (active: boolean) => {
    setEmergencyActiveState(active);
  };

  const addContact = (contact: Omit<Contact, 'id'>) => {
    if (contacts.length >= 3) {
      toast({
        variant: "destructive",
        title: "Limit Reached",
        description: "You can add a maximum of 3 emergency contacts.",
      });
      return;
    }
    const newContact = { ...contact, id: new Date().toISOString() };
    setContacts(prev => [...prev, newContact]);
    toast({
      title: "Contact Added",
      description: `${contact.name} has been added to your emergency contacts.`,
    });
  };

  const removeContact = (id: string) => {
    const contactToRemove = contacts.find(c => c.id === id);
    setContacts(prev => prev.filter(contact => contact.id !== id));
    if (contactToRemove) {
      toast({
        title: "Contact Removed",
        description: `${contactToRemove.name} has been removed.`,
      });
    }
  };

  const value = {
    isEmergencyActive,
    setEmergencyActive,
    contacts,
    addContact,
    removeContact,
    isLoading
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}
