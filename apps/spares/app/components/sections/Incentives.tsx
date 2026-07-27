const items = [
  {
    caption: "Genuine parts, guaranteed",
    title: "Official MIX srl Agent",
    icon: (
      <svg width="26" height="26" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
        <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="12" cy="12" r="9" />
      </svg>
    ),
  },
  {
    caption: "Talk to real engineers",
    title: "Free Technical & Compatibility Advice",
    icon: (
      <svg width="26" height="26" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 8v4l3 2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    caption: "Ireland & UK",
    title: "Fast Processing & Delivery",
    icon: (
      <svg width="26" height="26" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
        <path d="M3 7h11v8H3zM14 10h4l3 3v2h-7z" strokeLinejoin="round" />
        <circle cx="7" cy="17" r="1.5" />
        <circle cx="17" cy="17" r="1.5" />
      </svg>
    ),
  },
];

export default function Incentives() {
  return (
    <section className="border-b border-slate-200 bg-white">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 px-5 md:grid-cols-3 md:px-8">
        {items.map((item, i) => (
          <div
            key={item.title}
            className={`flex items-start gap-4 py-6 md:py-8 ${
              i > 0 ? "border-t border-slate-200 md:border-t-0 md:border-l md:pl-8" : "md:pr-8"
            } ${i === 1 ? "md:px-8" : ""}`}
          >
            <span className="mt-0.5 shrink-0 text-amber-dark">{item.icon}</span>
            <div className="min-w-0">
              <div className="mb-1 text-xs text-slate-500">{item.caption}</div>
              <div className="text-[0.9375rem] font-semibold leading-snug text-navy">
                {item.title}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}