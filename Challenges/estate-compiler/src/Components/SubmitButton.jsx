import { useFormStatus } from "react-dom";

// React 19: useFormStatus hook for handling form submission state
export default function SubmitButton({ children = "Submit", className = "btn btn-primary" }) {
    const { pending } = useFormStatus();
    
    return (
        <button type="submit" className={className} disabled={pending}>
            {pending ? (
                <>
                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                    Submitting...
                </>
            ) : children}
        </button>
    );
}
