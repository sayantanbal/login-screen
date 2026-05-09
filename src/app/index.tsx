import { AntDesign, Feather, FontAwesome } from "@expo/vector-icons";
import { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  const [email, setEmail] = useState("");
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.logoWrap}>
          <View style={styles.logoDot} />
          <View style={[styles.logoDot, styles.logoDotTop]} />
          <View style={[styles.logoDot, styles.logoDotBottom]} />
          <View style={[styles.logoDot, styles.logoDotLeft]} />
          <View style={[styles.logoDot, styles.logoDotRight]} />
        </View>

        <Text style={styles.title}>Sign In</Text>
        <Text style={styles.subtitle}>
          Let’s experience the joy of telecare AI.
        </Text>

        <View style={styles.form}>
          <Text style={styles.label}>Email Address</Text>
          <View style={[styles.inputWrap, styles.inputWrapActive]}>
            <Feather name="mail" size={18} color={COLORS.icon} />
            <TextInput
              placeholder="<your_mail_id>@<provider>"
              placeholderTextColor={COLORS.placeholder}
              value={email}
              onChangeText={setEmail}
              autoFocus
              caretHidden={false}
              style={styles.input}
            />
          </View>

          <Text style={[styles.label, styles.labelSpacing]}>Password</Text>
          <View style={styles.inputWrap}>
            <Feather name="lock" size={18} color={COLORS.icon} />
            <TextInput
              placeholder="Enter your password..."
              placeholderTextColor={COLORS.placeholder}
              secureTextEntry={!isPasswordVisible}
              style={styles.input}
            />
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => setIsPasswordVisible((prev) => !prev)}
            >
              <Feather
                name={isPasswordVisible ? "eye" : "eye-off"}
                size={18}
                color={COLORS.iconMuted}
              />
            </TouchableOpacity>
          </View>

          <TouchableOpacity activeOpacity={0.85} style={styles.primaryButton}>
            <Text style={styles.primaryButtonText}>Sign In</Text>
            <Feather name="arrow-right" size={18} color={COLORS.white} />
          </TouchableOpacity>

          <View style={styles.socialRow}>
            <TouchableOpacity activeOpacity={0.8} style={styles.socialButton}>
              <FontAwesome name="facebook" size={18} color={COLORS.iconDark} />
            </TouchableOpacity>
            <TouchableOpacity activeOpacity={0.8} style={styles.socialButton}>
              <AntDesign name="google" size={18} color={COLORS.iconDark} />
            </TouchableOpacity>
            <TouchableOpacity activeOpacity={0.8} style={styles.socialButton}>
              <AntDesign name="instagram" size={18} color={COLORS.iconDark} />
            </TouchableOpacity>
          </View>

          <Text style={styles.footerText}>
            Don’t have an account?{" "}
            <Text style={styles.footerLink}>Sign Up.</Text>
          </Text>
          <Text style={styles.footerLink}>Forgot your password?</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const COLORS = {
  background: "#F6F7F2",
  title: "#333333",
  subtitle: "#9AA19B",
  label: "#2E2E2E",
  placeholder: "#9BA3A1",
  border: "#E3E7E0",
  borderActive: "#7FCB3B",
  icon: "#7FCB3B",
  iconMuted: "#B3BAB6",
  iconDark: "#2E2E2E",
  button: "#7FCB3B",
  white: "#FFFFFF",
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  container: {
    flexGrow: 1,
    alignItems: "center",
    paddingHorizontal: 24,
    paddingTop: 32,
    paddingBottom: 24,
  },
  logoWrap: {
    width: 52,
    height: 52,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
  },
  logoDot: {
    position: "absolute",
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: COLORS.button,
  },
  logoDotTop: {
    transform: [{ translateY: -14 }],
  },
  logoDotBottom: {
    transform: [{ translateY: 14 }],
  },
  logoDotLeft: {
    transform: [{ translateX: -14 }],
  },
  logoDotRight: {
    transform: [{ translateX: 14 }],
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: COLORS.title,
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 13,
    color: COLORS.subtitle,
    textAlign: "center",
    marginBottom: 28,
  },
  form: {
    width: "100%",
  },
  label: {
    fontSize: 12,
    color: COLORS.label,
    fontWeight: "600",
    marginBottom: 8,
  },
  labelSpacing: {
    marginTop: 14,
  },
  inputWrap: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    paddingHorizontal: 14,
    height: 48,
    borderRadius: 14,
  },
  inputWrapActive: {
    borderColor: COLORS.borderActive,
    shadowColor: COLORS.borderActive,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 2,
  },
  input: {
    flex: 1,
    marginLeft: 10,
    marginRight: 10,
    color: COLORS.title,
    fontSize: 13,
  },
  primaryButton: {
    marginTop: 22,
    height: 48,
    borderRadius: 16,
    backgroundColor: COLORS.button,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  primaryButtonText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: "700",
  },
  socialRow: {
    marginTop: 18,
    flexDirection: "row",
    justifyContent: "center",
    gap: 12,
  },
  socialButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    alignItems: "center",
    justifyContent: "center",
  },
  footerText: {
    marginTop: 18,
    textAlign: "center",
    color: COLORS.subtitle,
    fontSize: 12,
  },
  footerLink: {
    color: COLORS.button,
    fontWeight: "600",
    textAlign: "center",
    marginTop: 6,
    fontSize: 12,
  },
});
