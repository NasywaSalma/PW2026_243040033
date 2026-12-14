
"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

// 1. READ + SEARCH
export async function getTasks(keyword: string = "") {
  return await prisma.task.findMany({
    where: keyword.trim()
      ? {
          title: {
            contains: keyword.trim(),
            mode: "insensitive",
          },
        }
      : undefined,
    orderBy: {
      createdAt: "desc",
    },
  });
}

// 2. CREATE
export async function createTask(formData: FormData) {
  const title = String(formData.get("title") || "").trim();
  const description = String(
    formData.get("description") || ""
  ).trim();
  const deadlineValue = String(
    formData.get("deadline") || ""
  );

  if (!title || !description || !deadlineValue) return;

  const deadline = new Date(deadlineValue);

  if (Number.isNaN(deadline.getTime())) return;

  await prisma.task.create({
    data: {
      title,
      description,
      deadline,
    },
  });

  revalidatePath("/");
}

// 3. UPDATE
export async function updateTask(formData: FormData) {
  const id = Number(formData.get("id"));
  const title = String(formData.get("title") || "").trim();
  const description = String(
    formData.get("description") || ""
  ).trim();
  const deadlineValue = String(
    formData.get("deadline") || ""
  );
  const isCompleted = formData.get("isCompleted") === "true";

  if (!Number.isInteger(id) || id <= 0) return;
  if (!title || !description || !deadlineValue) return;

  const deadline = new Date(deadlineValue);

  if (Number.isNaN(deadline.getTime())) return;

  await prisma.task.update({
    where: { id },
    data: {
      title,
      description,
      deadline,
      isCompleted,
    },
  });

  revalidatePath("/");
}

// 4. DELETE
export async function deleteTask(formData: FormData) {
  const id = Number(formData.get("id"));

  if (!Number.isInteger(id) || id <= 0) return;

  await prisma.task.delete({
    where: { id },
  });

  revalidatePath("/");
}
