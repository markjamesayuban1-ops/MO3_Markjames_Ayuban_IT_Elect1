import React from "react";
import { View, Text, StyleSheet } from "react-native";

const ChatBubble = ({ text, isMe }) => {
  return (
    <View
      style={[
        styles.bubble,
        isMe ? styles.myBubble : styles.botBubble,
      ]}
    >
      <Text style={isMe ? styles.myText : styles.botText}>{text}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  bubble: {
    padding: 10,
    borderRadius: 15,
    marginBottom: 8,
    maxWidth: "70%",
  },
  myBubble: {
    backgroundColor: "#0078fe",
    alignSelf: "flex-end", // right side
  },
  botBubble: {
    backgroundColor: "#e5e5ea",
    alignSelf: "flex-start", // left side
  },
  myText: {
    color: "white",
    fontSize: 16,
  },
  botText: {
    color: "black",
    fontSize: 16,
  },
});

export default ChatBubble;