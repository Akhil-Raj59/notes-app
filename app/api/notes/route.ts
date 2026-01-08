import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Note from "@/models/Note";

// GET all notes
export async function GET() {
  await connectDB();
  const notes = await Note.find().sort({ createdAt: -1 });
  return NextResponse.json(notes);
}

// CREATE note
export async function POST(req: Request) {
  const { title, content } = await req.json();
  await connectDB();

  const note = await Note.create({ title, content });
  return NextResponse.json(note);
}

// UPDATE note
export async function PUT(req: Request) {
  const { id, title, content } = await req.json();
  await connectDB();

  const updatedNote = await Note.findByIdAndUpdate(
    id,
    { title, content },
    { new: true }
  );

  return NextResponse.json(updatedNote);
}

// DELETE note
export async function DELETE(req: Request) {
  const { id } = await req.json();
  await connectDB();

  await Note.findByIdAndDelete(id);
  return NextResponse.json({ success: true });
}
