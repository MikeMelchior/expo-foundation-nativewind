import { AuthProvider } from "@/src/auth/AuthContext";
import AppShell from "@/src/shell/AppShell";
import "../global.css";


export default function RootLayout() {
	return (
		<AuthProvider>
			<AppShell />
		</AuthProvider>
	)
}
