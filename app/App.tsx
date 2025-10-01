// import React from "react";
// import { Text } from "react-native";
// import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
// import MiniAppWebView from "./MiniAppWebView";

// const Tab = createBottomTabNavigator();

// export default function App() {
//   return (
//     <Tab.Navigator>
//         <Tab.Screen name="Shop">
//           {() => <MiniAppWebView url="http://192.168.1.150:5173/?token=394i932u" />}
//         </Tab.Screen>
//         <Tab.Screen name="E-Commerce">
//           {() => <Text>E-Commerce Mini App</Text>}
//         </Tab.Screen>
//     </Tab.Navigator>
//   );
// }

// App.tsx
import React, { useState, useEffect } from "react";
import { View, Button, ActivityIndicator, StyleSheet } from "react-native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import MiniAppWebView from "./MiniAppWebView";
import LoginScreen from "./Login";

type MiniApp = {
  uuid: string;
  name: string;
  icon: string;
  description: string;
};

const Stack = createNativeStackNavigator();

function MiniAppsList({ route, navigation }: any) {
  const [miniApps, setMiniApps] = useState<MiniApp[]>([]);
  const [loading, setLoading] = useState(true);
  const { uuid } = route.params;

  useEffect(() => {
    fetch("http://192.168.1.150:4000/api/v1/miniapps/")
      .then((res) => res.json())
      .then((json) => {
        if (json.code === "Success") setMiniApps(json.data);
      })
      .catch((err) => console.error("API error:", err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <ActivityIndicator style={{ flex: 1 }} size="large" />;

  return (
    <View style={styles.container}>
      {miniApps.map((app) => (
        <View key={app.uuid} style={styles.buttonWrapper}>
          <Button
            title={app.name || "Unnamed Mini App"}
            onPress={() => {
              console.log("Navigating to MiniApp with URL:");
              // Gọi api lấy url mini app
              const url = `http://192.168.1.150:4000/api/v1/miniapps/open-miniapp/`;
              // Thực hiện gọi API để lấy URL mini app
              fetch(url, {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify({ userUuid: uuid, miniappUuid: app.uuid }),
              })
                .then((response) => response.json())
                .then((data) => {
                  if (data.code === "Success" && data.data?.miniappUrl) {
                    navigation.navigate("MiniAppWebViewScreen", {
                      url: data.data.miniappUrl,
                    });
                  }
                });
            }}
          />
        </View>
      ))}
    </View>
  );
}

function MiniAppWebViewScreen({ route }: any) {
  const { url } = route.params;
  return <MiniAppWebView url={url} />;
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20 },
  buttonWrapper: { marginVertical: 10 },
});

export default function App() {
  const [token, setToken] = useState<string | null>(null);
  const [uuid, setUuid] = useState<string | null>(null);

  if (!token || !uuid) {
    return <LoginScreen onLoginSuccess={(token: string, uuid: string) => {
      setToken(token);
      setUuid(uuid);
    }} />;
  }

  return <MiniAppsTabs token={token} uuid={uuid} />;
}

export function MiniAppsTabs({ token, uuid }: { token: string, uuid: string }) {
  return (
      <Stack.Navigator>
        <Stack.Screen
          name="MiniAppsList"
          component={MiniAppsList}
          initialParams={{ uuid }}
          options={{ title: "Danh sách Mini App" }}
        />
        <Stack.Screen
          name="MiniAppWebViewScreen"
          component={MiniAppWebViewScreen}
          options={{ title: "Mini App" }}
        />
      </Stack.Navigator>
  );
}
