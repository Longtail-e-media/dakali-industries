"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import ReCAPTCHA from "react-google-recaptcha";
import { contact } from "@/config/site";

const FIELDS = [
  "Paper",
  "Personal Care",
  "Construction",
  "Breweries",
  "Textile",
  "Leather",
  "Homecare",
  "Coating & Carpets",
  "Plastic",
  "Other",
];

const req = (m: string) => z.string().trim().min(1, m);

const schema = z
  .object({
    name: req("Please enter your full name."),
    phone: req("Please enter your phone number.")
      .min(7, "Phone number must be at least 7 characters")
      .max(14, "Phone number cannot exceed 14 characters")
      .regex(/^[0-9+-]+$/, "Phone number can only contain digits, + and -"),
    email: req("Please enter your email address.").regex(
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      "Please enter a valid email address.",
    ),
    company: req("Please enter your company name."),
    location: req("Please enter your location or city."),
    field: req("Please select your business field."),
    other_field: z.string().trim().optional(),
    message: req("Please enter your requirement."),
    website: z.string().optional(), // honeypot
  })
  .refine((d) => d.field !== "Other" || !!d.other_field, {
    path: ["other_field"],
    message: "Please specify your industry or manufacturing sector.",
  });
type FormData = z.infer<typeof schema>;

export default function Page() {
  const [captchaKey, setCaptchaKey] = useState(0); // remounting resets the widget
  const [token, setToken] = useState<string | null>(null);
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);
  const [fade, setFade] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const { onChange: onPhoneChange, ...phoneField } = register("phone");

  const onSubmit = async (data: FormData) => {
    if (data.website) {
      // honeypot filled: pretend success
      setStatus({ ok: true, text: "Thank you for contacting Dakali Industrial Marketing Pvt. Ltd. We have received your inquiry successfully. Our team will review your requirements and get in touch with you shortly." });
      return;
    }
    if (!token) {
      setStatus({ ok: false, text: 'Please tick the "I\'m not a robot" box.' });
      return;
    }
    setStatus({ ok: true, text: "Sending your inquiry…" });
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_SITE_URL}/enquery_mail_form.php`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...data,
             "g-recaptcha-response": token
            }),
        },
      );
      const body = await res.json().catch(() => null);
      if (!res.ok || body?.status !== "success") throw new Error();
      reset();
      setStatus({ ok: true, text: "Thank you for contacting Dakali Industrial Marketing Pvt. Ltd. We have received your inquiry successfully. Our team will review your requirements and get in touch with you shortly." });
      setFade(false);
      setTimeout(() => setFade(true), 4000); // start fading
      setTimeout(() => setStatus(null), 5000); // then remove
    } catch {
      setStatus({
        ok: false,
        text: `Your inquiry was not sent. Please try again, email ${contact.email} or call ${contact.phone}.`,
      });
    }
    // setCaptchaKey((k) => k + 1);
    setToken(null);
  };

  const err = (m?: string) =>
    m && <span className="mt-1 block text-sm text-[#b91c1c]">{m}</span>;

  return (
    <section className="py-[clamp(2rem,5vw,4rem)]">
      <div className="mx-auto max-w-7xl px-5">
    <div className="mx-auto max-w-[820px] rounded-[20px] border border-line bg-white p-[clamp(1.25rem,3vw,2rem)] shadow-[0_30px_60px_-30px_#075f9659]">
      <h1 className="text-[clamp(1.6rem,3vw,2.25rem)]">
        Let&apos;s Support Your Next Production Requirement.
      </h1>
      <p className="mb-7 mt-2 text-muted ">
        Looking for the right industrial raw materials for your business? Get in
        touch with our team to discuss your requirements, explore suitable
        products and find reliable supply solutions.
      </p>
      <form className="inquiry grid gap-6" onSubmit={handleSubmit(onSubmit)} noValidate>
        <fieldset>
          <legend>Personal details</legend>
          <label>
            Full name *
            <input autoComplete="name" maxLength={100} {...register("name")} />
            {err(errors.name?.message)}
          </label>
          <label>
            Phone number *
            <input
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              maxLength={14}
              {...phoneField}
              onChange={(e) => {
                e.target.value = e.target.value.replace(/[^0-9+-]/g, "");
                onPhoneChange(e);
              }}
            />
            {err(errors.phone?.message)}
          </label>
          <label className="col-span-full">
            Email address *
            <input type="email" autoComplete="email" maxLength={150} {...register("email")} />
            {err(errors.email?.message)}
          </label>
        </fieldset>
        <fieldset>
          <legend>Company details</legend>
          <label>
            Company name *
            <input autoComplete="organization" maxLength={150} {...register("company")} />
            {err(errors.company?.message)}
          </label>
          <label>
            Location / city *
            <input autoComplete="address-level2" maxLength={100} {...register("location")} />
            {err(errors.location?.message)}
          </label>
          <label className="col-span-full">
            Business field *
            <select {...register("field")}>
              <option value="">Select your sector</option>
              {FIELDS.map((f) => (
                <option key={f}>{f}</option>
              ))}
            </select>
            {err(errors.field?.message)}
          </label>
          {watch("field") === "Other" && (
            <label className="col-span-full">
              Specify your industry / manufacturing sector *
              <input maxLength={100} {...register("other_field")} />
              {err(errors.other_field?.message)}
            </label>
          )}
          <label className="col-span-full">
            Requirement *
            <textarea
              rows={5}
              maxLength={5000}
              placeholder="Raw materials needed, estimated volume, technical specifications"
              {...register("message")}
            />
            {err(errors.message?.message)}
          </label>
        </fieldset>
        <label className="absolute -left-[999rem]" aria-hidden="true">
          Leave this empty
          <input tabIndex={-1} autoComplete="off" {...register("website")} />
        </label>
        { <ReCAPTCHA
          key={captchaKey}
          sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY ?? ""}
          onChange={setToken}
        />}
        {status && (
          <p
            className={`font-semibold transition-opacity bg-green-50 px-3 py-1.5  duration-1000 ${status.ok ? "" : "text-[#b91c1c]"} ${fade ? "opacity-0" : ""}`}
            role="status"
          >
            {status.text}
          </p>
        )}
        <button className="btn [justify-self:start]" type="submit" disabled={isSubmitting}>
          Send inquiry
        </button>
      </form>
    </div>
      </div>
    </section>
  );
}
