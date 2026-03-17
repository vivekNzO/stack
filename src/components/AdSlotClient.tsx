"use client";

import { useEffect, useRef } from "react";

type Placement = "header" | "sidebar" | "in-feed" | "footer";

const PLACEMENT_STYLES: Record<Placement, string> = {
  header: "mb-4 flex justify-center py-2",
  sidebar: "sticky top-4",
  "in-feed": "my-6 flex justify-center",
  footer: "mt-8 flex justify-center py-4",
};

const PLACEMENT_SIZE: Record<Placement, string> = {
  header: "min-h-[90px] w-full max-w-[728px]",
  sidebar: "min-h-[250px] w-[300px]",
  "in-feed": "min-h-[250px] w-full max-w-[300px]",
  footer: "min-h-[90px] w-full max-w-[728px]",
};

type Props = {
  placement: Placement;
  clientId: string;
  slotId: string;
  format?: string;
};

/**
 * Renders a real AdSense ad when clientId and slotId are provided.
 * Load the AdSense script once in layout (see MANUAL-STEPS.md).
 */
export function AdSlotClient({ placement, clientId, slotId, format = "auto" }: Props) {
  const insRef = useRef<HTMLElement>(null);

  useEffect(() => {
    try {
      if (typeof window !== "undefined" && (window as unknown as { adsbygoogle?: unknown[] }).adsbygoogle) {
        (window as unknown as { adsbygoogle: unknown[] }).adsbygoogle.push({});
      }
    } catch {
      // ignore
    }
  }, []);

  return (
    <div className={PLACEMENT_STYLES[placement]}>
      <ins
        ref={insRef as React.RefObject<HTMLElement>}
        className="adsbygoogle"
        data-ad-client={clientId}
        data-ad-slot={slotId}
        data-ad-format={format}
        style={{ display: "block" }}
      />
    </div>
  );
}
