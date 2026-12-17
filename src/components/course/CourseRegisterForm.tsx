"use client";

import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { CheckCircle, Info, Loader2, Send } from "lucide-react";
import { useLanguage } from "@/components/LanguageContext";
import { formatPhone } from "@/lib/formatPhone";

const PLANS = {
  upfront: {
    id: "upfront",
    dueNow: "$280",
    total: "$280",
    en: "Pay in full up front — $280",
    es: "Pagar por adelantado — $280",
  },
  full: {
    id: "full",
    dueNow: "$300",
    total: "$300",
    en: "Full course — $300",
    es: "Curso completo — $300",
  },
  perClass: {
    id: "perClass",
    dueNow: "$75",
    total: "$300",
    en: "Class by class — $75 per class ($300 total). First class paid in advance as a deposit.",
    es: "Por clase — $75 por clase ($300 en total). La primera clase se paga por adelantado como depósito.",
  },
} as const;

type PlanId = keyof typeof PLANS;

type FormData = {
  name: string;
  phone: string;
  email: string;
  classLanguage: "English" | "Spanish";
  paymentPlan: PlanId;
  notes: string;
};

const inputClass =
  "w-full bg-white border border-gray-200 text-[#1C1C1E] px-4 py-3.5 text-sm placeholder-[#6E6E73]/60 focus:outline-none focus:border-[#001435] focus:ring-2 focus:ring-[#001435]/10 transition-colors";
const labelClass = "block text-sm font-semibold text-[#1C1C1E] mb-2";
const errorClass = "mt-1 text-xs text-[#E8192C] font-medium";

const copy = {
  en: {
    heading: "Register for the course",
    sub: "Only 5 spots. Choose how you want to pay, then send this form. We do not charge a card on this page — Eric will contact you to confirm your spot and collect the payment you selected.",
    name: "Name",
    phone: "Phone",
    email: "Email",
    language: "Preferred class language",
    english: "English",
    spanish: "Spanish",
    plan: "How do you want to pay?",
    notes: "Anything we should know?",
    notesPh: "Experience level, questions, or scheduling notes.",
    submit: "Register",
    sending: "Sending…",
    errName: "Name is required",
    errPhone: "A 10-digit phone number is required",
    errEmail: "A valid email is required",
    errLang: "Choose a class language",
    errPlan: "Choose a payment plan",
    disclaimerBold: "This saves your registration request.",
    disclaimer: "It does not charge you. Eric will follow up by phone, text, or email to confirm one of the 5 spots and arrange payment. You can also call or text (608) 419-7840.",
    successTitle: "You’re registered — we’ll confirm your spot",
    successLead: "We received your registration. Nothing has been charged. Eric will contact you to confirm your spot and collect payment.",
    yourPlan: "Payment plan you selected",
    dueNow: "Due to hold your spot",
    packetTitle: "Complete course information",
    call: "Questions? Call or text (608) 419-7840.",
  },
  es: {
    heading: "Regístrate en el curso",
    sub: "Solo 5 espacios. Elige cómo quieres pagar y envía este formulario. No cobramos tarjeta en esta página — Eric te contactará para confirmar tu espacio y cobrar el pago que elegiste.",
    name: "Nombre",
    phone: "Teléfono",
    email: "Correo",
    language: "Idioma preferido de la clase",
    english: "Inglés",
    spanish: "Español",
    plan: "¿Cómo quieres pagar?",
    notes: "¿Algo que debamos saber?",
    notesPh: "Tu experiencia, preguntas o notas de horario.",
    submit: "Registrarme",
    sending: "Enviando…",
    errName: "El nombre es requerido",
    errPhone: "Se requiere un teléfono de 10 dígitos",
    errEmail: "Se requiere un correo válido",
    errLang: "Elige el idioma de la clase",
    errPlan: "Elige un plan de pago",
    disclaimerBold: "Esto guarda tu solicitud de registro.",
    disclaimer: "No te cobra. Eric te contactará por teléfono, texto o correo para confirmar uno de los 5 espacios y coordinar el pago. También puedes llamar o escribir al (608) 419-7840.",
    successTitle: "Quedaste registrado — confirmaremos tu espacio",
    successLead: "Recibimos tu registro. No se hizo ningún cobro. Eric te contactará para confirmar tu espacio y cobrar el pago.",
    yourPlan: "Plan de pago que elegiste",
    dueNow: "Para apartar tu espacio",
    packetTitle: "Información completa del curso",
    call: "¿Preguntas? Llama o escribe al (608) 419-7840.",
  },
} as const;

const packet = [
  "4 evening classes at 6:00 p.m., about 3 hours each, once a week. Only 5 students.",
  "Class 1 — Introduction and the base: sofrito, sazón, and adobo. You make your own sofrito and take it home.",
  "Class 2 — Rice: stewed rice (with chicken, beans, or gandules) and a good white rice.",
  "Class 3 — Stews: stewed beans, a rice, and stewed chicken or stewed beef, as the group prefers.",
  "Class 4 — Graduation: the group cooks together; each student shows what they learned, then you eat what you made.",
  "You will leave knowing a well-seasoned rice, a good stewed chicken or stewed beef, white rice, how to stew beans, and Puerto Rican sofrito.",
  "Where: a licensed commercial kitchen in Madison. The address is confirmed when you register.",
  "No experience required. Classes are in Spanish or English, at the student’s preference.",
  "The price includes the 4 classes, Eric’s help between classes if you practice at home, room for an optional extra class if the group needs it, and your sofrito from class 1.",
  "Full course $300. Pay in full up front $280. Or $75 per class ($300 total), with the first class paid in advance as a deposit to hold your spot.",
  "As soon as the first five students are confirmed, we announce the start date.",
  "Instructor: Eric Romero, chef and founder of Rican Rice Catering. Cooking since age 11. “You make the party, we make the food.”",
];

export default function CourseRegisterForm() {
  const { language } = useLanguage();
  const c = language === "es" ? copy.es : copy.en;
  const [submitted, setSubmitted] = useState<FormData | null>(null);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<FormData>({
    defaultValues: { notes: "" },
  });

  const onSubmit = async (data: FormData) => {
    const plan = PLANS[data.paymentPlan];
    setLoading(true);
    try {
      const res = await fetch("https://formspree.io/f/xnjrowyg", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: "New Cooking Course Registration",
          _replyto: data.email,
          registrationType: "cooking-course",
          name: data.name,
          phone: data.phone,
          email: data.email,
          classLanguage: data.classLanguage,
          paymentPlan: plan.en,
          amountDueToHoldSpot: plan.dueNow,
          courseTotal: plan.total,
          notes: data.notes,
          spots: "Limited to 5 students. Confirm before announcing a start date.",
          studentInformation: packet.join("\n"),
        }),
      });
      const json = await res.json();
      if (!res.ok || json.errors) throw new Error("Request failed");
      setSubmitted(data);
    } catch {
      alert(
        language === "es"
          ? "Algo salió mal. Llama o escribe al (608) 419-7840."
          : "Something went wrong. Please call or text us at (608) 419-7840.",
      );
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    const plan = PLANS[submitted.paymentPlan];
    const planLabel = language === "es" ? plan.es : plan.en;
    return (
      <div className="py-6">
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-green-100 flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
          <h3 className="text-3xl font-bold text-[#001435] mb-3" style={{ fontFamily: "var(--font-display)" }}>
            {c.successTitle}
          </h3>
          <p className="text-[#6E6E73] text-base leading-relaxed">{c.successLead}</p>
        </div>
        <div className="border border-[#C8952C]/40 bg-[#C8952C]/10 p-5 mb-6 text-sm text-[#1C1C1E] space-y-1">
          <p>
            <span className="font-bold">{c.yourPlan}:</span> {planLabel}
          </p>
          <p>
            <span className="font-bold">{c.dueNow}:</span> {plan.dueNow}
          </p>
        </div>
        <h4 className="text-xs font-bold uppercase tracking-widest text-[#001840] mb-3">{c.packetTitle}</h4>
        <ul className="space-y-2 text-sm text-[#3A3A3C] leading-relaxed mb-6">
          {packet.map((line) => (
            <li key={line} className="border-l-4 border-[#C8952C] pl-3">
              {line}
            </li>
          ))}
        </ul>
        <p className="text-sm font-semibold text-[#001435]">
          <a href="tel:+16084197840" className="hover:text-[#E8192C]">
            {c.call}
          </a>
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
      <div>
        <h2 className="text-3xl font-bold text-[#001435] mb-2" style={{ fontFamily: "var(--font-display)" }}>
          {c.heading}
        </h2>
        <p className="text-[#6E6E73] text-sm leading-relaxed">{c.sub}</p>
      </div>

      <div className="flex gap-3 bg-[#001435]/5 border border-[#001435]/15 px-4 py-4">
        <Info className="w-5 h-5 text-[#001435] shrink-0 mt-0.5" />
        <p className="text-sm text-[#1C1C1E] leading-relaxed">
          <span className="font-bold">{c.disclaimerBold}</span> {c.disclaimer}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className={labelClass}>{c.name} *</label>
          <input {...register("name", { required: c.errName })} className={inputClass} />
          {errors.name && <p className={errorClass}>{errors.name.message}</p>}
        </div>
        <div>
          <label className={labelClass}>{c.phone} *</label>
          <Controller
            name="phone"
            control={control}
            defaultValue=""
            rules={{
              required: c.errPhone,
              validate: (v) => v.replace(/\D/g, "").length >= 10 || c.errPhone,
            }}
            render={({ field }) => (
              <input
                type="tel"
                inputMode="numeric"
                placeholder="(608) 555-0123"
                value={field.value}
                onChange={(e) => field.onChange(formatPhone(e.target.value))}
                className={inputClass}
              />
            )}
          />
          {errors.phone && <p className={errorClass}>{errors.phone.message}</p>}
        </div>
      </div>

      <div>
        <label className={labelClass}>{c.email} *</label>
        <input
          type="email"
          {...register("email", {
            required: c.errEmail,
            pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: c.errEmail },
          })}
          className={inputClass}
        />
        {errors.email && <p className={errorClass}>{errors.email.message}</p>}
      </div>

      <div>
        <p className={labelClass}>{c.language} *</p>
        <div className="grid grid-cols-2 gap-3">
          {(
            [
              { value: "English", label: c.english },
              { value: "Spanish", label: c.spanish },
            ] as const
          ).map((opt) => (
            <label key={opt.value} className="cursor-pointer">
              <input
                type="radio"
                value={opt.value}
                {...register("classLanguage", { required: c.errLang })}
                className="sr-only peer"
              />
              <div className="text-center py-3 px-2 border-2 border-gray-200 peer-checked:border-[#001435] peer-checked:bg-[#001435]/5 peer-checked:text-[#001435] text-sm font-bold text-[#6E6E73] transition-colors">
                {opt.label}
              </div>
            </label>
          ))}
        </div>
        {errors.classLanguage && <p className={errorClass}>{errors.classLanguage.message}</p>}
      </div>

      <div>
        <p className={labelClass}>{c.plan} *</p>
        <div className="space-y-3">
          {(Object.keys(PLANS) as PlanId[]).map((id) => (
            <label key={id} className="cursor-pointer block">
              <input
                type="radio"
                value={id}
                {...register("paymentPlan", { required: c.errPlan })}
                className="sr-only peer"
              />
              <div className="px-4 py-3 border-2 border-gray-200 peer-checked:border-[#3B160D] peer-checked:bg-[#3B160D]/5 text-sm font-semibold text-[#1C1C1E] transition-colors">
                {language === "es" ? PLANS[id].es : PLANS[id].en}
              </div>
            </label>
          ))}
        </div>
        {errors.paymentPlan && <p className={errorClass}>{errors.paymentPlan.message}</p>}
      </div>

      <div>
        <label className={labelClass}>{c.notes}</label>
        <textarea {...register("notes")} rows={3} placeholder={c.notesPh} className={`${inputClass} resize-none`} />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-[#E8192C] hover:bg-[#c8000f] disabled:opacity-70 text-white font-bold text-base py-4 transition-colors flex items-center justify-center gap-3"
      >
        {loading ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" /> {c.sending}
          </>
        ) : (
          <>
            <Send className="w-5 h-5" /> {c.submit}
          </>
        )}
      </button>
    </form>
  );
}
