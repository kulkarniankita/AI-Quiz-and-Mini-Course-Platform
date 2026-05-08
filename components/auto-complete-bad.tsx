"use client";

import { useActionState, useRef, useState, useTransition } from "react";
import { addToCartAction, updateQuantityAction, type CartItem } from "@/actions/user-actions";
import { Button } from "@/components/ui/button";
import CartSidebar from "./interactive-sidebar";
import Textarea from "@/components/ui/textarea";

export default function AutoCompleteBad() {
  const [serverCart, formAction, isPending] = useActionState<CartItem[], FormData>(
    addToCartAction,
    []
  );
  const [localCart, setLocalCart] = useState<CartItem[]>([]);
  const [prevServerCart, setPrevServerCart] = useState(serverCart);
  const [isUpdating, startQuantityTransition] = useTransition();
  const formRef = useRef<HTMLFormElement>(null);

  if (serverCart !== prevServerCart) {
    setPrevServerCart(serverCart);
    setLocalCart(serverCart);
  }

  const handleUpdateQuantity = (index: number, delta: number) => {
    startQuantityTransition(async () => {
      const formData = new FormData();
      formData.set("index", String(index));
      formData.set("delta", String(delta));
      const result = await updateQuantityAction(localCart, formData);
      setLocalCart(result);
    });
  };

  return (
    <div className="flex gap-8">
      <div className="flex-1 space-y-4">
        <form
          action={async (formData) => {
            await formAction(formData);
            formRef.current?.reset();
          }}
          ref={formRef}
        >
          <div className="space-y-4">
            <Textarea />
            <Button type="submit" disabled={isPending || isUpdating} className="w-full">
              {isPending ? "Adding..." : "Add to Cart"}
            </Button>
          </div>
        </form>
      </div>
      <CartSidebar items={localCart} onUpdateQuantity={handleUpdateQuantity} />
    </div>
  );
}
