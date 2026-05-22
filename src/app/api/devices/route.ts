import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const categoryId = searchParams.get("categoryId");

  const devices = await prisma.device.findMany({
    where: categoryId ? { categoryId: parseInt(categoryId) } : undefined,
    include: { category: true },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(devices);
}

export async function POST(req: NextRequest) {
  const { name, model, categoryId } = await req.json();
  const device = await prisma.device.create({
    data: {
      name,
      model: model || "",
      categoryId,
    },
    include: { category: true },
  });
  return NextResponse.json(device, { status: 201 });
}
