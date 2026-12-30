
import { useRouter } from "expo-router";
import { useState } from "react";

import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import Feather from "@expo/vector-icons/Feather";

export default function index() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [generalError, setGeneralError] = useState("");

  const handleLogin = () => {
    let valid = true;

    setEmailError("");
    setPasswordError("");
    setGeneralError("");

    // Email validation

    if (!email.trim()) {
      setEmailError("Email is required");
      valid = false;
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    ) {
      setEmailError("Please enter a valid email address");
      valid = false;
    }

    // Password validation

    if (!password.trim()) {
      setPasswordError("Password is required");
      valid = false;
    } else if (password.length < 4) {
      setPasswordError(
        "Password must contain at least 4 characters"
      );
      valid = false;
    }

    if (!valid) {
      return;
    }

    // Login success (demo only)

    setLoading(true);

    setTimeout(() => {
      setLoading(false);

      router.replace({
        pathname: "/home",
        params: {
          email: email.trim(),
        },
      });
    }, 800);
  };

  return (
    <KeyboardAvoidingView
      style={styles.keyboard}
      behavior={
        Platform.OS === "ios" ? "padding" : undefined
      }
    >
      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.container}>

          {/* Logo */}

          <View style={styles.logoContainer}>
            <View style={styles.logo}>
              <Feather
                name="check-square"
                size={38}
                color="#FFFFFF"
              />
            </View>

            <Text style={styles.logoText}>
              Taskly
            </Text>
          </View>

          {/* Welcome */}

          <View style={styles.heading}>
            <Text style={styles.title}>
              Welcome Back!
            </Text>

            <Text style={styles.subtitle}>
              Login to continue managing your tasks
            </Text>
          </View>

          {/* Login Card */}

          <View style={styles.card}>

            <Text style={styles.cardTitle}>
              Sign In
            </Text>

            <Text style={styles.cardSubtitle}>
              Enter your details below
            </Text>

            {/* General Error */}

            {generalError !== "" && (
              <View style={styles.generalError}>
                <Feather
                  name="alert-circle"
                  size={19}
                  color="#DC2626"
                />

                <Text style={styles.generalErrorText}>
                  {generalError}
                </Text>
              </View>
            )}

            {/* Email */}

            <Text style={styles.label}>
              Email Address
            </Text>

            <View
              style={[
                styles.inputContainer,
                emailError ? styles.inputError : null,
              ]}
            >
              <Feather
                name="mail"
                size={20}
                color="#9B8FB5"
              />

              <TextInput
                style={styles.input}
                placeholder="example@email.com"
                placeholderTextColor="#B7B0C5"
                value={email}
                onChangeText={(value) => {
                  setEmail(value);
                  setEmailError("");
                  setGeneralError("");
                }}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
              />
            </View>

            {emailError !== "" && (
              <View style={styles.errorRow}>
                <Feather
                  name="alert-circle"
                  size={14}
                  color="#DC2626"
                />

                <Text style={styles.errorText}>
                  {emailError}
                </Text>
              </View>
            )}

            {/* Password */}

            <Text style={styles.label}>
              Password
            </Text>

            <View
              style={[
                styles.inputContainer,
                passwordError ? styles.inputError : null,
              ]}
            >
              <Feather
                name="lock"
                size={20}
                color="#9B8FB5"
              />

              <TextInput
                style={styles.input}
                placeholder="Enter your password"
                placeholderTextColor="#B7B0C5"
                value={password}
                onChangeText={(value) => {
                  setPassword(value);
                  setPasswordError("");
                  setGeneralError("");
                }}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
              />

              <TouchableOpacity
                onPress={() =>
                  setShowPassword(!showPassword)
                }
              >
                <Feather
                  name={
                    showPassword ? "eye-off" : "eye"
                  }
                  size={20}
                  color="#9B8FB5"
                />
              </TouchableOpacity>
            </View>

            {passwordError !== "" && (
              <View style={styles.errorRow}>
                <Feather
                  name="alert-circle"
                  size={14}
                  color="#DC2626"
                />

                <Text style={styles.errorText}>
                  {passwordError}
                </Text>
              </View>
            )}

            {/* Forgot Password */}

            <TouchableOpacity
              style={styles.forgotButton}
              onPress={() =>
                setGeneralError(
                  "Please contact support to reset your password."
                )
              }
            >
              <Text style={styles.forgotText}>
                Forgot Password?
              </Text>
            </TouchableOpacity>

            {/* Login Button */}

            <TouchableOpacity
              style={[
                styles.loginButton,
                loading && styles.disabledButton,
              ]}
              onPress={handleLogin}
              disabled={loading}
              activeOpacity={0.85}
            >
              {loading ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <>
                  <Text style={styles.loginButtonText}>
                    Login
                  </Text>

                  <Feather
                    name="arrow-right"
                    size={20}
                    color="#FFFFFF"
                  />
                </>
              )}
            </TouchableOpacity>

            {/* Footer */}

            <View style={styles.footer}>
              <Text style={styles.footerText}>
                Your productivity starts here.
              </Text>
            </View>

          </View>

          {/* Bottom */}

          <Text style={styles.bottomText}>
            © 2026 Taskly. All rights reserved.
          </Text>

        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  keyboard: {
    flex: 1,
    backgroundColor: "#F6F3FF",
  },

  scroll: {
    flexGrow: 1,
    justifyContent: "center",
  },

  container: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
    paddingVertical: 35,
  },

  logoContainer: {
    alignItems: "center",
    marginBottom: 30,
  },

  logo: {
    width: 75,
    height: 75,
    backgroundColor: "#7657F5",
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    elevation: 8,
    shadowColor: "#7657F5",
    shadowOpacity: 0.3,
    shadowRadius: 12,
    shadowOffset: {
      width: 0,
      height: 5,
    },
  },

  logoText: {
    fontSize: 27,
    fontWeight: "900",
    color: "#29213D",
    marginTop: 12,
    letterSpacing: 1,
  },

  heading: {
    alignItems: "center",
    marginBottom: 28,
  },

  title: {
    fontSize: 31,
    fontWeight: "900",
    color: "#29213D",
  },

  subtitle: {
    fontSize: 13,
    color: "#9992AA",
    marginTop: 9,
    textAlign: "center",
  },

  card: {
    backgroundColor: "#FFFFFF",
    padding: 23,
    borderRadius: 25,
    elevation: 5,
    shadowColor: "#29213D",
    shadowOpacity: 0.07,
    shadowRadius: 15,
    shadowOffset: {
      width: 0,
      height: 5,
    },
  },

  cardTitle: {
    fontSize: 23,
    fontWeight: "900",
    color: "#29213D",
  },

  cardSubtitle: {
    fontSize: 13,
    color: "#A29BAF",
    marginTop: 5,
    marginBottom: 25,
  },

  label: {
    fontSize: 13,
    fontWeight: "800",
    color: "#39314D",
    marginBottom: 9,
    marginTop: 12,
  },

  inputContainer: {
    height: 57,
    borderWidth: 1,
    borderColor: "#EAE5F3",
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    backgroundColor: "#FCFBFF",
    gap: 12,
  },

  inputError: {
    borderColor: "#EF4444",
    backgroundColor: "#FFF8F8",
  },

  input: {
    flex: 1,
    fontSize: 14,
    color: "#29213D",
  },

  errorRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginTop: 7,
  },

  errorText: {
    color: "#DC2626",
    fontSize: 12,
    fontWeight: "600",
    flex: 1,
  },

  generalError: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FEF2F2",
    borderRadius: 12,
    padding: 12,
    gap: 9,
    marginBottom: 12,
  },

  generalErrorText: {
    color: "#DC2626",
    fontSize: 12,
    fontWeight: "700",
    flex: 1,
  },

  forgotButton: {
    alignSelf: "flex-end",
    marginTop: 15,
    marginBottom: 22,
  },

  forgotText: {
    color: "#7657F5",
    fontWeight: "800",
    fontSize: 12,
  },

  loginButton: {
    height: 57,
    backgroundColor: "#7657F5",
    borderRadius: 15,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
    elevation: 4,
    shadowColor: "#7657F5",
    shadowOpacity: 0.3,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 4,
    },
  },

  disabledButton: {
    opacity: 0.7,
  },

  loginButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "900",
  },

  footer: {
    alignItems: "center",
    marginTop: 23,
  },

  footerText: {
    fontSize: 12,
    color: "#A29BAF",
  },

  bottomText: {
    textAlign: "center",
    fontSize: 11,
    color: "#AAA3B8",
    marginTop: 30,
  },
});