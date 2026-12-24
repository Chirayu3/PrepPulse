import { useState } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { ROUTES } from "../constants/appConstants";

function AuthPage() {

    const {
        user,
        signInWithEmail,
        signUpWithEmail,
        signInWithGoogle
    } = useAuth();

    const [isSignUp, setIsSignUp] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [errorMessage, setErrorMessage] = useState("");
    const [submitting, setSubmitting] = useState(false);

    /* If already signed in, don't show the login screen */
    if (user) {
        return (
            <Navigate
                to={ROUTES.HOME}
                replace
            />
        );
    }

    function toggleMode() {

        setErrorMessage("");

        if (isSignUp) {
            setIsSignUp(false);
        } else {
            setIsSignUp(true);
        }
    }

    async function handleSubmit(event) {

        event.preventDefault();
        setErrorMessage("");
        setSubmitting(true);

        try {
            if (isSignUp) {
                await signUpWithEmail(email, password);
            } else {
                await signInWithEmail(email, password);
            }
        } catch (error) {
            console.log("Auth submit error:", error);
            setErrorMessage(error.message);
        } finally {
            setSubmitting(false);
        }
    }

    async function handleGoogleLogin() {

        setErrorMessage("");

        try {
            await signInWithGoogle();
        } catch (error) {
            console.log("Google login error:", error);
            setErrorMessage(error.message);
        }
    }

    let submitButtonText = "Sign In";

    if (submitting) {
        submitButtonText = "Please wait...";
    } else if (isSignUp) {
        submitButtonText = "Sign Up";
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-slate-950 p-4 text-slate-100">
            <div className="w-full max-w-md rounded-xl border border-slate-800 bg-slate-900 p-6">
                <h1 className="text-2xl font-bold">PrepPulse</h1>
                <p className="mt-1 text-sm text-slate-400">
                    {isSignUp ? "Create your prep workspace" : "Sign in to your prep workspace"}
                </p>

                {errorMessage && (
                    <div className="mt-4 rounded-lg border border-rose-500/40 bg-rose-500/10 p-3 text-sm text-rose-300">
                        {errorMessage}
                    </div>
                )}

                <form
                    className="mt-5 space-y-4"
                    onSubmit={handleSubmit}
                >
                    <div>
                        <label
                            className="block text-sm text-slate-300"
                            htmlFor="email"
                        >
                            Email
                        </label>
                        <input
                            className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm"
                            id="email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div>
                        <label
                            className="block text-sm text-slate-300"
                            htmlFor="password"
                        >
                            Password
                        </label>
                        <input
                            className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm"
                            id="password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <button
                        className="w-full rounded-lg bg-indigo-600 py-2 text-sm font-medium hover:bg-indigo-500"
                        type="submit"
                        disabled={submitting}
                    >
                        {submitButtonText}
                    </button>
                </form>

                <button
                    className="mt-3 w-full rounded-lg border border-slate-700 bg-slate-800 py-2 text-sm font-medium hover:bg-slate-700"
                    type="button"
                    onClick={handleGoogleLogin}
                >
                    Continue with Google
                </button>

                <button
                    className="mt-4 w-full text-center text-sm text-slate-400 hover:text-slate-200"
                    type="button"
                    onClick={toggleMode}
                >
                    {isSignUp ? "Already have an account? Sign In" : "New here? Create an account"}
                </button>
            </div>
        </div>
    );
}

export default AuthPage;