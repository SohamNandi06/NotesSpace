import { NextResponse } from "next/server";
import clientPromise from "../../../lib/mongodb";
import { getServerSession } from "next-auth";

// GET /api/notes
export async function GET() {
  const session = await getServerSession(); // removed authOptions
  if (!session?.user?.email) return NextResponse.json([], { status: 401 });

  const client = await clientPromise;
  const db = client.db();
  const col = db.collection("notes");

  const notes = await col
    .find({ userEmail: session.user.email })
    .sort({ updatedAt: -1 })
    .toArray();

  return NextResponse.json(
    notes.map((n) => ({
      id: n._id.toString(),
      title: n.title,
      content: n.content,
      createdAt: n.createdAt,
      updatedAt: n.updatedAt,
      userEmail: n.userEmail,
    }))
  );
}

// POST /api/notes
export async function POST(req: Request) {
  const session = await getServerSession(); // removed authOptions
  if (!session?.user?.email)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { title, content } = await req.json();

  const client = await clientPromise;
  const db = client.db();
  const col = db.collection("notes");

  const now = new Date();
  const newNote = await col.insertOne({
    title,
    content,
    createdAt: now,
    updatedAt: now,
    userEmail: session.user.email,
  });

  return NextResponse.json({
    id: newNote.insertedId.toString(),
    title,
    content,
    createdAt: now,
    updatedAt: now,
    userEmail: session.user.email,
  });
}
