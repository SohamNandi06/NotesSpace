import { NextResponse } from "next/server";
import clientPromise from "../../../../lib/mongodb";
import { ObjectId } from "mongodb";
import { getServerSession } from "next-auth";
import { authOptions } from "../../auth/[...nextauth]/route";

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { title, content } = await req.json();

  const client = await clientPromise;
  const db = client.db();
  const col = db.collection("notes");

  const updated = await col.findOneAndUpdate(
    { _id: new ObjectId(params.id), userEmail: session.user.email },
    { $set: { title, content, updatedAt: new Date() } },
    { returnDocument: "after" }
  );

  if (!updated.value) {
    return NextResponse.json({ error: "Note not found" }, { status: 404 });
  }

  return NextResponse.json({
    id: updated.value._id.toString(),
    title: updated.value.title,
    content: updated.value.content,
    createdAt: updated.value.createdAt,
    updatedAt: updated.value.updatedAt,
    userEmail: updated.value.userEmail,
  });
}

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const client = await clientPromise;
  const db = client.db();
  const col = db.collection("notes");

  const deleted = await col.deleteOne({ _id: new ObjectId(params.id), userEmail: session.user.email });

  if (deleted.deletedCount === 0) {
    return NextResponse.json({ error: "Note not found" }, { status: 404 });
  }

  return NextResponse.json({ message: "Deleted", id: params.id });
}
