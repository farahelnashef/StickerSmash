import Card from "@/components/Card";
import { useTasks } from "@/hooks/useTasks";

import { useLocalSearchParams, useRouter } from "expo-router";
import { useMemo, useState } from "react";

import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import Feather from "@expo/vector-icons/Feather";

const home = () => {
  const router = useRouter();

  const { email } = useLocalSearchParams<{
    email?: string;
  }>();

  const { tasks, loading } = useTasks();

  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("All");

  const completedTasks = tasks.filter(
    (item) => item.statos
  );

  const activeTasks = tasks.filter(
    (item) => !item.statos
  );

  const goToProfile = () => {
    router.push({
      pathname: "/profile",
      params: { email: email || "" },
    });
  };

  const filteredData = useMemo(() => {
    return tasks.filter((item) => {
      const matchesSearch =
        item.tasktitle
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        item.location
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesTab =
        activeTab === "All" ||
        (activeTab === "Active" && !item.statos) ||
        (activeTab === "Completed" && item.statos);

      return matchesSearch && matchesTab;
    });
  }, [tasks, search, activeTab]);

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator
          size="large"
          color="#8B5CF6"
        />

        <Text style={styles.loadingText}>
          Loading tasks...
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}

        <View style={styles.header}>
          <View>
            <Text style={styles.smallTitle}>
              WELCOME BACK
            </Text>

            <Text style={styles.title}>
              My Tasks
            </Text>

            <Text style={styles.subtitle}>
              Organize your day, achieve more.
            </Text>
          </View>

          <TouchableOpacity
            style={styles.profile}
            onPress={goToProfile}
          >
            <Feather
              name="user"
              size={27}
              color="#FFFFFF"
            />
          </TouchableOpacity>
        </View>

        {/* Statistics */}

        <View style={styles.stats}>
          <View style={styles.statCard}>
            <View style={styles.statIcon}>
              <Feather
                name="clipboard"
                size={21}
                color="#8B5CF6"
              />
            </View>

            <Text style={styles.statNumber}>
              {tasks.length}
            </Text>

            <Text style={styles.statLabel}>
              Total Tasks
            </Text>
          </View>

          <View style={styles.statCard}>
            <View
              style={[
                styles.statIcon,
                { backgroundColor: "#DCFCE7" },
              ]}
            >
              <Feather
                name="check-circle"
                size={21}
                color="#16A34A"
              />
            </View>

            <Text style={styles.statNumber}>
              {completedTasks.length}
            </Text>

            <Text style={styles.statLabel}>
              Completed
            </Text>
          </View>

          <View style={styles.statCard}>
            <View
              style={[
                styles.statIcon,
                { backgroundColor: "#FEF3C7" },
              ]}
            >
              <Feather
                name="clock"
                size={21}
                color="#D97706"
              />
            </View>

            <Text style={styles.statNumber}>
              {activeTasks.length}
            </Text>

            <Text style={styles.statLabel}>
              Pending
            </Text>
          </View>
        </View>

        {/* Search */}

        <View style={styles.searchBox}>
          <Feather
            name="search"
            size={21}
            color="#9995A8"
          />

          <TextInput
            style={styles.searchInput}
            placeholder="Search your tasks..."
            placeholderTextColor="#AAA6B5"
            value={search}
            onChangeText={setSearch}
          />

          {search.length > 0 && (
            <TouchableOpacity
              onPress={() => setSearch("")}
            >
              <Feather
                name="x-circle"
                size={20}
                color="#9995A8"
              />
            </TouchableOpacity>
          )}
        </View>

        {/* Tasks heading */}

        <View style={styles.tasksHeader}>
          <View>
            <Text style={styles.tasksTitle}>
              Your Tasks
            </Text>

            <Text style={styles.tasksSubtitle}>
              Keep your productivity going
            </Text>
          </View>

          <TouchableOpacity
            style={styles.addButton}
            onPress={() => router.push("/newTask")}
          >
            <Feather
              name="plus"
              size={26}
              color="#FFFFFF"
            />
          </TouchableOpacity>
        </View>

        {/* Tabs */}

        <View style={styles.tabs}>
          {["All", "Active", "Completed"].map((tab) => (
            <TouchableOpacity
              key={tab}
              onPress={() => setActiveTab(tab)}
              style={[
                styles.tab,
                activeTab === tab && styles.activeTab,
              ]}
            >
              <Text
                style={[
                  styles.tabText,
                  activeTab === tab && styles.activeTabText,
                ]}
              >
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Cards */}

        {filteredData.length > 0 ? (
          filteredData.map((item) => (
            <Card
              key={item.id}
              task={item}
            />
          ))
        ) : (
          <View style={styles.empty}>
            <Feather
              name="clipboard"
              size={45}
              color="#8B5CF6"
            />

            <Text style={styles.emptyTitle}>
              No tasks found
            </Text>

            <Text style={styles.emptyText}>
              Add a new task or try another search.
            </Text>

            <TouchableOpacity
              style={styles.emptyButton}
              onPress={() => router.push("/newTask")}
            >
              <Text style={styles.emptyButtonText}>
                Create New Task
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </View>
  );
};

export default home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F6F5FA",
  },

  scrollContent: {
    paddingTop: 55,
    paddingBottom: 35,
  },

  loading: {
    flex: 1,
    backgroundColor: "#F6F5FA",
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
  },

  loadingText: {
    color: "#8B5CF6",
    fontWeight: "700",
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 23,
    marginBottom: 25,
  },

  smallTitle: {
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 2,
    color: "#8B5CF6",
    marginBottom: 6,
  },

  title: {
    fontSize: 34,
    fontWeight: "900",
    color: "#25213A",
  },

  subtitle: {
    fontSize: 13,
    color: "#9995A8",
    marginTop: 5,
  },

  profile: {
    width: 52,
    height: 52,
    borderRadius: 18,
    backgroundColor: "#8B5CF6",
    justifyContent: "center",
    alignItems: "center",
  },

  stats: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 18,
    marginBottom: 25,
  },

  statCard: {
    width: "31%",
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    paddingVertical: 16,
    alignItems: "center",
    elevation: 3,
  },

  statIcon: {
    width: 40,
    height: 40,
    borderRadius: 13,
    backgroundColor: "#F3E8FF",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },

  statNumber: {
    fontSize: 23,
    fontWeight: "900",
    color: "#25213A",
  },

  statLabel: {
    fontSize: 11,
    color: "#9995A8",
    marginTop: 4,
    fontWeight: "600",
  },

  searchBox: {
    height: 55,
    backgroundColor: "#FFFFFF",
    borderRadius: 17,
    marginHorizontal: 20,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    elevation: 2,
  },

  searchInput: {
    flex: 1,
    fontSize: 14,
    color: "#25213A",
  },

  tasksHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginHorizontal: 23,
    marginTop: 30,
    marginBottom: 17,
  },

  tasksTitle: {
    fontSize: 23,
    fontWeight: "900",
    color: "#25213A",
  },

  tasksSubtitle: {
    fontSize: 12,
    color: "#9995A8",
    marginTop: 4,
  },

  addButton: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: "#8B5CF6",
    alignItems: "center",
    justifyContent: "center",
    elevation: 5,
  },

  tabs: {
    flexDirection: "row",
    marginHorizontal: 20,
    backgroundColor: "#ECEAF2",
    padding: 5,
    borderRadius: 15,
    marginBottom: 12,
  },

  tab: {
    flex: 1,
    paddingVertical: 11,
    alignItems: "center",
    borderRadius: 11,
  },

  activeTab: {
    backgroundColor: "#8B5CF6",
  },

  tabText: {
    color: "#888496",
    fontSize: 12,
    fontWeight: "700",
  },

  activeTabText: {
    color: "#FFFFFF",
  },

  empty: {
    alignItems: "center",
    paddingVertical: 55,
    paddingHorizontal: 30,
  },

  emptyTitle: {
    fontSize: 21,
    fontWeight: "800",
    color: "#25213A",
    marginTop: 15,
  },

  emptyText: {
    color: "#9995A8",
    textAlign: "center",
    marginTop: 8,
  },

  emptyButton: {
    backgroundColor: "#8B5CF6",
    paddingHorizontal: 22,
    paddingVertical: 13,
    borderRadius: 13,
    marginTop: 20,
  },

  emptyButtonText: {
    color: "#FFFFFF",
    fontWeight: "800",
  },
});