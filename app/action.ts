"use server";

import { db } from "@/db";
import { listings } from "@/db/schema";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createListing(formData: FormData) {
  const title = String(formData.get("title") ?? "");
  const price = String(formData.get("price") ?? "");
  const summary = String(formData.get("summary") ?? "");

  await db.insert(listings).values({
    title,
    price,
    summary,
  });

  revalidatePath("/");
  redirect("/");
}

export async function updateListing(id: number, formData: FormData) {
  const title = String(formData.get("title") ?? "");
  const price = String(formData.get("price") ?? "");
  const summary = String(formData.get("summary") ?? "");

  await db
    .update(listings)
    .set({
      title,
      price,
      summary,
    })
    .where(eq(listings.id, id));

  revalidatePath("/");
  revalidatePath(`/listings/${id}`);
  revalidatePath(`/listings/${id}/edit`);

  redirect(`/listings/${id}`);
}

export async function deleteListing(id: number) {
  await db.delete(listings).where(eq(listings.id, id));

  revalidatePath("/");
  revalidatePath(`/listings/${id}`);
  revalidatePath(`/listings/${id}/edit`);

  redirect("/");
}
