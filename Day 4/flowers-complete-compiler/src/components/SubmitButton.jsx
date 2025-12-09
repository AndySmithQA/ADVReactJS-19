import { useFormStatus } from "react-dom";

// React 19: useFormStatus hook to show pending state inside forms
export default function SubmitButton({ children = "Submit", className = "" }) {
  const { pending } = useFormStatus();

  return (
    <button type="submit" className={className} disabled={pending}>
      {pending ? "Submitting..." : children}
    </button>
  );
}
