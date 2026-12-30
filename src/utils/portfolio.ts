import { WHATSAPP_NUMBER } from '../data/content';

export interface ContactFormInput {
  service: string;
  fullName: string;
  contact: string;
  project: string;
}

export interface ContactFormErrors {
  fullName?: string;
  contact?: string;
  project?: string;
}

export function cycleIndex(current: number, delta: number, length: number): number {
  if (length <= 0) return 0;
  return (current + delta + length) % length;
}

export function validateContactForm(input: ContactFormInput): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (input.fullName.trim().length < 2) {
    errors.fullName = 'Veuillez renseigner votre nom complet.';
  }

  const trimmedContact = input.contact.trim();
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedContact);
  const digits = trimmedContact.replace(/[^\d]/g, '');
  const isPhone = digits.length >= 8;

  if (!trimmedContact || (!isEmail && !isPhone)) {
    errors.contact = 'Indiquez un numéro WhatsApp valide ou une adresse email.';
  }

  if (input.project.trim().length < 10) {
    errors.project = 'Décrivez brièvement votre projet (au moins 10 caractères).';
  }

  return errors;
}

export function buildWhatsAppMessage(input: ContactFormInput): string {
  const lines = [
    'Bonjour Gildas,',
    `Je souhaite échanger à propos de : ${input.service}.`,
    `Nom : ${input.fullName.trim()}`,
    `Contact : ${input.contact.trim()}`,
    `Projet : ${input.project.trim()}`,
  ];
  return lines.join('\n');
}

export function buildWhatsAppUrl(text: string, phone: string = WHATSAPP_NUMBER): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}
