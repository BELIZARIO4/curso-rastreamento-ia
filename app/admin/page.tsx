import { supabase } from "@/lib/supabase/client";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const { data: contacts } = await supabase
    .from("contacts")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <main className="min-h-screen bg-zinc-950 p-8 text-white">
      <h1 className="text-3xl font-bold">Dashboard</h1>

      <p className="mt-2 text-zinc-400">Leads capturados no lançamento.</p>

      <div className="mt-8 rounded-lg border border-zinc-800">
        <table className="w-full text-left text-sm">
          <thead className="bg-zinc-900">
            <tr>
              <th className="p-3">Nome</th>
              <th className="p-3">Email</th>
              <th className="p-3">Telefone</th>
              <th className="p-3">Origem</th>
              <th className="p-3">Campanha</th>
            </tr>
          </thead>

          <tbody>
            {contacts?.map((contact) => (
              <tr key={contact.id} className="border-t border-zinc-800">
                <td className="p-3">{contact.nome}</td>
                <td className="p-3">{contact.email}</td>
                <td className="p-3">{contact.telefone}</td>
                <td className="p-3">{contact.utm_source || "-"}</td>
                <td className="p-3">{contact.utm_campaign || "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
