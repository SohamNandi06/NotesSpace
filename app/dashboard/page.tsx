// app/dashboard/page.tsx
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "../api/auth/[...nextauth]/route";
import clientPromise from "../../lib/mongodb";
import NotesClient from "./NotesClient";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) redirect("/");

  const client = await clientPromise;
  const db = client.db();
  const col = db.collection("notes");

  const docs = await col
    .find({ userEmail: session.user.email })
    .sort({ updatedAt: -1 })
    .toArray();

  const initialNotes = docs.map((d) => ({
    id: d._id.toString(),
    title: d.title,
    content: d.content,
    createdAt: d.createdAt,
    updatedAt: d.updatedAt,
  }));

  return (
    <main className="min-h-screen p-6 bg-gradient-to-b from-indigo-100/20 via-purple-100/20 to-pink-100/20">
      <NotesClient initialNotes={initialNotes} userName={session.user?.name ?? ""} />
    </main>
  );
}
