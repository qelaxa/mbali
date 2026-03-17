"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircle, MailCheck } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const newsletterSchema = z.object({
  email: z.string().email("Please enter a valid email address.")
});

type NewsletterValues = z.infer<typeof newsletterSchema>;

export function NewsletterForm() {
  const [serverMessage, setServerMessage] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<NewsletterValues>({
    resolver: zodResolver(newsletterSchema)
  });

  const onSubmit = handleSubmit(async (values) => {
    setServerMessage(null);

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(values)
      });

      const result = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(result.message ?? "Unable to subscribe right now.");
      }

      setServerMessage({
        type: "success",
        message:
          result.message ??
          "You are subscribed. Thank you for staying connected to the mission."
      });
      reset();
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Unable to subscribe right now. Please try again.";

      setServerMessage({
        type: "error",
        message
      });
    }
  });

  return (
    <form className="space-y-4" onSubmit={onSubmit} noValidate>
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="flex-1">
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <Input
            id="newsletter-email"
            type="email"
            placeholder="Enter your email address"
            aria-invalid={Boolean(errors.email)}
            {...register("email")}
          />
        </div>
        <Button type="submit" variant="accent" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <LoaderCircle size={16} className="animate-spin" />
              Subscribing...
            </>
          ) : (
            <>
              <MailCheck size={16} />
              Subscribe
            </>
          )}
        </Button>
      </div>
      {errors.email ? (
        <p className="text-sm text-red-600">{errors.email.message}</p>
      ) : null}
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
    </form>
  );
}
