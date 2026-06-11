"use client";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Input } from "@/components/forms/Input";
import { Select } from "@/components/forms/Select";
import { Textarea } from "@/components/forms/Textarea";
import { Checkbox } from "@/components/forms/Checkbox";
import { Button } from "@/components/core/Button";

const topics = [
  "Booking enquiry",
  "Invisewise",
  "Rental enquiry",
  "Resale enquiry",
  "Property management",
  "General question",
  "Other",
];

export function ContactForm() {
  const searchParams = useSearchParams();
  const defaultTopic = searchParams.get("topic") ?? "";
  const propertyRef = searchParams.get("property") ?? "";
  const programRef = searchParams.get("program") ?? "";

  const [sent, setSent] = useState(false);
  const [agree, setAgree] = useState(false);
  const [topic, setTopic] = useState(
    topics.includes(defaultTopic) ? defaultTopic : ""
  );

  const defaultMessage = [
    propertyRef && `Property reference: ${propertyRef}`,
    programRef && `Invisewise program: ${programRef}`,
  ].filter(Boolean).join("\n");

  if (sent) return (
    <div style={{ padding: "40px 0", textAlign: "center" }}>
      <p style={{ fontFamily: "var(--font-serif)", fontSize: 22, color: "var(--text-strong)", marginBottom: 8 }}>Message sent</p>
      <p style={{ fontSize: 15, color: "var(--text-muted)" }}>We'll get back to you within the hour.</p>
    </div>
  );

  return (
    <form style={{ display: "flex", flexDirection: "column", gap: 20 }} onSubmit={e => { e.preventDefault(); setSent(true); }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <Input label="First name" required placeholder="Anan" />
        <Input label="Last name" required placeholder="Phromma" />
      </div>
      <Input label="Email address" type="email" required placeholder="hello@example.com" />
      <Input label="Phone number" type="tel" placeholder="+66 81 000 0000" />
      <Select
        label="How can we help?"
        options={topics}
        placeholder="Choose a topic"
        value={topic}
        onChange={(e) => setTopic(e.target.value)}
      />
      <Textarea
        label="Message"
        required
        rows={5}
        placeholder="Tell us a little about your property and what you need…"
        defaultValue={defaultMessage}
      />
      <Checkbox label="I agree to The Esquire using this information to respond to my enquiry." checked={agree} onChange={setAgree} />
      <Button type="submit" size="lg" disabled={!agree}>Send message</Button>
    </form>
  );
}
