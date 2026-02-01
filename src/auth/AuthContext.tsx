import * as SecureStore from "expo-secure-store";
import { createContext, useContext, useEffect, useState } from "react";

const AUTH_KEY = "auth-session";

type AuthContextType = {
    isAuthenticated: boolean;
    signIn: () => Promise<void>;
    signOut: () => Promise<void>;
    getAuthToken: () => Promise<string | null>;
    isLoading: boolean;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    // Restore auth state on app start
    useEffect(() => {
        const restoreSession = async () => {
            const session = await SecureStore.getItemAsync(AUTH_KEY);
            setIsAuthenticated(!!session);
            setIsLoading(false);
        };

        restoreSession();
    }, []);

    const signIn = async () => {
        await SecureStore.setItemAsync(AUTH_KEY, "true");
        setIsAuthenticated(true);
    };

    const signOut = async () => {
        await SecureStore.deleteItemAsync(AUTH_KEY);
        setIsAuthenticated(false);
    };

    const getAuthToken = async (): Promise<string | null> => {
        return SecureStore.getItemAsync(AUTH_KEY);
    }

    return (
        <AuthContext.Provider
            value={{ isAuthenticated, signIn, signOut, isLoading, getAuthToken }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) {
        throw new Error("useAuth must be used within AuthProvider");
    }
    return ctx;
}
