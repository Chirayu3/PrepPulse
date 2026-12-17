import {
    createContext,
    useContext,
    useEffect,
    useState
} from "react";
import supabase from "../services/supabaseClient";

const AuthContext = createContext(null);

function AuthProvider(props) {

    const { children } = props;

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        async function getInitialSession() {

            try {
                const { data, error } = await supabase.auth.getSession();

                if (error) {
                    console.log("Session error:", error.message);
                    return;
                }

                if (data.session) {
                    setUser(data.session.user);
                } else {
                    setUser(null);
                }
            } catch (err) {
                console.log("Unexpected auth error:", err);
            } finally {
                setLoading(false);
            }
        }

        getInitialSession();

        /* Observer Pattern: listens for login/logout/token refresh events */
        const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {

            if (session) {
                setUser(session.user);
            } else {
                setUser(null);
            }

            setLoading(false);
        });

        /* Cleanup prevents duplicate listeners and memory leaks */
        return () => {
            authListener.subscription.unsubscribe();
        };
    }, []);

    async function signInWithEmail(email, password) {

        const credentials = {
            email: email,
            password: password
        };

        const { data, error } = await supabase.auth.signInWithPassword(credentials);

        if (error) {
            throw error;
        }

        return data;
    }

    async function signUpWithEmail(email, password) {

        const credentials = {
            email: email,
            password: password
        };

        const { data, error } = await supabase.auth.signUp(credentials);

        if (error) {
            throw error;
        }

        return data;
    }

    async function signInWithGoogle() {

        const options = {
            provider: "google"
        };

        const { error } = await supabase.auth.signInWithOAuth(options);

        if (error) {
            throw error;
        }
    }

    async function signOut() {

        const { error } = await supabase.auth.signOut();

        if (error) {
            console.log("Sign out error:", error.message);
        }
    }

    const value = {
        user,
        loading,
        signInWithEmail,
        signUpWithEmail,
        signInWithGoogle,
        signOut
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}

/* Custom consumer hook so components don't import AuthContext + useContext separately */
export function useAuth() {
    return useContext(AuthContext);
}

export default AuthProvider;