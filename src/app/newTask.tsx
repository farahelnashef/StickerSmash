
import { addTask, useTasks } from "@/hooks/useTasks";
import Feather from "@expo/vector-icons/Feather";
import DateTimePicker, {
  DateTimePickerEvent,
} from "@react-native-community/datetimepicker";
import { useRouter } from "expo-router";
import { useState } from "react";

import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function NewTask() {
  const router = useRouter();
  const { loading } = useTasks();

  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");

  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedTime, setSelectedTime] = useState(new Date());

  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);

  // Format date
  const formatDate = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };

  // Format time
  const formatTime = (date: Date) => {
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");

    return `${hours}:${minutes}`;
  };

  // Handle mobile date
  const handleDateChange = (
    event: DateTimePickerEvent,
    date?: Date
  ) => {
    if (event.type === "set" && date) {
      setSelectedDate(date);
    }

    if (Platform.OS === "android") {
      setShowDatePicker(false);
    }
  };

  // Handle mobile time
  const handleTimeChange = (
    event: DateTimePickerEvent,
    date?: Date
  ) => {
    if (event.type === "set" && date) {
      setSelectedTime(date);
    }

    if (Platform.OS === "android") {
      setShowTimePicker(false);
    }
  };

  // Handle web date
  const handleWebDateChange = (value: string) => {
    if (!value) return;

    const [year, month, day] = value.split("-").map(Number);

    const newDate = new Date(
      selectedDate.getFullYear(),
      month - 1,
      day
    );

    newDate.setFullYear(year);

    setSelectedDate(newDate);
  };

  // Handle web time
  const handleWebTimeChange = (value: string) => {
    if (!value) return;

    const [hours, minutes] = value.split(":").map(Number);

    const newTime = new Date(selectedTime);
    newTime.setHours(hours, minutes, 0, 0);

    setSelectedTime(newTime);
  };

  // Add task
  const handleAddTask = () => {
    if (!title.trim()) {
      Alert.alert("Missing title", "Please enter a task title.");
      return;
    }

    if (loading) {
      Alert.alert("Please wait", "Tasks are still loading.");
      return;
    }

    try {
      addTask({
        tasktitle: title.trim(),
        location: location.trim(),
        date: formatDate(selectedDate),
        time: formatTime(selectedTime),
        statos: false,
        image:
          "https://fossbytes.com/wp-content/uploads/2024/10/Google-tasks-logo.png",
      });

      router.replace("/");
    } catch (error) {
      Alert.alert("Error", "Could not add the task.");
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Back */}
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Feather name="arrow-left" size={22} color="#6C4CF1" />
          <Text style={styles.backText}>Back</Text>
        </TouchableOpacity>

        {/* Heading */}
        <Text style={styles.heading}>Create New Task</Text>

        <Text style={styles.subtitle}>
          Add a new task to your daily plan.
        </Text>

        {/* Title */}
        <Text style={styles.label}>Task title</Text>

        <TextInput
          style={styles.input}
          placeholder="What do you need to do?"
          placeholderTextColor="#A6A3B2"
          value={title}
          onChangeText={setTitle}
        />

        {/* Location */}
        <Text style={styles.label}>Location</Text>

        <TextInput
          style={styles.input}
          placeholder="Where will you do it? (Optional)"
          placeholderTextColor="#A6A3B2"
          value={location}
          onChangeText={setLocation}
        />

        {/* DATE */}
        <Text style={styles.label}>Select Date</Text>

        {Platform.OS === "web" ? (
          <View style={styles.pickerButton}>
            <Feather
              name="calendar"
              size={22}
              color="#7657F5"
            />

            <input
              type="date"
              value={formatDate(selectedDate)}
              min={formatDate(new Date())}
              onChange={(event) =>
                handleWebDateChange(event.target.value)
              }
              style={{
                flex: 1,
                border: "none",
                outline: "none",
                backgroundColor: "transparent",
                color: "#302A43",
                fontSize: "15px",
                fontWeight: "600",
                padding: "8px",
                cursor: "pointer",
                width: "100%",
              }}
            />
          </View>
        ) : (
          <>
            <TouchableOpacity
              style={styles.pickerButton}
              onPress={() => {
                setShowDatePicker(true);
                setShowTimePicker(false);
              }}
            >
              <Feather
                name="calendar"
                size={22}
                color="#7657F5"
              />

              <Text style={styles.pickerText}>
                {formatDate(selectedDate)}
              </Text>

              <Feather
                name="chevron-down"
                size={20}
                color="#8B8799"
              />
            </TouchableOpacity>

            {showDatePicker && (
              <DateTimePicker
                value={selectedDate}
                mode="date"
                display="default"
                minimumDate={new Date()}
                onChange={handleDateChange}
              />
            )}
          </>
        )}

        {/* TIME */}
        <Text style={styles.label}>Select Time</Text>

        {Platform.OS === "web" ? (
          <View style={styles.pickerButton}>
            <Feather
              name="clock"
              size={22}
              color="#7657F5"
            />

            <input
              type="time"
              value={formatTime(selectedTime)}
              onChange={(event) =>
                handleWebTimeChange(event.target.value)
              }
              style={{
                flex: 1,
                border: "none",
                outline: "none",
                backgroundColor: "transparent",
                color: "#302A43",
                fontSize: "15px",
                fontWeight: "600",
                padding: "8px",
                cursor: "pointer",
                width: "100%",
              }}
            />
          </View>
        ) : (
          <>
            <TouchableOpacity
              style={styles.pickerButton}
              onPress={() => {
                setShowTimePicker(true);
                setShowDatePicker(false);
              }}
            >
              <Feather
                name="clock"
                size={22}
                color="#7657F5"
              />

              <Text style={styles.pickerText}>
                {formatTime(selectedTime)}
              </Text>

              <Feather
                name="chevron-down"
                size={20}
                color="#8B8799"
              />
            </TouchableOpacity>

            {showTimePicker && (
              <DateTimePicker
                value={selectedTime}
                mode="time"
                display="default"
                is24Hour={true}
                onChange={handleTimeChange}
              />
            )}
          </>
        )}

        {/* Add Task */}
        <TouchableOpacity
          style={[
            styles.addButton,
            loading && styles.disabledButton,
          ]}
          onPress={handleAddTask}
          disabled={loading}
        >
          <Feather name="plus" size={21} color="#FFFFFF" />

          <Text style={styles.addButtonText}>
            {loading ? "Loading..." : "Add Task"}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F7FC",
  },

  content: {
    padding: 24,
    paddingTop: 55,
    paddingBottom: 45,
  },

  backButton: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 30,
  },

  backText: {
    color: "#6C4CF1",
    fontSize: 16,
    fontWeight: "600",
    marginLeft: 8,
  },

  heading: {
    fontSize: 29,
    fontWeight: "800",
    color: "#211B35",
  },

  subtitle: {
    fontSize: 15,
    color: "#9994A8",
    marginTop: 8,
    marginBottom: 30,
  },

  label: {
    color: "#302A43",
    fontSize: 15,
    fontWeight: "700",
    marginBottom: 10,
    marginTop: 18,
  },

  input: {
    height: 56,
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    paddingHorizontal: 17,
    fontSize: 15,
    color: "#282239",
    borderWidth: 1,
    borderColor: "#ECE9F5",
  },

  pickerButton: {
    minHeight: 58,
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "#ECE9F5",
    paddingHorizontal: 17,
    flexDirection: "row",
    alignItems: "center",
    gap: 13,
  },

  pickerText: {
    flex: 1,
    color: "#302A43",
    fontSize: 15,
    fontWeight: "600",
  },

  addButton: {
    height: 58,
    backgroundColor: "#7657F5",
    borderRadius: 17,
    marginTop: 35,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
    elevation: 4,
  },

  addButtonText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "800",
  },

  disabledButton: {
    opacity: 0.5,
  },
});
