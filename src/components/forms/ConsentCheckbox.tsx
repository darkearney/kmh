interface ConsentCheckboxProps {
  id: string;
}

export default function ConsentCheckbox({ id }: ConsentCheckboxProps) {
  return (
    <div className="flex items-start gap-3">
      <input
        id={id}
        name="consent"
        type="checkbox"
        required
        className="mt-1 h-4 w-4 rounded border-slate-300 text-amber focus:ring-amber cursor-pointer flex-shrink-0"
      />
      <label htmlFor={id} className="text-xs text-slate-500 leading-relaxed cursor-pointer">
        {"I consent to Kearney Material Handling storing my details and contacting me about my enquiry. See our "}
        <a href="/privacy" className="text-navy underline hover:text-amber-dark transition-colors">
          privacy policy
        </a>
        {" for how we handle your data. You can withdraw consent at any time by contacting us."}
      </label>
    </div>
  );
}