
import { deleteTask, toggleTask, useTasks } from "@/hooks/useTasks";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";

import {
  ActivityIndicator,
  Alert,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { Calendar } from "react-native-calendars";
import Ionicons from "@expo/vector-icons/Ionicons";

const Page2 = () => {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  const { tasks, loading } = useTasks();

  const [calendarVisible, setCalendarVisible] = useState(false);

  const task = tasks.find((item) => item.id === id);

  // Convert task date to calendar format YYYY-MM-DD
  const getCalendarDate = (date: string) => {
    if (!date) return "";

    // Already YYYY-MM-DD
    if (/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return date;
    }

    // DD/MM/YYYY
    const parts = date.split("/");

    if (parts.length === 3) {
      const [day, month, year] = parts;
      return `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
    }

    return "";
  };

  const confirmDelete = () => {
    Alert.alert("Delete Task", "Are you sure you want to delete this task?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => {
          if (id) deleteTask(id);
          router.replace("/");
        },
      },
    ]);
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#8B5CF6" />
      </View>
    );
  }

  if (!task) {
    return (
      <View style={styles.center}>
        <Ionicons name="alert-circle-outline" size={50} color="#8B5CF6" />
        <Text style={styles.notFound}>Task not found</Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => router.replace("/")}
        >
          <Text style={styles.buttonText}>Go Home</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const calendarDate = getCalendarDate(task.date);

  const markedDates = calendarDate
    ? {
        [calendarDate]: {
          selected: true,
          selectedColor: "#8B5CF6",
          selectedTextColor: "#FFFFFF",
        },
      }
    : {};

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.scroll}
    >
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={23} color="#FFFFFF" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Task Details</Text>

        <View style={{ width: 43 }} />
      </View>

      {/* Task Icon */}
      <View style={styles.iconContainer}>
        <Ionicons name="clipboard-outline" size={45} color="#8B5CF6" />
      </View>

      <Text style={styles.title}>{task.tasktitle}</Text>

      {/* Status */}
      <View
        style={[
          styles.status,
          {
            backgroundColor: task.statos ? "#DCFCE7" : "#F3E8FF",
          },
        ]}
      >
        <View
          style={[
            styles.statusDot,
            {
              backgroundColor: task.statos ? "#16A34A" : "#8B5CF6",
            },
          ]}
        />

        <Text
          style={{
            color: task.statos ? "#15803D" : "#7C3AED",
            fontWeight: "800",
          }}
        >
          {task.statos ? "Completed" : "In Progress"}
        </Text>
      </View>

      {/* Information */}
      <View style={styles.infoCard}>
        <Text style={styles.sectionTitle}>Information</Text>

        {/* Location */}
        <View style={styles.infoRow}>
          <View style={styles.infoIcon}>
            <Ionicons name="location-outline" size={23} color="#8B5CF6" />
          </View>

          <View style={styles.infoText}>
            <Text style={styles.label}>Location / Description</Text>
            <Text style={styles.value}>{task.location}</Text>
          </View>
        </View>

        <View style={styles.separator} />

        {/* Date - Open Calendar */}
        <TouchableOpacity
          style={styles.infoRow}
          activeOpacity={0.7}
          onPress={() => setCalendarVisible(true)}
        >
          <View style={styles.infoIcon}>
            <Ionicons name="calendar-outline" size={23} color="#8B5CF6" />
          </View>

          <View style={styles.infoText}>
            <Text style={styles.label}>Date - Open Calendar</Text>
            <Text style={styles.value}>{task.date}</Text>
          </View>

          <Ionicons
            name="chevron-forward"
            size={20}
            color="#8B5CF6"
          />
        </TouchableOpacity>

        <View style={styles.separator} />

        {/* Time */}
        <View style={styles.infoRow}>
          <View style={styles.infoIcon}>
            <Ionicons name="time-outline" size={23} color="#8B5CF6" />
          </View>

          <View style={styles.infoText}>
            <Text style={styles.label}>Time</Text>
            <Text style={styles.value}>{task.time}</Text>
          </View>
        </View>
      </View>

      {/* Calendar Modal */}
      <Modal
        visible={calendarVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setCalendarVisible(false)}
      >
        <View style={styles.modalBackground}>
          <View style={styles.calendarCard}>
            <View style={styles.calendarHeader}>
              <Text style={styles.calendarTitle}>Task Calendar</Text>

              <TouchableOpacity
                onPress={() => setCalendarVisible(false)}
                style={styles.closeButton}
              >
                <Ionicons name="close" size={23} color="#FFFFFF" />
              </TouchableOpacity>
            </View>

            {calendarDate ? (
              <Calendar
                current={calendarDate}
                markedDates={markedDates}
                theme={{
                  backgroundColor: "#FFFFFF",
                  calendarBackground: "#FFFFFF",
                  textSectionTitleColor: "#8B5CF6",
                  selectedDayBackgroundColor: "#8B5CF6",
                  selectedDayTextColor: "#FFFFFF",
                  todayTextColor: "#8B5CF6",
                  dayTextColor: "#25213A",
                  textDisabledColor: "#D1D5DB",
                  monthTextColor: "#25213A",
                  arrowColor: "#8B5CF6",
                  textMonthFontWeight: "800",
                  textDayFontWeight: "600",
                  textDayHeaderFontWeight: "700",
                }}
              />
            ) : (
              <Text style={styles.invalidDate}>
                Date format not supported. Use YYYY-MM-DD or DD/MM/YYYY.
              </Text>
            )}

            <View style={styles.selectedDateBox}>
              <Ionicons
                name="calendar"
                size={22}
                color="#8B5CF6"
              />
              <Text style={styles.selectedDateText}>
                Task date: {task.date}
              </Text>
            </View>

            <TouchableOpacity
              style={styles.doneButton}
              onPress={() => setCalendarVisible(false)}
            >
              <Text style={styles.buttonText}>Done</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Complete Task */}
      <TouchableOpacity
        style={[
          styles.completeButton,
          {
            backgroundColor: task.statos ? "#64748B" : "#16A34A",
          },
        ]}
        onPress={() => toggleTask(task.id)}
      >
        <Ionicons
          name={task.statos ? "refresh-outline" : "checkmark-circle-outline"}
          size={22}
          color="#FFFFFF"
        />

        <Text style={styles.buttonText}>
          {task.statos ? "Mark as Active" : "Complete Task"}
        </Text>
      </TouchableOpacity>

      {/* Edit */}
      <TouchableOpacity
        style={styles.editButton}
        onPress={() =>
          router.push({
            pathname: "/newTask",
            params: { id: task.id },
          })
        }
      >
        <Ionicons name="create-outline" size={22} color="#FFFFFF" />
        <Text style={styles.buttonText}>Edit Task</Text>
      </TouchableOpacity>

      {/* Delete */}
      <TouchableOpacity
        style={styles.deleteButton}
        onPress={confirmDelete}
      >
        <Ionicons name="trash-outline" size={22} color="#EF4444" />
        <Text style={styles.deleteText}>Delete Task</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

export default Page2;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F6F5FA",
  },
  scroll: {
    paddingBottom: 40,
  },
  center: {
    flex: 1,
    backgroundColor: "#F6F5FA",
    justifyContent: "center",
    alignItems: "center",
    gap: 15,
  },
  notFound: {
    fontSize: 22,
    fontWeight: "800",
    color: "#25213A",
  },
  header: {
    backgroundColor: "#8B5CF6",
    height: 110,
    paddingHorizontal: 20,
    paddingTop: 40,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  backButton: {
    width: 43,
    height: 43,
    backgroundColor: "#A78BFA",
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 19,
    fontWeight: "800",
    color: "#FFFFFF",
  },
  iconContainer: {
    width: 90,
    height: 90,
    borderRadius: 28,
    backgroundColor: "#EDE5FF",
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 35,
  },
  title: {
    fontSize: 28,
    fontWeight: "900",
    color: "#25213A",
    textAlign: "center",
    marginTop: 18,
  },
  status: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "center",
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 8,
    marginTop: 12,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 5,
  },
  infoCard: {
    backgroundColor: "#FFFFFF",
    margin: 20,
    padding: 20,
    borderRadius: 23,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: "900",
    color: "#25213A",
    marginBottom: 20,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 13,
  },
  infoIcon: {
    width: 45,
    height: 45,
    backgroundColor: "#F3E8FF",
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },
  infoText: {
    flex: 1,
  },
  label: {
    fontSize: 12,
    color: "#9995A8",
    marginBottom: 5,
  },
  value: {
    fontSize: 16,
    color: "#25213A",
    fontWeight: "700",
  },
  separator: {
    height: 1,
    backgroundColor: "#F0EDF5",
    marginVertical: 17,
  },
  completeButton: {
    height: 55,
    marginHorizontal: 20,
    borderRadius: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    marginBottom: 12,
  },
  editButton: {
    height: 55,
    marginHorizontal: 20,
    backgroundColor: "#8B5CF6",
    borderRadius: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    marginBottom: 12,
  },
  deleteButton: {
    height: 55,
    marginHorizontal: 20,
    backgroundColor: "#FEE2E2",
    borderRadius: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  button: {
    backgroundColor: "#8B5CF6",
    padding: 15,
    borderRadius: 12,
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "800",
    fontSize: 15,
  },
  deleteText: {
    color: "#EF4444",
    fontWeight: "800",
    fontSize: 15,
  },
  modalBackground: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  calendarCard: {
    width: "100%",
    backgroundColor: "#FFFFFF",
    borderRadius: 25,
    padding: 15,
    elevation: 8,
  },
  calendarHeader: {
    backgroundColor: "#8B5CF6",
    borderRadius: 15,
    padding: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  calendarTitle: {
    color: "#FFFFFF",
    fontSize: 19,
    fontWeight: "800",
  },
  closeButton: {
    width: 35,
    height: 35,
    borderRadius: 12,
    backgroundColor: "#A78BFA",
    alignItems: "center",
    justifyContent: "center",
  },
  selectedDateBox: {
    backgroundColor: "#F3E8FF",
    borderRadius: 13,
    padding: 13,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginTop: 15,
  },
  selectedDateText: {
    color: "#7C3AED",
    fontWeight: "800",
    fontSize: 14,
  },
  invalidDate: {
    padding: 20,
    color: "#EF4444",
    textAlign: "center",
  },
  doneButton: {
    height: 48,
    backgroundColor: "#8B5CF6",
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 15,
  },
});
