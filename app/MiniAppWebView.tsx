import React, { useState } from "react";
import { View, ActivityIndicator, Modal, Text, Button } from "react-native";
import { WebView } from "react-native-webview";

type Props = {
  url: string;
};

export default function MiniAppWebView({ url }: Props) {
  const [modalVisible, setModalVisible] = useState(false);
  const [modalMessage, setModalMessage] = useState("");

  const handleMessage = (event: any) => {
    const message = event.nativeEvent.data;
    console.log("Message from mini app:", message);
    print();

    setModalMessage(message);
    setModalVisible(true);
  };

  return (
    <View style={{ flex: 1 }}>
      <WebView
        source={{ uri: url }}
        startInLoadingState
        renderLoading={() => <ActivityIndicator size="large" />}
        onMessage={handleMessage}
      />

      <Modal visible={modalVisible} transparent animationType="slide">
        <View
          style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: "rgba(0,0,0,0.5)",
          }}
        >
          <View style={{ backgroundColor: "white", padding: 20, borderRadius: 10 }}>
            <Text>{modalMessage}</Text>
            <Button title="Đóng" onPress={() => setModalVisible(false)} />
          </View>
        </View>
      </Modal>
    </View>
  );
}
