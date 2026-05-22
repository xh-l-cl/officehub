"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";

// ─── Tasks ────────────────────────────────────────────

export async function createTask(formData: FormData) {
  const title = formData.get("title") as string;
  if (!title?.trim()) return;
  await prisma.task.create({ data: { title: title.trim() } });
  revalidatePath("/");
}

export async function toggleTask(id: number, completed: boolean) {
  await prisma.task.update({ where: { id }, data: { completed } });
  revalidatePath("/");
}

export async function deleteTask(id: number) {
  await prisma.task.delete({ where: { id } });
  revalidatePath("/");
}

// ─── Employees ────────────────────────────────────────

export async function createEmployee(data: {
  name: string;
  age: number;
  email: string;
}) {
  await prisma.employee.create({ data });
  revalidatePath("/");
}

export async function updateEmployee(
  id: number,
  data: { name: string; age: number; email: string }
) {
  await prisma.employee.update({ where: { id }, data });
  revalidatePath("/");
}

export async function deleteEmployee(id: number) {
  await prisma.employee.delete({ where: { id } });
  revalidatePath("/");
}

// ─── Categories ───────────────────────────────────────

export async function createCategory(data: {
  name: string;
  icon?: string;
  color?: string;
}) {
  await prisma.category.create({ data });
  revalidatePath("/");
}

export async function updateCategory(
  id: number,
  data: { name: string; icon?: string; color?: string }
) {
  await prisma.category.update({ where: { id }, data });
  revalidatePath("/");
}

export async function deleteCategory(id: number) {
  await prisma.category.delete({ where: { id } });
  revalidatePath("/");
}

// ─── Devices ──────────────────────────────────────────

export async function createDevice(data: {
  name: string;
  model?: string;
  categoryId: number;
}) {
  await prisma.device.create({ data });
  revalidatePath("/");
}

export async function updateDevice(
  id: number,
  data: { name: string; model?: string; categoryId: number }
) {
  await prisma.device.update({ where: { id }, data });
  revalidatePath("/");
}

export async function deleteDevice(id: number) {
  await prisma.device.delete({ where: { id } });
  revalidatePath("/");
}
