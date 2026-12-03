/**
 * Accessible inline validation message for form fields.
 */

export function FieldError({ id, message }) {
  if (!message) return null;

  return (
    <span className="field-error" id={id} role="alert">
      {message}
    </span>
  );
}