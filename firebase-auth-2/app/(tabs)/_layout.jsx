import { Feather } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { Drawer } from "expo-router/drawer";
import { GestureHandlerRootView } from "react-native-gesture-handler";

function NavIcon({ name, color }) {
    return <Feather name={name} size={20} color={color} />;
}

export default function NavLayout() {
   
    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <Drawer
                screenOptions={{
                    drawerActiveTintColor: "#007AFF",
                    drawerInactiveTintColor: "#555",
                    drawerStyle: {
                        backgroundColor: "white",
                        width: 260,
                    },
                    headerStyle: {
                        backgroundColor: "#007AFF",
                    },
                    headerTintColor: "white",
                    headerTitleAlign: "center",
                    headerTitleStyle: { fontWeight: "bold", fontSize: 18 },
                }}
            >
                <Drawer.Screen
                    name="index"
                    options={{
                        title: "Tasks",
                        drawerIcon: ({ color }) => <NavIcon name="check-square" color={color} />,
                    }}
                />
                <Drawer.Screen
                    name="profile"
                    options={{
                        title: "Profile",
                        drawerIcon: ({ color }) => <NavIcon name="user" color={color} />,
                    }}
                />
            </Drawer>
        </GestureHandlerRootView>
    );
}
