"use client";

import { CartItem } from "@/lib/shopify/types";
import { useActionState } from "react";
import { removeItem } from "./actions";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

export function DeleteItemButton({
  item,
  optimisticUpdate,
}: {
  item: CartItem;
  optimisticUpdate: any;
}) {
  const [message, formAction] = useActionState(removeItem, null);
  const merchandiseId = item.merchandise.id;
  const removeItemAction = formAction.bind(null, merchandiseId);

  return (
    <form
      action={async () => {
        optimisticUpdate(merchandiseId, "delete");
        removeItemAction();
      }}
    >
      <Button
        type="submit"
        aria-label="Remove cart item"
        className="size-6 ring-1 ring-transparent hover:ring-blue-600"
      >
        <X className="mx-px h-4 w-4 text-white dark:text-black" />
      </Button>
      <p aria-live="polite" className="sr-only" role="status">
        {message}
      </p>
    </form>
  );
}