// data/workouts.js
// All workout content lives here as plain data. The list screen maps over
// this array so adding a 7th workout is just adding one more object —
// no new component code needed.
//
// Using placeholder photos from picsum.photos so the card has a real
// "image" prop to work with. Swap these `image.uri` values for exported
// assets from the Figma kit (put them in an /assets folder and use
// `require('./assets/hiit.png')` instead) if you want the exact kit art.

export const workouts = [
  {
    id: "1",
    title: "Full Body HIIT",
    category: "Gym",
    duration: "20 min",
    calories: "250 kcal",
    image: { uri: "https://picsum.photos/seed/hiit/400/300" },
    description:
      "A fast-paced, high-intensity interval workout that targets your whole body. Great for burning calories in a short amount of time.",
  },
  {
    id: "2",
    title: "Morning Yoga Flow",
    category: "Yoga",
    duration: "30 min",
    calories: "120 kcal",
    image: { uri: "https://picsum.photos/seed/yoga/400/300" },
    description:
      "A gentle sequence of stretches and poses to wake up your body and mind. Perfect for starting the day calm and focused.",
  },
  {
    id: "3",
    title: "Core Crusher",
    category: "Gym",
    duration: "15 min",
    calories: "150 kcal",
    image: { uri: "https://picsum.photos/seed/core/400/300" },
    description:
      "A focused ab and core session using bodyweight moves like planks, crunches, and leg raises to build a stronger midsection.",
  },
  {
    id: "4",
    title: "Upper Body Strength",
    category: "Gym",
    duration: "35 min",
    calories: "280 kcal",
    image: { uri: "https://picsum.photos/seed/strength/400/300" },
    description:
      "Build strength in your arms, chest, and back with this structured resistance workout. Dumbbells recommended but optional.",
  },
  {
    id: "5",
    title: "Cardio Blast",
    category: "Gym",
    duration: "25 min",
    calories: "300 kcal",
    image: { uri: "https://picsum.photos/seed/cardio/400/300" },
    description:
      "Get your heart rate up with this energetic cardio circuit. No equipment needed, just space to move.",
  },
  {
    id: "6",
    title: "Evening Stretch",
    category: "Yoga",
    duration: "18 min",
    calories: "90 kcal",
    image: { uri: "https://picsum.photos/seed/stretch/400/300" },
    description:
      "Wind down with a slow, relaxing stretch routine designed to release tension and prepare your body for rest.",
  },
];
