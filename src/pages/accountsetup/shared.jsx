// Small form components used by steps 2 and 3.

// 4-digit year field ("YYYY")
export function YearInput({ value, onChange, label }) {
  return (
    <input
      className="nostyle entry-field year"
      inputMode="numeric"
      maxLength={4}
      placeholder="YYYY"
      aria-label={label}
      value={value}
      onChange={(e) => onChange(e.target.value.replace(/\D/g, "").slice(0, 4))}
    />
  );
}

export function CheckRow({ checked, onChange, label }) {
  return (
    <label className="check-row">
      <input
        type="checkbox"
        className="nostyle entry-check"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
      <span>{label}</span>
    </label>
  );
}
