"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import ReCAPTCHA from "react-google-recaptcha";
import { contact } from "@/config/site";

const schema = z.object({
  name: z.string().trim().min(1, "Please enter your full name."),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .min(1, "Please enter your phone number.")
    .regex(/^[\d+-]{7,14}$/, "Please enter a valid phone number."),
  subject: z.string().trim().min(1, "Please enter a subject."),
  message: z.string().trim().min(1, "Please enter your message."),
  website: z.string().optional(), // honeypot
});
type FormData = z.infer<typeof schema>;

const field =
  "w-full rounded-none border-0 border-b border-edge bg-transparent px-0 py-2 focus-visible:border-b-2 focus-visible:border-blue focus-visible:outline-0";

export default function FooterForm() {
  const [captchaKey, setCaptchaKey] = useState(0); // remounting resets the widget
  const [token, setToken] = useState<string | null>(null);
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    if (data.website) {
      setStatus({ ok: true, text: "Thank you. Your inquiry has been sent." });
      return;
    }
    if (!token) {
      setStatus({ ok: false, text: 'Please tick the "I\'m not a robot" box.' });
      return;
    }
    setStatus({ ok: true, text: "Sending your inquiry…" });
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_SITE_URL}/enquery_mail_contact.php`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: data.name,
            email: data.email,
            phone: data.phone,
            subject: data.subject,
            message: data.message,
            "g-recaptcha-response": token,
          }),
        },
      );
      if (!res.ok) throw new Error();
      reset();
      setStatus({ ok: true, text: "Thank you for contacting Dakali Industrial Marketing. We have received your inquiry/support request and our team will get back to you shortly." });
      setTimeout(() => setStatus(null), 5000);
    } catch {
      setStatus({
        ok: false,
        text: `Your inquiry was not sent. Please try again, email ${contact.email} or call ${contact.phone}.`,
      });
    }
    setCaptchaKey((k) => k + 1); // a token is single-use
    setToken(null);
  };

  const err = (m?: string) =>
    m && <span className="mt-1 block text-sm text-[#b91c1c]">{m}</span>;

  return (
    <form className="mt-8 grid gap-[1.1rem]" onSubmit={handleSubmit(onSubmit)} noValidate>
      <label>
        <span className="sr-only">Full name</span>
        <input className={field} autoComplete="name" maxLength={100} placeholder="Full name" {...register("name")} />
        {err(errors.name?.message)}
      </label>
      <label>
        <span className="sr-only">Email</span>
        <input className={field} type="email" autoComplete="email" maxLength={150} placeholder="Email" {...register("email")} />
        {err(errors.email?.message)}
      </label>
      <label>
        <span className="sr-only">Phone number</span>
        <input className={field} type="tel" autoComplete="tel" inputMode="tel" maxLength={14} placeholder="Phone number"
          {...register("phone", {
            onChange: (e) => (e.target.value = e.target.value.replace(/[^\d+-]/g, "")),
          })}
        />
        {err(errors.phone?.message)}
      </label>
      <label>
        <span className="sr-only">Subject</span>
        <input className={field} maxLength={150} placeholder="Subject" {...register("subject")} />
        {err(errors.subject?.message)}
      </label>
      <label>
        <span className="sr-only">Message</span>
        <textarea className={field} rows={4} maxLength={5000} placeholder="Message" {...register("message")} />
        {err(errors.message?.message)}
      </label>
      <label className="absolute -left-[999rem]" aria-hidden="true">
        Leave this empty
        <input tabIndex={-1} autoComplete="off" {...register("website")} />
      </label>
      { <ReCAPTCHA
        key={captchaKey}
        sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY ?? ""}
        onChange={setToken}
        size={typeof window !== "undefined" && window.innerWidth < 400 ? "compact" : "normal"}
      /> }
      {status && (
        <p className={`font-semibold bg-green-50 px-3 py-1.5  ${status.ok ? "" : "text-[#b91c1c]"}`} role="status">
          {status.text}
        </p>
      )}
      <button
        className="inline-flex cursor-pointer gap-4 [justify-self:start] border-b-2 border-ink py-2 font-head text-[.85rem]/[normal] font-semibold uppercase text-ink hover:border-red disabled:cursor-wait disabled:opacity-60"
        type="submit"
        disabled={isSubmitting}
      >
        Send a message <span aria-hidden="true">↘</span>
      </button>
    </form>
  );
}
