import { useAuth } from "@/src/auth/AuthContext";
import { router } from "expo-router";
import { Button, Text, View } from "react-native";

const login = () => {
    const { signIn } = useAuth();

    return (
        <View  
            className="flex-1 justify-center items-center"
        >
            <Text>Login Screen</Text>
            <Button
                title="Sign In"
                onPress={() => {
                    signIn();
                    router.replace('/');
                }}
            />
        </View>
    )
}

export default login;