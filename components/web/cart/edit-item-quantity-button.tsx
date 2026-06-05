"use client";

import { CartItem } from "@/lib/shopify/types";
import clsx from "clsx";
import { useActionState } from "react";
import { updateItemQuantity } from "./actions";
import { MinusIcon, PlusIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

function SubmitButton({ type }: { type: "plus" | "minus" }) {
  return (
    <Button
      size="icon-sm"
      variant="ghost"
      type="submit"
      aria-label={
        type === "plus" ? "Increase item quantity" : "Reduce item quantity"
      }
      className={clsx(
        "hover:border-neutral-800 hover:opacity-80 dark:hover:border-neutral-200",
        {
          "ml-auto": type === "minus",
        },
      )}
    >
      {type === "plus" ? (
        <PlusIcon className="h-4 w-4 dark:text-neutral-200" />
      ) : (
        <MinusIcon className="h-4 w-4 dark:text-neutral-200" />
      )}
    </Button>
  );
}

export function EditItemQuantityButton({
  item,
  type,
  optimisticUpdate,
}: {
  item: CartItem;
  type: "plus" | "minus";
  optimisticUpdate: any;
}) {
  const [message, formAction] = useActionState(updateItemQuantity, null);
  const payload = {
    merchandiseId: item.merchandise.id,
    quantity: type === "plus" ? item.quantity + 1 : item.quantity - 1,
  };
  const updateItemQuantityAction = formAction.bind(null, payload);

  return (
    <form
      action={async () => {
        optimisticUpdate(payload.merchandiseId, type);
        updateItemQuantityAction();
      }}
    >
      <SubmitButton type={type} />
      <p aria-live="polite" className="sr-only" role="status">
        {message}
      </p>
    </form>
  );
}