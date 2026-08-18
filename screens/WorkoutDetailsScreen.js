import { useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, spacing, radius } from "../theme";

export default function WorkoutDetailsScreen({ route, navigation }) {
  // The selected workout was passed as a route param when the user
  // tapped a card on the list screen: navigation.navigate("WorkoutDetails", { workout }).
  const { workout } = route.params;

  // Local state just for this screen — starts as "not completed" every
  // time you open a workout, and flips when the button is pressed.
  const [isCompleted, setIsCompleted] = useState(false);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.imageWrap}>
          <Image source={workout.image} style={styles.image} />

          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back" size={20} color={colors.textDark} />
          </TouchableOpacity>
        </View>

        <View style={styles.content}>
          <Text style={styles.category}>{workout.category}</Text>
          <Text style={styles.title}>{workout.title}</Text>

          <View style={styles.metaRow}>
            <View style={styles.metaItem}>
              <Ionicons name="time-outline" size={16} color={colors.primary} />
              <Text style={styles.metaText}>{workout.duration}</Text>
            </View>
            <View style={styles.metaItem}>
              <Ionicons name="flame-outline" size={16} color={colors.primary} />
              <Text style={styles.metaText}>{workout.calories}</Text>
            </View>
          </View>

          <Text style={styles.sectionTitle}>About this workout</Text>
          <Text style={styles.description}>{workout.description}</Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={[
            styles.actionButton,
            { backgroundColor: isCompleted ? colors.secondary : colors.primary },
          ]}
          onPress={() => setIsCompleted((prev) => !prev)}
          activeOpacity={0.85}
        >
          <Ionicons
            name={isCompleted ? "checkmark-circle" : "play-circle"}
            size={20}
            color="#fff"
          />
          <Text style={styles.actionButtonText}>
            {isCompleted ? "Completed" : "Start Workout"}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  imageWrap: {
    width: "100%",
    height: 260,
  },
  image: {
    width: "100%",
    height: "100%",
    backgroundColor: colors.primaryLight,
  },
  backButton: {
    position: "absolute",
    top: spacing.md,
    left: spacing.md,
    width: 38,
    height: 38,
    borderRadius: radius.pill,
    backgroundColor: "#FFFFFFDD",
    alignItems: "center",
    justifyContent: "center",
  },
  content: {
    padding: spacing.lg,
    paddingBottom: 100,
  },
  category: {
    fontSize: 13,
    color: colors.primary,
    fontWeight: "600",
    marginBottom: 4,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: colors.textDark,
    marginBottom: spacing.md,
  },
  metaRow: {
    flexDirection: "row",
    gap: spacing.lg,
    marginBottom: spacing.lg,
  },
  metaItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  metaText: {
    fontSize: 14,
    color: colors.textDark,
    fontWeight: "500",
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.textDark,
    marginBottom: spacing.sm,
  },
  description: {
    fontSize: 14,
    lineHeight: 21,
    color: colors.textMuted,
  },
  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: spacing.lg,
    backgroundColor: colors.background,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm,
    height: 52,
    borderRadius: radius.md,
  },
  actionButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
});
