"use client";

import { usePreOrder } from "@/components/PreOrderModal";
import { Button } from "@/components/ui/Button";

export function HomePreOrderButton() {
  const { openPreOrder } = usePreOrder();
  return (
    <Button
      type="button"
      variant="ember"
      size="md"
      onClick={() => openPreOrder()}
    >
      Pre-Order Off the Grill
    </Button>
  );
}
