import React, { useEffect, useState } from "react";
import { View, StyleSheet, Text } from "react-native";
import NetInfo from "@react-native-community/netinfo";
import { WebView } from "react-native-webview";
import Svg, { Circle, Path, Line } from "react-native-svg";

function NoInternetIcon() {
  return (
    <Svg width={220} height={220} viewBox="0 0 220 220">
      <Circle cx="110" cy="110" r="95" fill="#F3F4F6" />

      <Path
        d="M55 90C70 75 90 67 110 67C130 67 150 75 165 90"
        stroke="#2563EB"
        strokeWidth="8"
        strokeLinecap="round"
        fill="none"
      />

      <Path
        d="M73 110C84 99 97 94 110 94C123 94 136 99 147 110"
        stroke="#2563EB"
        strokeWidth="8"
        strokeLinecap="round"
        fill="none"
      />

      <Path
        d="M94 132C99 127 104 125 110 125C116 125 121 127 126 132"
        stroke="#2563EB"
        strokeWidth="8"
        strokeLinecap="round"
        fill="none"
      />

      <Circle cx="110" cy="150" r="7" fill="#2563EB" />

      <Line
        x1="55"
        y1="55"
        x2="165"
        y2="165"
        stroke="#EF4444"
        strokeWidth="10"
        strokeLinecap="round"
      />
    </Svg>
  );
}

export default function Index() {
  const [connected, setConnected] = useState(true);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      setConnected(
        state.isConnected === true && state.isInternetReachable !== false,
      );
    });

    return unsubscribe;
  }, []);

  if (!connected) {
    return (
      <View style={styles.container}>
        <NoInternetIcon />
        <Text style={styles.text}>No Internet Connection</Text>
      </View>
    );
  }

  return (
    <WebView
      source={{ uri: "https://online-learning-lake.vercel.app/" }}
      startInLoadingState={true}
      style={styles.webview}
    />
  );
}

const styles = StyleSheet.create({
  webview: {
    flex: 1,
  },
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 20,
  },
  text: {
    marginTop: 20,
    fontSize: 18,
    fontWeight: "600",
    color: "#374151",
  },
});
