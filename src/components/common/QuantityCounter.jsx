import React from "react";
import { Button } from "@/components/ui/button";

function QuantityCounter({ quantity, onChange, className }) {
  return (
    <div className="flex items-center border rounded-sm border-gray-400 text-gray-500">
      <Button
        variant="ghost"
        size="icon"
        className="text-xl"
        onClick={() => onChange(Math.max(1, quantity - 1))}
      >
        -
      </Button>

      <span className={`px-4 text-lg ${className}`}>{quantity}</span>

      <Button
        variant="ghost"
        size="icon"
        className="text-xl"
        onClick={() => onChange(quantity + 1)}
      >
        +
      </Button>
    </div>
  );
}

export default QuantityCounter;
