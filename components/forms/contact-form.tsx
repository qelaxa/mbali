"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircle, Send } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name."),
  email: z.string().email("Please enter a valid email address."),
  subject: z.string().min(3, "Please add a short subject."),
  message: z.string().min(20, "Please share at least 20 characters.")
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function ContactForm() {
  const [serverMessage, setServerMessage] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema)
  });

  const onSubmit = handleSubmit(async (values) => {
    setServerMessage(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(values)
      });

      const result = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(result.message ?? "Something went wrong.");
      }

      setServerMessage({
        type: "success",
        message:
          result.message ??
          "Thank you. Your message has been received and we will reply soon."
      });
      reset();
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "We could not send your message. Please try again.";

      setServerMessage({
        type: "error",
        message
      });
    }
  });

  return (
    <form
      id="contact-form"
      className="card-surface space-y-5 p-8"
      onSubmit={onSubmit}
      noValidate
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="name" className="text-sm font-semibold text-brand-slate">
            Name
          </label>
          <Input
            id="name"
            placeholder="Your full name"
            aria-invalid={Boolean(errors.name)}
            {...register("name")}
          />
          {errors.name ? (
            <p className="text-sm text-red-600">{errors.name.message}</p>
          ) : null}
        </div>

        <div className="space-y-2">
          <label htmlFor="email" className="text-sm font-semibold text-brand-slate">
            Email
          </label>
          <Input
            id="email"
            type="email"
            placeholder="you@example.org"
            aria-invalid={Boolean(errors.email)}
            {...register("email")}
          />
          {errors.email ? (
            <p className="text-sm text-red-600">{errors.email.message}</p>
          ) : null}
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="subject" className="text-sm font-semibold text-brand-slate">
          Subject
        </label>
        <Input
          id="subject"
          placeholder="How can we help?"
          aria-invalid={Boolean(errors.subject)}
          {...register("subject")}
        />
        {errors.subject ? (
          <p className="text-sm text-red-600">{errors.subject.message}</p>
        ) : null}
      </div>

      <div className="space-y-2">
        <label htmlFor="message" className="text-sm font-semibold text-brand-slate">
          Message
        </label>
        <Textarea
          id="message"
          placeholder="Tell us about your question, partnership idea, or how you would like to get involved."
          aria-invalid={Boolean(errors.message)}
          {...register("message")}
        />
        {errors.message ? (
          <p className="text-sm text-red-600">{errors.message.message}</p>
        ) : null}
      </div>

      {serverMessage ? (
        <div
          className={`rounded-2xl px-4 py-3 text-sm ${
            serverMessage.type === "success"
              ? "bg-brand-leaf text-brand-primary"
              : "bg-red-50 text-red-700"
          }`}
          role="status"
        >
          {serverMessage.message}
        </div>
      ) : null}

      <Button type="submit" className="w-full sm:w-auto" disabled={isSubmitting}>
        {isSubmitting ? (
          <>
            <LoaderCircle size={16} className="animate-spin" />
            Sending...
          </>
        ) : (
          <>
            <Send size={16} />
            Send message
          </>
        )}
      </Button>
    </form>
  );
}
