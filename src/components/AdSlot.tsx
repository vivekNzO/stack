/**
 * Ad slot: placeholder or real AdSense when NEXT_PUBLIC_ADSENSE_CLIENT_ID + slot ID are set.
 * See MANUAL-STEPS.md for how to enable real ads.
 */
import { AdSlotClient } from "./AdSlotClient";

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
  /** From env: NEXT_PUBLIC_ADSENSE_CLIENT_ID (e.g. ca-pub-XXXXXXXXXXXXXXXX) */
  clientId?: string;
  /** Ad unit slot ID from AdSense (e.g. 1234567890) */
  slotId?: string;
};

export function AdSlot({ placement, clientId, slotId }: Props) {
  const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID || clientId;
  const slot = slotId || process.env[`NEXT_PUBLIC_ADSENSE_SLOT_${placement.toUpperCase().replace("-", "_")}` as keyof NodeJS.ProcessEnv];

  if (client && slot) {
    return <AdSlotClient placement={placement} clientId={client} slotId={String(slot)} />;
  }

  return (
    <div className={PLACEMENT_STYLES[placement]}>
      <div
        className={`flex items-center justify-center rounded border border-dashed border-gray-200 bg-gray-50 text-center text-sm text-gray-400 ${PLACEMENT_SIZE[placement]}`}
        data-ad-placement={placement}
      >
        Ad slot ({placement})
      </div>
    </div>
  );
}
