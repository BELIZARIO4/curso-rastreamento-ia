"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase/client";
import { getUTMs } from "@/lib/tracking/utm";

export function LeadForm() {
  const [form, setForm] = useState({
    nome: "",
    email: "",
    telefone: "",
  });

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const utms = getUTMs();

    const { error } = await supabase.from("contacts").insert([
      {
        nome: form.nome,
        email: form.email,
        telefone: form.telefone,
        ...utms,
      },
    ]);

    if (error) {
      console.error(error);
      alert("Erro ao salvar");
      return;
    }

    const { data: contact } = await supabase
      .from("contacts")
      .select("id")
      .eq("email", form.email)
      .single();

    if (contact) {
      await supabase.from("events").insert([
        {
          contact_id: contact.id,
          type: "lead",
          source: "site",
        },
      ]);
    }

    setForm({
      nome: "",
      email: "",
      telefone: "",
    });

    window.location.href = "/obrigado";
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4">
      <input
        name="nome"
        placeholder="Seu nome"
        value={form.nome}
        onChange={handleChange}
        className="rounded border px-4 py-2"
        required
      />

      <input
        name="email"
        type="email"
        placeholder="Seu e-mail"
        value={form.email}
        onChange={handleChange}
        className="rounded border px-4 py-2"
        required
      />

      <input
        name="telefone"
        placeholder="Seu WhatsApp"
        value={form.telefone}
        onChange={handleChange}
        className="rounded border px-4 py-2"
        required
      />

      <button className="rounded bg-[#4A3B7A] px-6 py-3 font-semibold text-white hover:opacity-90 transition-opacity">
        Quero começar agora
      </button>
    </form>
  );
}
