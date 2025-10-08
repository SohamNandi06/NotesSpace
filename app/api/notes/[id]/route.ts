import { NextResponse } from "next/server";
import clientPromise from "../../../../lib/mongodb";
import { ObjectId } from "mongodb";
import { getServerSession } from "next-auth";

// PUT /api/notes/[id]
export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> } // params must be a Promise
) {
  const session = await getServerSession();
  const { id } = await params;

  if (!session?.user?.email) 
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { title, content } = await req.json();

  const client = await clientPromise;
  const db = client.db();
  const col = db.collection("notes");

  const updated = await col.findOneAndUpdate(
    { _id: new ObjectId(id), userEmail: session.user.email },
    { $set: { title, content, updatedAt: new Date() } },
    { returnDocument: "after" }
  );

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

// DELETE /api/notes/[id]
export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> } // params must be a Promise
) {
  const session = await getServerSession();
  const { id } = await params;

  if (!session?.user?.email) 
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const client = await clientPromise;
  const db = client.db();
  const col = db.collection("notes");

  const deleted = await col.deleteOne({ _id: new ObjectId(id), userEmail: session.user.email });

  if (deleted.deletedCount === 0) {
    return NextResponse.json({ error: "Note not found" }, { status: 404 });
  }

  return NextResponse.json({ message: "Deleted", id });
}
