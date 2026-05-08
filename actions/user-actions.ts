"use server";

import { autoCompleteText } from "@/lib/openai";
import { createClient } from "@/supabase/server";
import { cookies } from "next/headers";

export interface CartItem {
  name: string;
  quantity: number;
}

export async function addToCartAction(
  prevCart: CartItem[],
  formData: FormData
): Promise<CartItem[]> {
  const text = formData.get("item") as string;
  if (!text?.trim()) return prevCart;

  try {
    const { completed_text } = await autoCompleteText({ text });

    const supabase = createClient(await cookies());
    await supabase.from("cart_items").insert({
      input_text: text,
      completed_text,
    });

    const existing = prevCart.findIndex(
      (item) => item.name.toLowerCase() === completed_text.toLowerCase()
    );
    if (existing >= 0) {
      const updated = [...prevCart];
      updated[existing] = {
        ...updated[existing],
        quantity: updated[existing].quantity + 1,
      };
      return updated;
    }
    return [...prevCart, { name: completed_text, quantity: 1 }];
  } catch (err) {
    console.error("Error with auto complete", err);
    return prevCart;
  }
}

export async function updateQuantityAction(
  prevCart: CartItem[],
  formData: FormData
): Promise<CartItem[]> {
  const index = Number(formData.get("index"));
  const delta = Number(formData.get("delta"));

  const supabase = createClient(await cookies());
  const item = prevCart[index];
  if (!item) return prevCart;

  const newQuantity = item.quantity + delta;

  await supabase.from("cart_items").insert({
    input_text: `${delta > 0 ? "+" : ""}${delta} ${item.name}`,
    completed_text: item.name,
  });

  const updated = [...prevCart];
  if (newQuantity <= 0) {
    updated.splice(index, 1);
  } else {
    updated[index] = { ...updated[index], quantity: newQuantity };
  }
  return updated;
}
