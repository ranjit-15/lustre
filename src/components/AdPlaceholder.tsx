import Script from "next/script";

export function NativeBannerAd() {
  return (
    <aside
      aria-label="Advertisement"
      className="mx-auto my-8 min-h-[120px] w-full max-w-[970px] rounded-2xl border border-[#eadfd9] bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
    >
      <p className="mb-3 text-center text-[10px] font-bold uppercase tracking-[0.2em] text-[#927f77] dark:text-slate-400">
        Advertisement
      </p>
      <Script
        id="lustre-native-banner"
        src="https://carwheelcn.com/21/febd32732052e9643e7a9c3bb2cc0e74"
        async
        fetchPriority="high"
        data-cfasync="false"
        strategy="afterInteractive"
      />
      <div id="container-febd32732052e9643e7a9c3bb2cc0e74" />
    </aside>
  );
}
