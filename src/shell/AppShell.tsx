import { registerAuthTokenGetter } from "@/src/api/client";
import { useAuth } from "@/src/auth/AuthContext";
import { Stack } from "expo-router";
import { useEffect } from "react";


export default function AppShell() {
    const auth = useAuth();

    useEffect(() => {
        registerAuthTokenGetter(auth.getAuthToken);
    }, [auth])

    return (
        <Stack screenOptions={{ headerShown: false}}>
            <Stack.Screen name="(auth)" />
            <Stack.Screen name="(app)" />
        </Stack>
    )
}