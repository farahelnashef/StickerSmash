import Feather from "@expo/vector-icons/Feather";

import {
    useLocalSearchParams,
    useRouter,
} from "expo-router";

import {
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

export default function Profile() {
  const router = useRouter();

  const { email } = useLocalSearchParams<{
    email?: string;
  }>();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        My Profile
      </Text>

      <View style={styles.card}>
        <View style={styles.avatar}>
          <Feather
            name="user"
            size={45}
            color="#FFFFFF"
          />
        </View>

        <Text style={styles.name}>
          Taskly User
        </Text>

        <Text style={styles.email}>
          {email || "No email available"}
        </Text>
      </View>

      <View style={styles.menu}>
        <View style={styles.item}>
          <Feather
            name="user"
            size={21}
            color="#7657F5"
          />

          <Text style={styles.itemText}>
            My Account
          </Text>
        </View>

        <View style={styles.item}>
          <Feather
            name="settings"
            size={21}
            color="#7657F5"
          />

          <Text style={styles.itemText}>
            Settings
          </Text>
        </View>
      </View>

      <TouchableOpacity
        style={styles.logout}
        onPress={() => router.replace("/login")}
      >
        <Feather
          name="log-out"
          size={20}
          color="#FFFFFF"
        />

        <Text style={styles.logoutText}>
          Logout
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.back}
        onPress={() => router.back()}
      >
        <Text style={styles.backText}>
          Back to Tasks
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F6F5FA",
    padding: 23,
    paddingTop: 65,
  },

  title: {
    fontSize: 30,
    fontWeight: "900",
    color: "#25213A",
    marginBottom: 25,
  },

  card: {
    backgroundColor: "#FFFFFF",
    padding: 30,
    borderRadius: 22,
    alignItems: "center",
  },

  avatar: {
    width: 85,
    height: 85,
    borderRadius: 28,
    backgroundColor: "#8B5CF6",
    justifyContent: "center",
    alignItems: "center",
  },

  name: {
    fontSize: 22,
    fontWeight: "900",
    marginTop: 15,
    color: "#25213A",
  },

  email: {
    color: "#9995A8",
    marginTop: 7,
  },

  menu: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 20,
    marginTop: 22,
  },

  item: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
    paddingVertical: 13,
  },

  itemText: {
    fontSize: 15,
    fontWeight: "700",
    color: "#39314D",
  },

  logout: {
    flexDirection: "row",
    backgroundColor: "#EF4444",
    padding: 17,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
    marginTop: 25,
  },

  logoutText: {
    color: "#FFFFFF",
    fontWeight: "800",
  },

  back: {
    alignItems: "center",
    marginTop: 20,
    padding: 12,
  },

  backText: {
    color: "#7657F5",
    fontWeight: "800",
  },
});