import type { Metadata } from "next";
import { ShareRedirectCard } from "@/components/share/ShareRedirectCard";

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || "https://api.tanggy.in/api/v1/tanggy";

interface SharedAddressPreview {
  receiverName?: string;
  mainAddress?: string;
  completeAddress?: string;
}

async function fetchSharedAddress(
  token: string
): Promise<SharedAddressPreview | null> {
  try {
    const res = await fetch(`${API_BASE}/user/address/share/${token}`, {
      cache: "no-store",
    });
    if (!res.ok) return null;
    const json = await res.json();
    return json?.data ?? null;
  } catch {
    return null;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ token: string }>;
}): Promise<Metadata> {
  const { token } = await params;
  const data = await fetchSharedAddress(token);
  const title = data?.receiverName
    ? `Tanggy Delivery Address — ${data.receiverName}`
    : "Open Shared Address on Tanggy";
  const description =
    data?.completeAddress ||
    data?.mainAddress ||
    "Tap to save this delivery address in the Tanggy app.";

  return {
    title,
    description,
    openGraph: { title, description, images: ["/tanggy-logo.png"] },
  };
}

export default async function SharedAddressPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  const data = await fetchSharedAddress(token);

  return (
    <ShareRedirectCard
      type="address"
      token={token}
      title="Shared Delivery Address"
      subtitle={
        data?.mainAddress
          ? `${data.receiverName ? `${data.receiverName} — ` : ""}${data.completeAddress || data.mainAddress}`
          : "Tap below to save this delivery address in the Tanggy app."
      }
    />
  );
}
