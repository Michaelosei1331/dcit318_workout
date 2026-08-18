# Workout List & Details Screens — DCIT 324 Assignment 2

A two-screen React Native (Expo) app: a workout list built from a reusable
card component, and a details screen reached via a stack navigator.

## Project structure

```
WorkoutApp/
├── App.js                        # Sets up the stack navigator (2 screens)
├── theme.js                       # Colors, spacing, radii — edit to match Figma
├── components/
│   └── WorkoutCard.js             # Reusable card: takes image/title/duration/calories as PROPS,
│                                   # has its OWN favourite STATE (independent per card)
├── screens/
│   ├── WorkoutListScreen.js       # Maps over workouts.js, renders 6 WorkoutCards in a grid
│   └── WorkoutDetailsScreen.js    # Reads workout via route.params, has the Start/Completed STATE toggle
└── data/
    └── workouts.js                # All 6 workouts' data (add more here any time)
```

## How each requirement is met

| Requirement | Where |
|---|---|
| Reusable card driven by props | `components/WorkoutCard.js` — receives `image`, `title`, `duration`, `calories` as props |
| List screen with 6+ cards from an array | `screens/WorkoutListScreen.js` maps over `data/workouts.js` |
| Favourite icon toggled by state, independent per card | `useState` lives *inside* `WorkoutCard`, so each card has its own |
| Stack navigator, tap card → Details screen | `App.js` (`createNativeStackNavigator`) + `navigation.navigate("WorkoutDetails", { workout: item })` in the list screen |
| Data passed through route params | `WorkoutDetailsScreen.js` reads it back with `route.params.workout` |
| "Start Workout" / "Completed" toggle button | `useState` in `WorkoutDetailsScreen.js` |

## 1. Run it on your machine

```bash
cd WorkoutApp
npm install
npx expo start
```
Scan the QR code with the **Expo Go** app on your phone.

> Note: the workout images use placeholder photos from picsum.photos so
> the app runs immediately. If you'd rather use the exact art from the
> Figma community kit, export the images you want, drop them in a new
> `assets/` folder, and change `image: { uri: "..." }` in
> `data/workouts.js` to `image: require("../assets/your-file.png")`.

## 2. Match it to the Figma kit

Open the [Figma community file](https://www.figma.com/community/file/1091263687486055207/free-fitness-app-ui-kit),
and update the hex colors, spacing, and corner radius values in `theme.js`
to match what you see — this updates the whole app at once since every
screen and component imports from it.

## 3. Push to GitHub and submit

```bash
cd WorkoutApp
git init
git add .
git commit -m "Workout list and details screens for DCIT 324 assignment 2"
git branch -M main
git remote add origin <your-empty-github-repo-url>
git push -u origin main
```

Then on GitHub: **Code** button → **Download ZIP**, and upload that ZIP
to Sakai.

## Notes for learning

- **Props vs. state**: `WorkoutCard` receives `image`/`title`/`duration`/
  `calories` as **props** (data passed in from outside, read-only to the
  card) but manages `isFavourite` as **state** (data that belongs to and
  changes within that specific card).
- **Route params**: `navigation.navigate("WorkoutDetails", { workout: item })`
  is how one screen hands data to the next screen it's opening. The
  receiving screen reads it via `route.params`.
- Try adding a 7th or 8th workout to `data/workouts.js` — you won't need
  to touch any component code, which is the whole point of building
  reusable, data-driven components.
