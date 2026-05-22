import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const p = await params;
  const { name, model, categoryId } = await req.json();
  const device = await prisma.device.update({
    where: { id: parseInt(p.id) },
    data: { name, model, categoryId },
    include: { category: true },
  });
  return NextResponse.json(device);
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const p = await params;
  await prisma.device.delete({ where: { id: parseInt(p.id) } });
  return NextResponse.json({ success: true });
}
