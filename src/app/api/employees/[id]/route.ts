import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const p = await params;
  const { name, age, email } = await req.json();
  const employee = await prisma.employee.update({
    where: { id: parseInt(p.id) },
    data: { name, age, email },
  });
  return NextResponse.json(employee);
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const p = await params;
  await prisma.employee.delete({ where: { id: parseInt(p.id) } });
  return NextResponse.json({ success: true });
}
