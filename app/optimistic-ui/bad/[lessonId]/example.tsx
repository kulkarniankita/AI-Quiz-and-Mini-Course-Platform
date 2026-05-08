import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function Example() {
  const handleMarkComplete = async () => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 5000));
    setIsLoading(false);
  };
  const [isLoading, setIsLoading] = useState(false);

  return (
    <Button disabled={isLoading}>
      Mark as Complete
    </Button>
  );
}