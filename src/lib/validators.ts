import type { ContactFieldErrors, ContactPayload } from "@/types/contact";

export function validateContact(payload: Partial<ContactPayload>): ContactFieldErrors {
  const errors: ContactFieldErrors = {};
  if ((payload.name ?? "").trim().length < 2) errors.name = "Please enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((payload.email ?? "").trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if ((payload.message ?? "").trim().length < 15) {
    errors.message = "Please write a short message (at least 15 characters).";
  }
  return errors;
}
