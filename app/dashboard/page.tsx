// app/dashboard/page.tsx
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import NotesClient from "./NotesClient";

export default async function DashboardPage() {
  const session = await getServerSession(); // removed authOptions
  if (!session?.user?.email) redirect("/"); // redirect to login if not authenticated

  return (
    <main className="min-h-screen p-6 bg-gradient-to-b from-indigo-100/20 via-purple-100/20 to-pink-100/20">
      <NotesClient />
    </main>
  );
}
