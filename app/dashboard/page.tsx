// app/dashboard/page.tsx
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "../api/auth/[...nextauth]/route";
import NotesClient from "./NotesClient";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) redirect("/");

  return (
    <main className="min-h-screen p-6 bg-gradient-to-b from-indigo-100/20 via-purple-100/20 to-pink-100/20">
      <NotesClient />
    </main>
  );
}
