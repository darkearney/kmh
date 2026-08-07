// apps/spares/app/components/layout/AnnouncementBar.tsx
//
// Sits above the header. Three things live here per your request:
//   - Phone number (real — matches what's in the Privacy Policy)
//   - Login / Create account — PLACEHOLDER links only. No Customer
//     Account API is wired up yet, so these currently point at routes
//     that don't exist. Build the actual auth flow before these do
//     anything real; leaving them here now just reserves the UI slot.
//   - Currency picker — static text for now, not a real dropdown. Swap
//     for a functional EUR/GBP switch once Shopify Markets (from the
//     setup guide) is actually driving localized pricing.

export function AnnouncementBar() {
  return (
    <div className="bg-navy-dark text-s text-slate-300">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between px-5 py-2 md:px-8">
        <a
          href="tel:+35346973461"
          className="flex items-center gap-1.5 hover:text-white"
        >
          +353 (46) 973 1461
        </a>

        <div className="flex items-center gap-4">
          {/* Currency picker — static placeholder, not functional yet 
          <span className="hidden text-slate-500 sm:inline" title="Currency switching not yet active">
            EUR
          </span>*/}

          <a href="/login" className="hover:text-white">
            Login
          </a>
          <span className="text-slate-600">|</span>
          <a href="/register" className="hover:text-white">
            Create account
          </a>
        </div>
      </div>
    </div>
  );
}