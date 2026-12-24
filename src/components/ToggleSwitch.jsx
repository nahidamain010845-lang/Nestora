export function ToggleSwitch({ checked, onChange, label }) {
  return (
    <button
      aria-label={label}
      aria-pressed={checked}
      className={`switch ${checked ? 'on' : ''}`}
      onClick={onChange}
      type="button"
    >
      <i />
    </button>
  );
}
