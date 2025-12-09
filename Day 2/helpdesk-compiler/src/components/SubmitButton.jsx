import { useFormStatus } from "react-dom";

// React 19: useFormStatus hook for handling form submission state
export default function SubmitButton({ children = "Submit" }) {
    const { pending } = useFormStatus();
    
    return (
        <button type="submit" disabled={pending}>
            {pending ? 'Submitting...' : children}
        </button>
    );
}
