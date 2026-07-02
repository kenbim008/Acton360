"use client";

export function PayButton() {
  async function handlePay() {
    const res = await fetch("/api/stripe/checkout", { method: "POST" });
    const data = await res.json();
    if (data.url) {
      window.location.href = data.url;
      return;
    }
    alert(data.error ?? "Checkout failed");
  }

  return (
    <button
      type="button"
      onClick={handlePay}
      className="rounded border border-[#1e5656] px-5 py-2 text-sm font-semibold text-[#1e5656]"
    >
      Upgrade with Stripe ($29)
    </button>
  );
}
