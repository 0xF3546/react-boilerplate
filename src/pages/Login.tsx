import { useState } from "react";
import { handleChange } from "../utils/utils";
import { useAuth } from "../contexts/authContext";

export default function LoginPage() {
    const [form, setForm] = useState({ user: '', password: '' });
    const [loading, setLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const { login } = useAuth();

    let handleLogin = async (e: any) => {
        e.preventDefault();
        try {
            e.preventDefault();
            setLoading(true);
            setErrorMessage('');
            await login(form);
        } catch (err: any) {
            console.error(err);
            setErrorMessage(err.response?.data?.error ?? err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
{errorMessage && (
            <div className="error-message">
                {errorMessage}
            </div>
        )}
        <form onSubmit={handleLogin}>
            <input
                value={form.user}
                name="user"
                onChange={(e) => handleChange(e, setForm)}
            />
            <input
                type="password"
                value={form.password}
                name="password"
                onChange={(e) => handleChange(e, setForm)}
            />
            <button
                type="submit"
                disabled={loading}
            >
                Submit
            </button>
        </form>
</>
    )
}