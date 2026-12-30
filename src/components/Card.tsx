import { Task } from "@/constants/data";
import { toggleTask } from "@/hooks/useTasks";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Checkbox } from "expo-checkbox";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

const Card = ({ task }: { task: Task }) => {
  const router = useRouter();

  const openDetails = () => {
    router.push({
      pathname: "/page2",
      params: { id: task.id },
    });
  };

  return (
    <Pressable
      onPress={openDetails}
      style={({ pressed }) => [styles.card, pressed && { opacity: 0.85 }]}
    >
      <View
        style={[
          styles.line,
          { backgroundColor: task.statos ? "#22C55E" : "#8B5CF6" },
        ]}
      />

      <View style={styles.content}>
        <View style={styles.header}>
          <View style={{ flex: 1 }}>
            <Text style={[styles.title, task.statos && styles.completed]}>
              {task.tasktitle}
            </Text>

            <View
              style={[
                styles.badge,
                {
                  backgroundColor: task.statos ? "#DCFCE7" : "#F3E8FF",
                },
              ]}
            >
              <Text
                style={{
                  fontSize: 11,
                  fontWeight: "700",
                  color: task.statos ? "#15803D" : "#7C3AED",
                }}
              >
                {task.statos ? "Completed" : "In Progress"}
              </Text>
            </View>
          </View>

          <Pressable
            onPress={() => toggleTask(task.id)}
            hitSlop={12}
            style={styles.check}
          >
            <Checkbox
              value={task.statos}
              onValueChange={() => toggleTask(task.id)}
              color={task.statos ? "#22C55E" : "#8B5CF6"}
            />
          </Pressable>
        </View>

        <View style={styles.divider} />

        <View style={styles.detail}>
          <Ionicons name="location-outline" size={19} color="#8B5CF6" />
          <Text style={styles.detailText}>{task.location}</Text>
        </View>

        <View style={styles.detail}>
          <Ionicons name="calendar-outline" size={19} color="#8B5CF6" />
          <Text style={styles.detailText}>{task.date}</Text>
        </View>

        <View style={styles.detail}>
          <Ionicons name="time-outline" size={19} color="#8B5CF6" />
          <Text style={styles.detailText}>{task.time}</Text>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>View task details</Text>
          <Ionicons name="arrow-forward-circle" size={24} color="#8B5CF6" />
        </View>
      </View>
    </Pressable>
  );
};

export default Card;

const styles = StyleSheet.create({
  card: {
    width: "92%",
    alignSelf: "center",
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    overflow: "hidden",
    marginVertical: 9,
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.07,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },
  line: {
    width: 5,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
  },
  title: {
    fontSize: 19,
    fontWeight: "800",
    color: "#25213A",
    marginBottom: 8,
  },
  completed: {
    textDecorationLine: "line-through",
    color: "#9CA3AF",
  },
  badge: {
    alignSelf: "flex-start",
    paddingHorizontal: 11,
    paddingVertical: 5,
    borderRadius: 20,
  },
  check: {
    padding: 8,
    marginLeft: 10,
  },
  divider: {
    height: 1,
    backgroundColor: "#F0EDF5",
    marginVertical: 13,
  },
  detail: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginVertical: 5,
  },
  detailText: {
    color: "#666477",
    fontSize: 13,
    flex: 1,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 13,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: "#F0EDF5",
  },
  footerText: {
    color: "#9995A8",
    fontSize: 12,
    fontWeight: "600",
  },
});
