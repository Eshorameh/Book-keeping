import { View, Text, TextInput, TouchableOpacity, ActivityIndicator, KeyboardAvoidingView, Platform} from "react-native";
import styles from "../../assets/styles/signup.styles";
import { Image } from "expo-image";
import { useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import COLORS from "../../constants/colors";
import { Link } from "expo-router";
import { useRoute } from expo
export default function Signup()
{
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSignup = () => {};
    return(
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <View style={styles.container}>
            <View style={styles.card}>
                {/* HEADER */}
                <View style={styles.header}>
                    <Text style={styles.title}>BRAINIACS</Text>
                    <Text style={styles.subtitle}>Share your favourite reads.</Text>
                </View>
                
                <View style={styles.formContainer}>
                    {/* USERNAME INPUT */}
                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Username</Text>
                        <View style={styles.inputContainer}>
                            <Ionicons
                                name="person-outline"
                                size={20}
                                color={COLORS.primary}
                                style={styles.inputIcon}
                                />
                            <TextInput
                            style={styles.input}
                            placeholder="Enter your username"
                            placeholderTextColor={COLORS.placeholderText}
                            value={username}
                            onChangeText={setUsername}
                            />
                        </View>
                    </View>

                    {/* EMAIL INPUT */}
                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Email</Text>
                        <View style={styles.inputContainer}>
                            <Ionicons
                                name="mail-outline"
                                size={20}
                                color={COLORS.primary}
                                style={styles.inputIcon}
                            />
                            <TextInput
                                style={styles.input}
                                placeholder="johndoe@gmail.com"
                                placeholderTextColor={COLORS.placeholderText}
                                keyboardType="email-address"
                                autoCapitalize="none"
                                onChangeText={setEmail}
                                value={email}
                            />
                        </View>
                    </View>

                    {/* PASSWORD INPUT */}
                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Password</Text>
                        <View style={styles.inputContainer}>
                            <Ionicons
                                name="lock-closed-outline"
                                size={20}
                                color={COLORS.primary}
                                style={styles.inputIcon}
                            />
                                                    <TextInput
                            style={styles.input}
                            placeholder="Enter your password"
                            placeholderTextColor={COLORS.gray}
                            secureTextEntry={!showPassword}
                            onChangeText={setPassword}
                            value={password}
                            />

                            <TouchableOpacity
                                onPress={() => setShowPassword(!showPassword)}
                                style={styles.eyeIcon}
                            >
                                <Ionicons
                                    name={showPassword ? "eye-off-outline" : "eye-outline"}
                                    size={20}
                                    color={COLORS.primary}
                                />
                            </TouchableOpacity>
                        </View>
                    </View>
                
                    {/* SIGNUP BUTTON */}
                    <TouchableOpacity
                    style={styles.button}
                    onPress={handleSignup}
                    disabled={loading}
                    >
                    {loading ? (
                        <ActivityIndicator size="small" color="#fff" />
                    ) : (
                        <Text style={styles.buttonText}>Sign Up</Text>
                    )}
                    </TouchableOpacity>
                    {/* Footer */}
                    <View style={styles.footer}>
                        <Text style={styles.footerText}>Already have an account?</Text>
                        <TouchableOpacity onPress={() => router.push("/(auth)")}>
                            <Text style={styles.link}>Login</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </View>
      </KeyboardAvoidingView>
    )
}