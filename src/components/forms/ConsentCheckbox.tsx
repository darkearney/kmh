interface ConsentCheckboxProps {
  id: string;
  variant?: "light" | "dark";
}

export default function ConsentCheckbox({
  id,
  variant = "light",
}: ConsentCheckboxProps) {
  const textClass =
    variant === "dark"
      ? "text-xs text-slate-400 leading-relaxed cursor-pointer"
      : "text-xs text-slate-500 leading-relaxed cursor-pointer";

  const linkClass =
    variant === "dark"
      ? "text-slate-300 underline hover:text-amber transition-colors"
      : "text-navy underline hover:text-amber-dark transition-colors";

  return (
    <div className="flex items-start gap-3">
      <input
        id={id}
        name="consent"
        type="checkbox"
        required
        className="mt-1 h-4 w-4 rounded border-slate-300 text-amber focus:ring-amber cursor-pointer flex-shrink-0"
      />
      <label htmlFor={id} className={textClass}>
        {"I consent to Kearney Material Handling storing my details and contacting me about my enquiry. See our "}
        <a href="/privacy" className={linkClass}>
          privacy policy
        </a>
        {" for how we handle your data."}
      </label>
    </div>
  );
}