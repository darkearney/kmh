// apps/spares/app/components/forms/HoneypotField.tsx
//
// Direct port of apps/website/src/components/forms/HoneypotField.tsx —
// identical, no changes. Duplicated rather than shared cross-app per the
// existing Turborepo boundary rules (spares and website don't import
// from each other).

export default function HoneypotField() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: "absolute",
        left: "-9999px",
        top: "-9999px",
        height: 0,
        width: 0,
        overflow: "hidden",
      }}
    >
      <label htmlFor="website">Website</label>
      <input
        type="text"
        id="website"
        name="website"
        tabIndex={-1}
        autoComplete="off"
      />
    </div>
  );
}