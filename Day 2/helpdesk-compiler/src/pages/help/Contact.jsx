import { useActionState } from "react";
import SubmitButton from "../../components/SubmitButton";

export default function Contact() {
    // React 19: useActionState for handling form submission
    const submitContact = async (prevState, formData) => {
        const contactData = {
            email: formData.get('email'),
            message: formData.get('message')
        };

        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000));
            console.log('Contact submitted:', contactData);
            return { success: true, message: 'Message sent successfully!' };
        } catch (error) {
            return { success: false, message: 'Failed to send message' };
        }
    };

    const [state, formAction] = useActionState(submitContact, { success: null, message: '' });

    return(
        <div className="contact">
            <h3>Contact Us</h3>
            {state.message && (
                <p style={{ color: state.success ? 'green' : 'red' }}>
                    {state.message}
                </p>
            )}
            <form action={formAction}>
                <label>
                    <span>Your email:</span>
                    <input type="text" name="email" required />
                </label>
                <label>
                    <span>Your Message</span>
                    <textarea name="message" required></textarea>
                </label>
                <SubmitButton />
            </form>
        </div>
    )
}
