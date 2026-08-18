import { useState } from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, spacing, radius } from "../theme";

// This card is "reusable" because it takes everything it displays as
// props (image, title, duration, calories) instead of hard-coding any
// workout's data. WorkoutListScreen renders 6 of these, each with
// different props, by mapping over the workouts array.
//
// The favourite heart uses its OWN useState inside THIS component, so
// every card's favourite toggle is independent — pressing the heart on
// one card never affects any other card.

export default function WorkoutCard({ image, title, duration, calories, onPress }) {
  const [isFavourite, setIsFavourite] = useState(false);

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.85}>
      <Image source={image} style={styles.image} />

      <TouchableOpacity
        style={styles.favouriteButton}
        onPress={() => setIsFavourite((prev) => !prev)}
        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
      >
        <Ionicons
          name={isFavourite ? "heart" : "heart-outline"}
          size={18}
          color={isFavourite ? colors.danger : colors.textMuted}
        />
      </TouchableOpacity>

      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>

        <View style={styles.metaRow}>
          <View style={styles.metaItem}>
            <Ionicons name="time-outline" size={14} color={colors.textMuted} />
            <Text style={styles.metaText}>{duration}</Text>
          </View>

          <View style={styles.metaItem}>
            <Ionicons name="flame-outline" size={14} color={colors.textMuted} />
            <Text style={styles.metaText}>{calories}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "48%",
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: 100,
    backgroundColor: colors.primaryLight,
  },
  favouriteButton: {
    position: "absolute",
    top: spacing.sm,
    right: spacing.sm,
    width: 30,
    height: 30,
    borderRadius: radius.pill,
    backgroundColor: "#FFFFFFDD",
    alignItems: "center",
    justifyContent: "center",
  },
  info: {
    padding: spacing.sm,
  },
  title: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.textDark,
    marginBottom: 6,
  },
  metaRow: {
    flexDirection: "row",
    gap: spacing.sm,
  },
  metaItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  metaText: {
    fontSize: 11,
    color: colors.textMuted,
  },
});
