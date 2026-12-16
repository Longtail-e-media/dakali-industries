"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import Recaptcha from "../ui/Recaptcha";

const PHONE_ALLOWED_CHARS = /[^0-9+-]/g;
const PHONE_MAX_LENGTH = 14;

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z
    .string()
    .min(7, "Phone number must be at least 7 characters")
    .max(
      PHONE_MAX_LENGTH,
      `Phone number cannot exceed ${PHONE_MAX_LENGTH} characters`,
    )
    .regex(/^[0-9+-]+$/, "Phone number can only contain digits, + and -"),
  address: z.string().min(3, "Address is required"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormData = z.infer<typeof contactSchema>;

const field =
  "rounded-none border-0 border-b px-0 focus-visible:border-b-2 focus-visible:border-blue focus-visible:outline-0";

function Err({ msg }: { msg?: string }) {
  return msg ? <p className="mt-1 text-sm text-red-500">{msg}</p> : null;
}

export default function ContactFrom() {
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const { onChange: onPhoneChange, ...phoneField } = register("phone");

  const onSubmit = async (formData: ContactFormData) => {
    if (!captchaToken) {
      setSubmitError("Please complete the reCAPTCHA");
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    const endpoint =
      process.env.NEXT_PUBLIC_SITE_URL + "/enquery_mail_contact.php";

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          "g-recaptcha-response": captchaToken,
        }),
      });

      if (!response.ok) {
        throw new Error("Server responded with an error");
      }

      setSubmitSuccess(true);
      reset();
      setCaptchaToken(null);
    } catch (err) {
      setSubmitError("Something went wrong. Please try again later.");
      console.error("Submission error:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white p-[clamp(1.5rem,4vw,3.5rem)] text-ink">
      <h2 className="text-[clamp(1.9rem,3vw,2.5rem)]">Get in Touch</h2>
      <p className="mb-8 mt-3 text-muted">
        Tell us what you need and how to reach you.
      </p>
      {submitSuccess ? (
        <div className="text-center" role="alert">
          <h4 className="mb-3 text-xl font-medium">Thank you!</h4>
          <p className="mb-6 text-muted bg-green-50 px-3 py-1.5">
           Thank you for contacting Dakali Industrial Marketing. We have received your inquiry/support request and our team will get back to you shortly.
          </p>
          <button
            onClick={() => setSubmitSuccess(false)}
            className="cursor-pointer border-b-2 border-ink py-2 font-head text-[.85rem] font-semibold uppercase hover:border-red"
          >
            Send another message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="grid gap-[1.1rem]">
          <label>
            <span className="sr-only">Full name</span>
            <input
              type="text"
              autoComplete="name"
              placeholder="Full name"
              {...register("name")}
              className={field}
            />
            <Err msg={errors.name?.message} />
          </label>
          <label>
            <span className="sr-only">Email</span>
            <input
              type="email"
              autoComplete="email"
              placeholder="Email"
              {...register("email")}
              className={field}
            />
            <Err msg={errors.email?.message} />
          </label>
          <label>
            <span className="sr-only">Phone</span>
            <input
              type="tel"
              inputMode="tel"
              maxLength={PHONE_MAX_LENGTH}
              placeholder="Phone"
              {...phoneField}
              onChange={(e) => {
                e.target.value = e.target.value.replace(PHONE_ALLOWED_CHARS, "");
                onPhoneChange(e);
              }}
              className={field}
            />
            <Err msg={errors.phone?.message} />
          </label>
          <label>
            <span className="sr-only">Address</span>
            <input
              type="text"
              placeholder="Address"
              {...register("address")}
              className={field}
            />
            <Err msg={errors.address?.message} />
          </label>
          <label>
            <span className="sr-only">Message</span>
            <textarea
              rows={4}
              placeholder="Message"
              {...register("message")}
              className={field}
            />
            <Err msg={errors.message?.message} />
          </label>

          <Recaptcha onChange={(token) => setCaptchaToken(token)} />
          {submitError && (
            <p className="text-sm font-semibold text-red-700">{submitError}</p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex cursor-pointer gap-4 justify-self-start border-b-2 border-ink py-2 font-head text-[.85rem] font-semibold uppercase text-ink hover:border-red disabled:cursor-wait disabled:opacity-60"
          >
            {isSubmitting ? "Sending..." : "Send a message"}{" "}
            <span aria-hidden="true">↘</span>
          </button>
        </form>
      )}
    </div>
  );
}
