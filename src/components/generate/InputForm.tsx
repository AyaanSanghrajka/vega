"use client";

import { useState, type FormEvent } from "react";
import type { StartupInput, Industry, Stage, FundraisingTarget } from "@/lib/types";

interface InputFormProps {
  onSubmit: (input: StartupInput) => void;
  isLoading: boolean;
  onChange?: (partial: Partial<StartupInput>) => void;
}

const INDUSTRIES: Industry[] = [
  "Fintech", "EdTech", "HealthTech", "SaaS",
  "Marketplace", "Consumer", "DeepTech", "Climate", "Defense", "Other",
];
const STAGES: Stage[] = [
  "Idea stage", "Pre-revenue",
  "Early traction ($0-10K MRR)", "Growing ($10K+ MRR)",
];
const TARGETS: FundraisingTarget[] = [
  "$250K Pre-Seed", "$500K Pre-Seed", "$1M Seed", "$2M Seed", "$5M+ Series A",
];

const LABEL_STYLE: React.CSSProperties = {
  display: "block",
  fontSize: 11,
  fontWeight: 500,
  textTransform: "uppercase" as const,
  letterSpacing: "0.08em",
  color: "#888888",
  marginBottom: 8,
};

const BASE_FIELD: React.CSSProperties = {
  width: "100%",
  background: "transparent",
  border: "none",
  borderBottom: "1px solid rgba(255,255,255,0.16)",
  borderRadius: 0,
  color: "#ffffff",
  fontSize: 16,
  padding: "12px 0",
  outline: "none",
  transition: "border-bottom-color 150ms ease",
  fontFamily: "inherit",
};

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label style={LABEL_STYLE}>{label}</label>
      {children}
    </div>
  );
}

function TextInput(props: React.InputHTMLAttributes<HTMLInputElement>) {
  const [focused, setFocused] = useState(false);
  return (
    <input
      {...props}
      style={{ ...BASE_FIELD, borderBottomColor: focused ? "#ffffff" : "rgba(255,255,255,0.16)" }}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    />
  );
}

function TextArea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const [focused, setFocused] = useState(false);
  return (
    <textarea
      {...props}
      style={{
        ...BASE_FIELD,
        resize: "none",
        lineHeight: 1.6,
        borderBottomColor: focused ? "#ffffff" : "rgba(255,255,255,0.16)",
      }}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    />
  );
}

function SelectInput(props: React.SelectHTMLAttributes<HTMLSelectElement> & { children: React.ReactNode }) {
  const [focused, setFocused] = useState(false);
  return (
    <select
      {...props}
      style={{
        ...BASE_FIELD,
        appearance: "none",
        WebkitAppearance: "none",
        cursor: "pointer",
        backgroundColor: "transparent",
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='10' height='6' viewBox='0 0 10 6' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1L5 5L9 1' stroke='%23666' stroke-width='1.5' stroke-linecap='round'/%3E%3C/svg%3E")`,
        backgroundRepeat: "no-repeat",
        backgroundPosition: "right 0 center",
        paddingRight: 20,
        borderBottomColor: focused ? "#ffffff" : "rgba(255,255,255,0.16)",
      }}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    />
  );
}

export function InputForm({ onSubmit, isLoading, onChange }: InputFormProps) {
  const [form, setForm] = useState<Partial<StartupInput>>({
    industry: "SaaS",
    stage: "Idea stage",
    fundraisingTarget: "$1M Seed",
  });

  function update(patch: Partial<StartupInput>) {
    const next = { ...form, ...patch };
    setForm(next);
    onChange?.(next);
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!form.description || !form.industry || !form.stage || !form.fundraisingTarget || !form.founderName) return;
    onSubmit(form as StartupInput);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-8">
      <Field label="What does your startup do?">
        <TextArea
          required
          rows={4}
          placeholder="Describe your startup in 2–3 sentences. The more detail, the better your deck."
          value={form.description ?? ""}
          onChange={(e) => update({ description: e.target.value })}
        />
      </Field>

      <div className="grid grid-cols-2 gap-6">
        <Field label="Industry">
          <SelectInput
            required
            value={form.industry ?? "SaaS"}
            onChange={(e) => update({ industry: e.target.value as Industry })}
          >
            {INDUSTRIES.map((i) => <option key={i} value={i} style={{ background: "#111" }}>{i}</option>)}
          </SelectInput>
        </Field>
        <Field label="Stage">
          <SelectInput
            required
            value={form.stage ?? "Idea stage"}
            onChange={(e) => update({ stage: e.target.value as Stage })}
          >
            {STAGES.map((s) => <option key={s} value={s} style={{ background: "#111" }}>{s}</option>)}
          </SelectInput>
        </Field>
      </div>

      <Field label="Fundraising target">
        <SelectInput
          required
          value={form.fundraisingTarget ?? "$1M Seed"}
          onChange={(e) => update({ fundraisingTarget: e.target.value as FundraisingTarget })}
        >
          {TARGETS.map((t) => <option key={t} value={t} style={{ background: "#111" }}>{t}</option>)}
        </SelectInput>
      </Field>

      <div className="grid grid-cols-2 gap-6">
        <Field label="Competitors (optional)">
          <TextInput
            type="text"
            placeholder="e.g. Gamma, Slidebean"
            value={form.competitors ?? ""}
            onChange={(e) => update({ competitors: e.target.value })}
          />
        </Field>
        <Field label="Your name">
          <TextInput
            type="text"
            required
            placeholder="e.g. Alex Chen"
            value={form.founderName ?? ""}
            onChange={(e) => update({ founderName: e.target.value })}
          />
        </Field>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        onMouseDown={(e) => { (e.currentTarget as HTMLButtonElement).style.transform = "scale(0.98)"; }}
        onMouseUp={(e) => { (e.currentTarget as HTMLButtonElement).style.transform = "scale(1)"; }}
        onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.transform = "scale(1)"; }}
        style={{
          width: "100%",
          height: 56,
          background: "#ffffff",
          color: "#000000",
          border: "none",
          borderRadius: 0,
          fontSize: 16,
          fontWeight: 500,
          cursor: isLoading ? "not-allowed" : "pointer",
          opacity: isLoading ? 0.5 : 1,
          transition: "transform 100ms ease, opacity 150ms ease",
          fontFamily: "inherit",
        }}
      >
        Generate Deck →
      </button>
    </form>
  );
}
