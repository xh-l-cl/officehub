import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function GET() {
  const employees = await prisma.employee.findMany({
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(employees);
}

export async function POST(req: NextRequest) {
  const { name, age, email } = await req.json();
  const employee = await prisma.employee.create({
    data: { name, age, email },
  });
  return NextResponse.json(employee, { status: 201 });
}
