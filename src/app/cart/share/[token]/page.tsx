import type { Metadata } from "next";
import { ShareRedirectCard } from "@/components/share/ShareRedirectCard";

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || "https://api.tanggy.in/api/v1/tanggy";

interface SharedCartPreview {
  itemCount?: number;
  totalAmount?: number;
  items?: Array<{ name: string; quantity: number; sellingPrice: number }>;
}

async function fetchSharedCart(token: string): Promise<SharedCartPreview | null> {
  try {
    const res = await fetch(`${API_BASE}/user/cart/share/${token}`, {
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
  const data = await fetchSharedCart(token);
  const title = data?.itemCount
    ? `Tanggy Shared Cart (${data.itemCount} items • ₹${Number(data.totalAmount ?? 0).toFixed(0)})`
    : "Open Shared Cart on Tanggy";
  const description = data?.items?.length
    ? data.items.map((i) => `${i.quantity}x ${i.name}`).join(", ")
    : "Tap to view and place this order in the Tanggy app.";

  return {
    title,
    description,
    openGraph: { title, description, images: ["/tanggy-logo.png"] },
  };
}

export default async function SharedCartPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  const data = await fetchSharedCart(token);

  return (
    <ShareRedirectCard
      type="cart"
      token={token}
      title="Shared Tanggy Cart"
      subtitle={
        data?.itemCount
          ? `Someone shared a cart with ${data.itemCount} item(s). Open it in the Tanggy app to review and checkout.`
          : "Tap below to open this shared cart in the Tanggy app."
      }
      items={data?.items}
      totalAmount={
        typeof data?.totalAmount === "number" ? data.totalAmount : undefined
      }
    />
  );
}
