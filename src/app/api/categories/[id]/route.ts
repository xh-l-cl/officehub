import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const p = await params;
  const { name, icon, color } = await req.json();
  const category = await prisma.category.update({
    where: { id: parseInt(p.id) },
    data: { name, icon, color },
  });
  return NextResponse.json(category);
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const p = await params;
  await prisma.category.delete({ where: { id: parseInt(p.id) } });
  return NextResponse.json({ success: true });
}
