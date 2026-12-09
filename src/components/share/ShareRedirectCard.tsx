"use client";

import { useEffect } from "react";
import Image from "next/image";

interface ShareRedirectCardProps {
  type: "cart" | "address";
  token: string;
  title: string;
  subtitle: string;
  items?: Array<{ name: string; quantity: number; sellingPrice: number }>;
  totalAmount?: number;
}

export function ShareRedirectCard({
  type,
  token,
  title,
  subtitle,
  items,
  totalAmount,
}: ShareRedirectCardProps) {
  const deepLink = `tanggy://${type}/share/${token}`;
  const playStoreUrl =
    "https://play.google.com/store/apps/details?id=com.tanggy.user";

  useEffect(() => {
    const timer = setTimeout(() => {
      window.location.href = deepLink;
    }, 300);
    return () => clearTimeout(timer);
  }, [deepLink]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#FAFAFA] px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-[#EAEAEA] bg-white p-6 shadow-sm">
        <div className="mb-5 flex items-center gap-3">
          <Image
            src="/tanggy-logo.png"
            alt="Tanggy"
            width={44}
            height={44}
            className="rounded-xl"
          />
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#FF6503]">
              Tanggy
            </p>
            <h1 className="text-lg font-bold text-[#1A1A1A]">{title}</h1>
          </div>
        </div>

        <p className="mb-4 text-sm text-[#555555]">{subtitle}</p>

        {items && items.length > 0 && (
          <div className="mb-4 rounded-xl bg-[#FFF7F2] p-3.5">
            <ul className="space-y-1.5 text-sm text-[#222222]">
              {items.slice(0, 5).map((item, idx) => (
                <li key={idx} className="flex items-center justify-between">
                  <span className="truncate pr-2">
                    {item.quantity}x {item.name}
                  </span>
                  <span className="font-medium">
                    ₹{(item.sellingPrice * item.quantity).toFixed(0)}
                  </span>
                </li>
              ))}
              {items.length > 5 && (
                <li className="text-xs text-[#666666]">
                  +{items.length - 5} more items
                </li>
              )}
            </ul>
            {typeof totalAmount === "number" && (
              <div className="mt-2.5 flex items-center justify-between border-t border-[#FFE0CC] pt-2 text-sm font-bold text-[#1A1A1A]">
                <span>Total</span>
                <span>₹{totalAmount.toFixed(0)}</span>
              </div>
            )}
          </div>
        )}

        <a
          href={deepLink}
          className="mb-3 block w-full rounded-xl bg-[#FF6503] py-3.5 text-center text-sm font-semibold text-white transition hover:bg-[#E85400]"
        >
          Open in Tanggy App
        </a>

        <a
          href={playStoreUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full rounded-xl border border-[#EAEAEA] py-3 text-center text-sm font-medium text-[#333333] transition hover:bg-[#F5F5F5]"
        >
          Get Tanggy on Google Play
        </a>
      </div>
    </main>
  );
}
