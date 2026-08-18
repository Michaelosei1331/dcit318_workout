import { SafeAreaView, FlatList, View, Text, StyleSheet } from "react-native";
import WorkoutCard from "../components/WorkoutCard";
import { workouts } from "../data/workouts";
import { colors, spacing } from "../theme";

export default function WorkoutListScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Text style={styles.greeting}>Let's train</Text>
        <Text style={styles.title}>Today's Workouts</Text>
      </View>

      {/*
        FlatList + numColumns=2 lays the cards out in a grid.
        Each card is created from ONE reusable component (WorkoutCard) —
        we just pass different props for each item in `workouts`.
      */}
      <FlatList
        data={workouts}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <WorkoutCard
            image={item.image}
            title={item.title}
            duration={item.duration}
            calories={item.calories}
            onPress={() => navigation.navigate("WorkoutDetails", { workout: item })}
          />
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.lg,
  },
  greeting: {
    fontSize: 14,
    color: colors.textMuted,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: colors.textDark,
    marginTop: 2,
  },
  listContent: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
  },
  row: {
    justifyContent: "space-between",
  },
});
