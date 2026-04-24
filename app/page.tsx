"use client";

import { useEffect } from "react";
import { saveUTMs } from "@/lib/tracking/utm";
import { landingContent } from "@/content/landing";
import { PageShell } from "@/components/layout/PageShell";
import { LeadForm } from "@/components/forms/LeadForm";
import { registerEvent } from "@/lib/tracking/register-event";

export default function Home() {
  useEffect(() => {
    saveUTMs();

    registerEvent("page_view", {
      page: "landing",
    });
  }, []);

  return (
    <PageShell>
      <section className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-3xl font-bold leading-tight md:text-5xl">
          {landingContent.headline}
        </h1>

        <p className="mt-4 text-lg text-zinc-700">
          {landingContent.subheadline}
        </p>

        <LeadForm />
      </section>

      <section className="mx-auto max-w-3xl px-4 py-10 text-left">
        <h2 className="text-2xl font-bold mb-4">O que você vai aprender</h2>

        <ul className="space-y-2">
          {landingContent.benefits.map((item, i) => (
            <li key={i} className="text-zinc-700">
              • {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-10 text-left">
        <h2 className="text-2xl font-bold mb-4">Dúvidas frequentes</h2>

        <div className="space-y-4">
          {landingContent.faq.map((item, i) => (
            <div key={i}>
              <p className="font-semibold">{item.question}</p>
              <p className="text-zinc-700">{item.answer}</p>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
