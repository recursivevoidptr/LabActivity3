import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";

export default function App() {
  const [item, setItem] = useState("");
  const [list, setList] = useState<string[]>([]);

  const handleAddItem = () => {
    if (item.trim() === "") return;
    setList([...list, item]);
    setItem("");
  };

  return (
    <LinearGradient
      colors={["#86A785", "#ffffff"]}
      start={{ x: 0.5, y: 0 }}
      end={{ x: 0.5, y: 1 }}
      style={styles.container}
    >
      <StatusBar barStyle="dark-content" />

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.innerContainer}
      >
        <View style={styles.header}>
          <Text style={styles.logo}>TODO</Text>
        </View>

        <Text style={styles.description}>
          get your sh8 done bro
        </Text>

        <View style={styles.inputContainer}>
          <TextInput
            placeholder="Enter Item"
            placeholderTextColor="#999"
            style={styles.input}
            value={item}
            onChangeText={setItem}
          />
          <TouchableOpacity onPress={handleAddItem} style={styles.button}>
            <Ionicons name="add" size={22} color="white" />
          </TouchableOpacity>
        </View>


        <FlatList
          data={list}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item }) => (
            <View style={styles.listItem}>
              <Ionicons name="ellipse" size={8} color="#000" />
              <Text style={styles.listText}>{item}</Text>
            </View>
          )}
          ListEmptyComponent={
            <Text style={styles.emptyText}>Your list is empty!</Text>
          }
          style={{ marginTop: 20 }}
          showsVerticalScrollIndicator={false}
        />
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  innerContainer: {
    flex: 1,
    alignItems: "center",
    paddingTop: 80,
    paddingHorizontal: 24,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 10,
  },
  logo: {
    fontSize: 24,
    fontWeight: "800",
    color: "black",
    letterSpacing: 1,
  },
  description: {
    fontSize: 14,
    color: "#333",
    textAlign: "center",
    marginBottom: 20,
  },
  inputContainer: {
    flexDirection: "row",
    width: "100%",
    backgroundColor: "white",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.2)",
    paddingHorizontal: 12,
    alignItems: "center",
  },
  input: {
    flex: 1,
    paddingVertical: 10,
    fontSize: 16,
    color: "#000",
  },
  button: {
    backgroundColor: "black",
    borderRadius: 12,
    padding: 8,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 6,
  },
  listItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "white",
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 14,
    marginBottom: 8,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  listText: {
    fontSize: 16,
    color: "#000",
  },
  emptyText: {
    marginTop: 40,
    color: "#777",
    fontSize: 14,
    textAlign: "center",
  },
});
