import { useFormStatus } from "react-dom";

// React 19 useFormStatus hook for handling form submission state
const SubmitButton = () => {
    const { pending } = useFormStatus();
    
    return (
        <button type="submit" disabled={pending}>
            {pending ? 'Adding Blog...' : 'Add Blog'}
        </button>
    );
}

export default SubmitButton;
