import { NextResponse } from "next/server";
import clientPromise from "../../../../lib/mongodb";
import { ObjectId } from "mongodb";
import { getServerSession } from "next-auth";
import { authOptions } from "../../auth/[...nextauth]/route";

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const { title, content } = await req.json();

  console.log("PUT request for note ID:", id);
  console.log("User email:", session.user.email);

  const client = await clientPromise;
  const db = client.db();
  const col = db.collection("notes");

  const existingNote = await col.findOne({ _id: new ObjectId(id) });
  console.log("Existing note found:", !!existingNote);
  if (existingNote) {
    console.log("Note belongs to user:", existingNote.userEmail === session.user.email);
  }

  const updated = await col.findOneAndUpdate(
    { _id: new ObjectId(id), userEmail: session.user.email },
    { $set: { title, content, updatedAt: new Date() } },
    { returnDocument: "after" }
  );

  console.log("Update result:", updated);

  if (!updated) {
    return NextResponse.json({ error: "Note not found" }, { status: 404 });
  }

  return NextResponse.json({
    id: updated._id.toString(),
    title: updated.title,
    content: updated.content,
    createdAt: updated.createdAt,
    updatedAt: updated.updatedAt,
    userEmail: updated.userEmail,
  });
}

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const client = await clientPromise;
  const db = client.db();
  const col = db.collection("notes");

  const deleted = await col.deleteOne({ _id: new ObjectId(id), userEmail: session.user.email });

  if (deleted.deletedCount === 0) {
    return NextResponse.json({ error: "Note not found" }, { status: 404 });
  }

  return NextResponse.json({ message: "Deleted", id });
}
