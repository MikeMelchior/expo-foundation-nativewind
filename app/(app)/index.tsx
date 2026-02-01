import { Text, View, Button } from "react-native";
import { useAuth } from "@/src/auth/AuthContext";

export default function Index() {
    const { signOut } = useAuth();

    return (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
            <Text>Authenticated Home</Text>
            <Button title="Sign Out" onPress={signOut} />
        </View>
    );
}
