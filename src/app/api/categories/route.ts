import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function GET() {
  const categories = await prisma.category.findMany({
    include: { _count: { select: { devices: true } } },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(categories);
}

export async function POST(req: NextRequest) {
  const { name, icon, color } = await req.json();
  const category = await prisma.category.create({
    data: {
      name,
      icon: icon || "💻",
      color: color || "from-blue-400 to-blue-600",
    },
  });
  return NextResponse.json(category, { status: 201 });
}
