"use client";

import { useActionState, useOptimistic, useRef, useState, useTransition } from "react";
import { addToCartAction, updateQuantityAction, type CartItem } from "@/actions/user-actions";
import { Button } from "@/components/ui/button";
import CartSidebar from "./interactive-sidebar";
import Textarea from "@/components/ui/textarea";

interface OptimisticCartItem extends CartItem {
  pending?: boolean;
}

export default function AutoCompleteGood() {
  const [serverCart, formAction, isPending] = useActionState<CartItem[], FormData>(
    addToCartAction,
    []
  );
  const [localCart, setLocalCart] = useState<CartItem[]>([]);
  const [prevServerCart, setPrevServerCart] = useState(serverCart);
  const [, startQuantityTransition] = useTransition();
  const formRef = useRef<HTMLFormElement>(null);

  if (serverCart !== prevServerCart) {
    setPrevServerCart(serverCart);
    setLocalCart(serverCart);
  }

  const [optimisticCart, setOptimisticCart] = useOptimistic<
    OptimisticCartItem[],
    { type: "add"; name: string } | { type: "quantity"; index: number; delta: number }
  >(localCart, (currentCart, action) => {
    if (action.type === "add") {
      return [...currentCart, { name: action.name, quantity: 1, pending: true }];
    }
    if (action.type === "quantity") {
      const updated = [...currentCart];
      const newQty = updated[action.index].quantity + action.delta;
      if (newQty <= 0) {
        updated.splice(action.index, 1);
      } else {
        updated[action.index] = { ...updated[action.index], quantity: newQty };
      }
      return updated;
    }
    return currentCart;
  });

  const handleUpdateQuantity = (index: number, delta: number) => {
    startQuantityTransition(async () => {
      setOptimisticCart({ type: "quantity", index, delta });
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
            const item = formData.get("item") as string;
            if (item?.trim()) {
              setOptimisticCart({ type: "add", name: item });
            }
            await formAction(formData);
            formRef.current?.reset();
          }}
          ref={formRef}
        >
          <div className="space-y-4">
            <Textarea />
            <Button type="submit" disabled={isPending} className="w-full">
              {isPending ? "Adding..." : "Add to Cart"}
            </Button>
          </div>
        </form>
      </div>
      <CartSidebar items={optimisticCart} onUpdateQuantity={handleUpdateQuantity} />
    </div>
  );
}
