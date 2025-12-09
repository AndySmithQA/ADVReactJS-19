import { useActionState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthData } from "../auth/AuthWrapper"
import SubmitButton from "../components/SubmitButton";

export const Login = () => {

    const navigate = useNavigate();
    const { login } = AuthData();

    // React 19: useActionState for form handling
    const handleLogin = async (prevState, formData) => {
        const userName = formData.get('userName');
        const password = formData.get('password');

        try {
            await login(userName, password);
            navigate("/account");
            return { error: null };
        } catch (error) {
            return { error };
        }
    };

    const [state, formAction] = useActionState(handleLogin, { error: null });

  return (
    <div className="page">
           <h2>Login Page</h2>
           <form action={formAction}>
                <div className="inputs">
                    <input 
                        name="userName"
                        placeholder="User Name"
                        type="text" 
                        required
                    />
                </div>
          
                <div className="inputs">
                    <input 
                        name="password"
                        placeholder="Password"
                        type="password" 
                        required
                    />
                </div>
          
                <div className="button">
                    <SubmitButton>Log in</SubmitButton>
                </div>
            </form>
            {state.error ?
                <div className="error">{state.error}</div>
                : null }
    </div>
  )
}
