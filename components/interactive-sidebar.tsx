"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { CartItem } from "@/actions/user-actions";

export interface CartDisplayItem extends CartItem {
  pending?: boolean;
}

interface CartSidebarProps {
  items: CartDisplayItem[];
  onUpdateQuantity: (index: number, delta: number) => void;
}

export default function CartSidebar({ items, onUpdateQuantity }: CartSidebarProps) {
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <Card className="w-72 shrink-0">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Cart</span>
          <span className="text-sm font-normal text-muted-foreground">
            {totalItems} {totalItems === 1 ? "item" : "items"}
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {items.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            Your cart is empty. Add some groceries!
          </p>
        ) : (
          <div className="space-y-3">
            {items.map((item, i) => (
              <div
                key={i}
                className={`flex items-center justify-between ${
                  item.pending ? "opacity-50" : ""
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium">{item.name}</span>
                  {item.pending && (
                    <span className="text-xs text-muted-foreground italic">
                      adding...
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="icon-xs"
                    onClick={() => onUpdateQuantity(i, -1)}
                    disabled={item.pending}
                  >
                    -
                  </Button>
                  <span className="text-sm font-bold w-4 text-center">
                    {item.quantity}
                  </span>
                  <Button
                    variant="outline"
                    size="icon-xs"
                    onClick={() => onUpdateQuantity(i, 1)}
                    disabled={item.pending}
                  >
                    +
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
