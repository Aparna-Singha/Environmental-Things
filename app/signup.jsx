import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ImageBackground
} from "react-native";
import { useState } from "react";
import { router } from "expo-router";

const greenImage = require("../assets/images/green.avif");

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSignup = () => {
    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    if(email == ""){
      alert("Enter your email");
      return;
    }
    if(password == ""){
      alert("Enter your password");
      return;
    }

    router.replace("/(tabs)/home");
  };

  return (
    <ImageBackground source={greenImage} style={styles.bg} resizeMode="cover">
      {/* tint overlay */}
      <View style={styles.overlay} />

      <View style={styles.container}>
        <Text style={styles.title}>Signup</Text>

        <View style={styles.card}>
          <TextInput
            placeholder="Enter your email"
            placeholderTextColor="#013a05ff"
            onChangeText={emails => setEmail(emails)}
            defaultValue={email}
            style={styles.input}
          />

          <TextInput
            placeholder="Enter your password"
            placeholderTextColor="#013a05ff"
            secureTextEntry={true}
            onChangeText={passwords => setPassword(passwords)}
            defaultValue={password}
            style={styles.input}
          />

          <TextInput
            placeholder="Confirm your password"
            placeholderTextColor="#013a05ff"
            secureTextEntry={true}
            onChangeText={confirmPasswords => setConfirmPassword(confirmPasswords)}
            defaultValue={confirmPassword}
            style={styles.input}
          />

          <TouchableOpacity style={styles.button} onPress={handleSignup}>
            <Text style={styles.buttonText}>Submit</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.bottomLink} onPress={() => router.replace("/login")}>
          Already have an account?
        </Text>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: {
    flex: 1,
    width: "100%",
    height: "100%",
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(255, 255, 255, 0.46)",
  },

  container: {
    flex: 1,
    paddingHorizontal: 25,
    justifyContent: "center",
  },

  title: {
    fontSize: 32,
    fontWeight: "700",
    color: "#013a05ff",
    textAlign: "center",
    marginBottom: 30,
  },

  card: {
    backgroundColor: "rgba(108, 162, 116, 0.25)",
    // backdropFiler:"blur(2px)",
    padding: 25,
    borderRadius: 20,

    borderWidth: 0,
    // borderColor: "rgba(254, 255, 254, 0.5)",

    shadowColor: "#ffffffff",
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 10 },
    shadowRadius: 20,
    // elevation: 10,
  },

  input: {
    backgroundColor: "rgba(255, 255, 255, 0.59)",
    paddingVertical: 14,
    paddingHorizontal: 15,
    borderRadius: 12,

    fontSize: 16,
    color: "#000000ff",

    borderWidth: 0,
    // borderColor: "rgba(253, 253, 253, 0.34)",
    marginBottom: 18,
  },

  button: {
    backgroundColor: "rgba(29, 73, 27, 1)",
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 5,

    borderWidth: 0,
    // borderColor: "rgba(255, 255, 255, 0.5)",
  },

  buttonText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#ffffffff",
  },

  bottomLink: {
    fontSize: 14,
    color: "#013a05ff",
    textAlign: "center",
    marginTop: 20,
    textDecorationLine: "underline",
  },
});