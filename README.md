# 🎯 Focus Task Manager — Complete Chronological React Native Labs

![React Native](https://img.shields.io/badge/React_Native-0.88-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Expo](https://img.shields.io/badge/Expo-SDK_58-000020?style=for-the-badge&logo=expo&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Zustand](https://img.shields.io/badge/Zustand-v5.1-443E38?style=for-the-badge&logo=react&logoColor=white)
![React Hooks](https://img.shields.io/badge/Hooks-useState_%7C_useEffect_%7C_useContext_%7C_useMemo_%7C_useCallback-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Platforms](https://img.shields.io/badge/Platforms-iOS_%7C_Android_%7C_Web-4CAF50?style=for-the-badge&logo=smartphone&logoColor=white)

> 📱 A complete, step-by-step **React Native & Expo** learning repository documenting how the **Focus Task Manager** app was built from a blank Expo template to an optimized, themed, globally state-managed mobile app across **three progressive labs**.

---

## 📑 Table of Contents

- [✨ Final App Capabilities](#-final-app-capabilities)
- [🛠️ Tech Stack & Icons](#️-tech-stack--icons)
- [📂 Final Project Structure](#-final-project-structure)
- [📐 UML Architecture & Progression Diagrams](#-uml-architecture--progression-diagrams)
- [📚 Chronological Build Guide (From Start to Finish)](#-chronological-build-guide-from-start-to-finish)
  - [🧩 Lab 1 — Core Hooks & Local State (`useState`, Forms, Lists & `useEffect`)](#-lab-1--core-hooks--local-state-usestate-forms-lists--useeffect)
  - [🌓 Lab 2 — Global Theme Management (`useContext` & `ThemeProvider`)](#-lab-2--global-theme-management-usecontext--themeprovider)
  - [🐻 Lab 3 — Global Store (`Zustand`) & Performance (`memo`, `useMemo`, `useCallback`)](#-lab-3--global-store-zustand--performance-memo-usememo-usecallback)
- [🧯 Common Errors & Troubleshooting](#-common-errors--troubleshooting)
- [🚀 How to Run (PC & Phone)](#-how-to-run-pc--phone)

---

## ✨ Final App Capabilities

- ⏱️ **Focus Stopwatch (`Timer`)** — `MM:SS` timer with `Start`, `Pause`, and `Reset` powered by `useEffect`, `setInterval`, and `clearInterval` cleanup.
- 🌓 **Light / Dark Theme (`ThemeContext` & `ThemeButton`)** — Global theme switching via React Context API and a native `Switch`.
- 🗃️ **Global Task Store (`useTasksStore`)** — Zustand store managing tasks and CRUD actions (`loadTasks`, `addTask`, `toggleTask`, `deleteTask`) without prop drilling.
- 🏷️ **Live Remaining Counter (`RemainingBadge`)** — Header badge subscribing directly to Zustand to show `N to do`.
- 🔍 **Filters & Live Stats (`TasksScreen`)** — Filter by `All`, `Active`, or `Done` with memoized filtering (`useMemo`) and completion stats (`doneCount/total completed (percentage%)`).
- ⚡ **Render Optimization (`TaskForm`)** — Memoized controlled form (`React.memo`) paired with `useCallback` to prevent wasted re-renders.
- 🧪 **Hooks Sandbox (`Counter`)** — Standalone component illustrating why normal variables fail and why functional updates (`c => c + 1`) are required.

---

## 🛠️ Tech Stack & Icons

| Technology | Role in This Project | Icon |
| :--- | :--- | :---: |
| **JavaScript (ES6+)** | Arrow functions, destructuring, immutable array operations | 🟨 |
| **React Hooks** | `useState`, `useEffect`, `useContext`, `useMemo`, `useCallback`, `memo` | ⚛️ |
| **Zustand (`v5.1`)** | Zero-boilerplate global state store with selector subscriptions | 🐻 |
| **React Native (`0.88`)** | Native components (`View`, `Text`, `TextInput`, `Pressable`, `FlatList`, `Switch`, `Button`, `ActivityIndicator`) | 📱 |
| **Expo (`SDK 58`)** | Project scaffolding, Metro bundler, Expo Go (iOS/Android), Web | 🚀 |

---

## 📂 Final Project Structure

```text
React-Native-Focus-Task-Manager/
├── App.js                        # Root entry point wrapping TasksScreen in ThemeProvider
├── app.json                      # Expo app configuration
├── package.json                      # Dependencies (expo, react, react-native, zustand, web)
├── components/
│   ├── Counter.js                # Lab 1: useState & functional updater demo
│   ├── TaskForm.js               # Lab 1 & Lab 3: Controlled form wrapped in React.memo
│   ├── TaskItem.js               # Lab 1, Lab 2 & Lab 3: Row reading ThemeContext & Zustand
│   ├── TasksScreen.js            # Lab 1, Lab 2 & Lab 3: Main screen, filters, stats & FlatList
│   ├── Timer.js                  # Lab 1: Interval stopwatch with cleanup
│   ├── ThemeButton.js            # Lab 2: Dark mode Switch toggle using useTheme()
│   └── RemainingBadge.js         # Lab 3: Live "N to do" badge using useTasksStore()
├── context/
│   └── ThemeContext.js           # Lab 2: ThemeProvider, colors & custom useTheme() hook
└── store/
    └── useTasksStore.js          # Lab 3: Global Zustand store for tasks
```

---

## 📐 UML Architecture & Progression Diagrams

### 1. Chronological Evolution Across All 3 Labs

```mermaid
flowchart LR
    L0["🛠️ Setup: Blank Expo + Empty Folders"] --> L1A["🔢 Lab 1A: Counter (useState)"]
    L1A --> L1B["⌨️ Lab 1B: TaskForm (Controlled Input)"]
    L1B --> L1C["📋 Lab 1C: TaskItem + TasksScreen (FlatList)"]
    L1C --> L1D["⏱️ Lab 1D: Timer + Loading (useEffect)"]
    L1D --> L2["🌓 Lab 2: ThemeContext + ThemeButton (useContext)"]
    L2 --> L3A["🐻 Lab 3A: useTasksStore + RemainingBadge (Zustand)"]
    L3A --> L3B["⚡ Lab 3B: Filters + Stats (memo, useMemo, useCallback)"]
```

### 2. Final Component, Context & Store UML Class Diagram

```mermaid
classDiagram
    class App {
        +render() JSX
    }

    class ThemeContext {
        <<React Context>>
        +dark: boolean
        +theme: ThemeColors
        +toggleTheme()
        +ThemeProvider(children)
        +useTheme()
    }

    class useTasksStore {
        <<Zustand Store>>
        +tasks: Array~Task~
        +loadTasks(list)
        +addTask(title)
        +toggleTask(id)
        +deleteTask(id)
    }

    class TasksScreen {
        -loading: boolean
        -filter: string
        -displayedTasks: Array~Task~
        -stats: Stats
        +useEffect(loadInitialTasks, [loadTasks])
        +addAndShow(title)
        +render() JSX
    }

    class RemainingBadge {
        -remaining: number
        +render() JSX
    }

    class ThemeButton {
        +render() JSX
    }

    class Timer {
        -seconds: number
        -active: boolean
        +useEffect(tickInterval, [active])
        +resetTimer()
        +render() JSX
    }

    class TaskForm {
        <<React.memo>>
        -title: string
        -isTitleValid: boolean
        +onAdd: function
        +handleSubmit()
        +render() JSX
    }

    class TaskItem {
        +task: Task
        +render() JSX
    }

    class Counter {
        -count: number
        +addThreeWrong()
        +addThreeCorrect()
        +render() JSX
    }

    class Task {
        +id: string
        +title: string
        +done: boolean
    }

    App --> ThemeContext : provides ThemeProvider
    App --> TasksScreen : renders
    TasksScreen ..> ThemeContext : uses useTheme
    TasksScreen ..> useTasksStore : selects tasks, loadTasks, addTask
    TasksScreen *-- RemainingBadge : composes
    TasksScreen *-- ThemeButton : composes
    TasksScreen *-- Timer : composes
    TasksScreen *-- TaskForm : passes memoized addAndShow
    TasksScreen *-- TaskItem : renders via FlatList
    RemainingBadge ..> useTasksStore : selects remaining count
    ThemeButton ..> ThemeContext : uses useTheme
    TaskItem ..> ThemeContext : uses useTheme
    TaskItem ..> useTasksStore : selects toggleTask, deleteTask
    useTasksStore o-- Task : stores
    TaskItem --> Task : displays
```

### 3. Final Runtime & Optimization Sequence Diagram

```mermaid
sequenceDiagram
    actor User
    participant App
    participant Theme as ThemeContext
    participant TasksScreen
    participant Store as useTasksStore
    participant TaskForm as TaskForm (memo)
    participant Badge as RemainingBadge

    App->>Theme: Mount ThemeProvider (dark = false)
    App->>TasksScreen: Render inside ThemeProvider
    TasksScreen->>TasksScreen: loading = true (ActivityIndicator shown)
    TasksScreen->>Store: useEffect starts 1500ms timer
    Store-->>TasksScreen: loadTasks(initialTasks), loading = false
    TasksScreen->>TasksScreen: useMemo computes displayedTasks & stats

    User->>Theme: Taps Dark mode Switch (ThemeButton)
    Theme->>Theme: toggleTheme() -> dark = true (#121212 / #f5f5f5)
    Theme-->>TasksScreen: Re-renders themed views
    Theme-->>TaskForm: Props (addAndShow) unchanged -> React.memo skips re-render!

    User->>TaskForm: Enters >= 3 chars & taps "Add"
    TaskForm->>TasksScreen: Calls memoized addAndShow(title)
    TasksScreen->>Store: addTask(title)
    TasksScreen->>TasksScreen: setFilter("all")
    Store-->>Badge: Updates "N to do" badge automatically
    Store-->>TasksScreen: useMemo recomputes displayedTasks & stats

    User->>TasksScreen: Taps "Active" or "Done"
    TasksScreen->>TasksScreen: setFilter(nextFilter)
    TasksScreen->>TasksScreen: Recomputes displayedTasks (skips stats & TaskForm!)
```

---

## 📚 Chronological Build Guide (From Start to Finish)

Everything below is ordered **exactly as built from scratch**, step by step, so any beginner can reproduce the entire project from zero.

---

### 🧩 Lab 1 — Core Hooks & Local State (`useState`, Forms, Lists & `useEffect`)

#### Step 1.0 — Blank Expo Project & Folder Skeleton
1. Initialize the project outside cloud-synced folders (like OneDrive):
   ```bash
   npx create-expo-app@latest Focus --template blank
   cd Focus
   npx expo start
   ```
2. Create the empty folders and files upfront (`components/`, `context/`, `store/`). Empty files do not affect Expo until imported.
3. ✅ **Checkpoint:** Screen displays `"Open up App.js to start working on your app!"`.

#### Step 1.1 — Counter with `useState` (`components/Counter.js`)
- **Step A (Why plain variables fail):** Declaring `let count = 0` and incrementing it inside `onPress` updates the terminal log (`1, 2, 3...`), but the UI remains frozen at `0` because React only re-renders when state changes.
- **Step B (`useState` & functional updates):**
  - Replace `let count = 0` with `const [count, setCount] = useState(0)`.
  - `addThreeWrong` calls `setCount(count + 1)` three times using the same render snapshot (`+1` only).
  - `addThreeCorrect` calls `setCount(c => c + 1)` three times, chaining each pending value (`+3` properly).
- ✅ **Checkpoint:** `-1`, `Reset`, `+1`, `+3 (version 1)` and `+3 (version 2)` clearly show the difference.
- ⚠️ **Rule:** Never mutate state directly (`count = 5`); always use `setCount(5)`.

#### Step 1.2 — Controlled Form Input (`components/TaskForm.js`)
- Manage text with `const [title, setTitle] = useState('')` and derive `const isTitleValid = title.trim().length >= 3`.
- Bind `<TextInput value={title} onChangeText={setTitle} onSubmitEditing={submit} />` *(pass `setTitle` without parentheses)*.
- Disable the **Add** button when `!isTitleValid`, call `onAdd(title.trim())` on submit, and reset with `setTitle('')`.
- Temporarily wire `<TaskForm onAdd={setLastTask} />` in `App.js` to test.
- ✅ **Checkpoint:** Live preview updates letter by letter; button stays disabled below 3 characters; submitting clears the input.

#### Step 1.3 — Immutable Task List & `FlatList` (`TaskItem.js` & `TasksScreen.js`)
- **Step A (`components/TaskItem.js`):** Render each row with `Pressable` to toggle (`[x] ` / `[ ] `, strikethrough when `done`) and a **Delete** button.
- **Step B (`components/TasksScreen.js` & `App.js`):**
  - Store `tasks` in `useState([])` and always return **brand-new arrays**:
    - Add: `setTasks(list => [newTask, ...list])`
    - Toggle: `setTasks(list => list.map(t => (t.id === id ? { ...t, done: !t.done } : t)))`
    - Delete: `setTasks(list => list.filter(t => t.id !== id))`
  - Compute derived state `const remaining = tasks.filter(t => !t.done).length`.
  - Render items with `<FlatList />` + `ListEmptyComponent`, and update `App.js` to return `<TasksScreen />`.
- **Step C (Mutation Experiment):** Temporarily calling `tasks.push(newTask); setTasks(tasks);` proves that mutating an array in place keeps the same reference and prevents React from updating the screen. Restore the immutable version afterward.

#### Step 1.4 — Side Effects & Cleanup (`Timer.js` & `TasksScreen.js`)
- **Step A (`components/Timer.js`):**
  - Hold `seconds` (`0`) and `active` (`false`).
  - Use `useEffect` with `[active]`: exit early if `!active`, start `setInterval(() => setSeconds(s => s + 1), 1000)`, and return `() => clearInterval(id)`.
  - Format `MM:SS` with `String(...).padStart(2, '0')`.
- **Step B (`components/TasksScreen.js`):**
  - Add `loading` (`true`) and a mount-only `useEffect(..., [])` that simulates a `1500ms` fetch (`setTimeout` + `clearTimeout`) populating 2 initial tasks.
  - Add a reactive `useEffect(..., [remaining])` logging remaining task count changes.
  - Show `<ActivityIndicator size="large" />` while `loading` is `true`, and place `<Timer />` above `<TaskForm />`.
  - ⚠️ **Rules of Hooks:** Always keep **all** `useState` and `useEffect` hooks **above** `if (loading) return (...)`.
- **Step C (Cleanup Experiment):** Temporarily deleting `return () => clearInterval(id);` in `Timer.js` causes intervals to stack—seconds accelerate and Pause stops working. Restore the cleanup line.

---

### 🌓 Lab 2 — Global Theme Management (`useContext` & `ThemeProvider`)

Why Context? Because `TasksScreen`, `ThemeButton`, and `TaskItem` (nested deeper) all need the current theme without passing theme props through every layer.

- **Step 2.1 (`context/ThemeContext.js`):**
  - Create `ThemeContext = createContext(null)`.
  - Define `colors.light` (`#ffffff` / `#1a1a1a`) and `colors.dark` (`#121212` / `#f5f5f5`).
  - Export `ThemeProvider({ children })` providing `{ dark, theme, toggleTheme }`, plus custom hook `useTheme()`.
- **Step 2.2 (`components/ThemeButton.js`):**
  - Consume `{ dark, theme, toggleTheme } = useTheme()` and render a `<Switch value={dark} onValueChange={toggleTheme} />` labeled `Dark mode`.
- **Step 2.3 (`components/TaskItem.js`):**
  - Consume `{ theme } = useTheme()` and apply `{ color: theme.text }` to the task title.
- **Step 2.4 (`components/TasksScreen.js`):**
  - Consume `{ theme } = useTheme()`, theme the loading screen and main container (`{ backgroundColor: theme.background }`), theme the header title (`{ color: theme.text }`), and render `<ThemeButton />` above `<Timer />`.
- **Step 2.5 (`App.js`):**
  - Wrap `<TasksScreen />` inside `<ThemeProvider>...</ThemeProvider>`.
- ✅ **Checkpoint:** Toggling `Dark mode` turns the screen background black (`#121212`) and texts light (`#f5f5f5`), while `Timer` and `TaskForm` keep their light cards.
- ⚠️ **Rule:** `useTheme()` only works inside `<ThemeProvider>`. Calling it outside (or inside `App` itself) returns `null` and crashes.

---

### 🐻 Lab 3 — Global Store (`Zustand`) & Performance (`memo`, `useMemo`, `useCallback`)

#### Part A — Moving Task State to Zustand
1. **Step 3.1 — Install Zustand:**
   ```bash
   npm install zustand
   ```
2. **Step 3.2 (`store/useTasksStore.js`):**
   - Create the external store with `import { create } from 'zustand';` *(named import)* containing `tasks: []`, `loadTasks`, `addTask`, `toggleTask`, and `deleteTask`.
3. **Step 3.3 (`components/RemainingBadge.js`):**
   - Read remaining count directly via `useTasksStore((s) => s.tasks.filter((t) => !t.done).length)` and display a blue pill badge (`#1565c0`).
4. **Step 3.4 (`components/TaskItem.js`):**
   - Remove `onToggle` and `onDelete` props; `TaskItem({ task })` reads `toggleTask` and `deleteTask` straight from `useTasksStore`.
5. **Step 3.5 (`components/TasksScreen.js` & `App.js`):**
   - Select `tasks`, `loadTasks`, and `addTask` from `useTasksStore`.
   - Place `<RemainingBadge />` in the `header` row next to `Focus`.
   - Update `useEffect` dependency to `[loadTasks]` and render `<TaskItem task={item} />` with no handler props.
   - `App.js` does **not** change—Zustand needs no Provider.
- ✅ **Checkpoint:** Everything works as before, and the blue `N to do` badge updates automatically on every action without receiving any props.

#### Part B — Optimizing Re-renders (`memo`, `useMemo`, `useCallback`)
6. **Step 3.6 (`components/TaskForm.js`):**
   - Log `'Rendering TaskForm'` inside the component and export `memo(TaskForm)` so it only re-renders when `onAdd` changes reference.
7. **Step 3.7 (`components/TasksScreen.js`):**
   - Add `filter` state (`'all' | 'active' | 'done'`) and three filter buttons (`#1565c0` active, `#9e9e9e` inactive).
   - **Memoized filtered list:** `displayedTasks = useMemo(..., [tasks, filter])` (logs `'Computing filtered list'`).
   - **Memoized stats:** `stats = useMemo(..., [tasks])` returning `{ total, doneCount, percentage }` (logs `'Computing stats'`—skipped when only `filter` changes!).
   - **Memoized callback:** `addAndShow = useCallback((title) => { addTask(title); setFilter('all'); }, [addTask])` passed as `onAdd={addAndShow}` so `memo(TaskForm)` stays skipped when toggling tasks or switching filters.
   - Display `{stats.doneCount}/{stats.total} completed ({stats.percentage}%)` above `<FlatList data={displayedTasks} ... />`.
8. **Step 3.8 (`useCallback` Experiment):**
   - Temporarily replacing `useCallback(...)` with a plain arrow function recreates `addAndShow` on every render, causing `'Rendering TaskForm'` to log on every filter tap. Restore `useCallback`.
- ✅ **Checkpoint:** Filtering updates the list and stats without re-rendering `TaskForm`; adding a task while viewing `Done` switches back to `All`.

---

## 🧯 Common Errors & Troubleshooting

| Symptom / Error Message | Probable Cause | Solution |
| :--- | :--- | :--- |
| Screen does not update, but terminal logs change | Plain variable used or state mutated directly | Always use the state setter: `setCount(...)` |
| List does not update after adding an item | Mutated array in place with `push` | Return a new array: `[newTask, ...list]`, `.map()`, `.filter()` |
| `Too many re-renders` | Setter called directly during render (e.g. `onPress={setFilter('all')}`) | Pass a function: `onPress={() => setFilter('all')}` |
| `Rendered more hooks than during the previous render` | Hook placed after an early `return` or inside an `if` | Move all hooks to the top of the component |
| Timer speeds up and won't stop | Missing cleanup function in `useEffect` | Add `return () => clearInterval(id);` |
| `Cannot read property 'theme' of null` | `useTheme()` called outside `<ThemeProvider>` | Render the component inside `<ThemeProvider>` |
| `Unable to resolve module zustand` | Zustand not installed in project folder | Run `npm install zustand` in the project root |
| `TaskForm` re-renders on every filter change | `onAdd` prop recreated every render | Wrap `addAndShow` with `useCallback(..., [addTask])` + `memo(TaskForm)` |
| `Element type is invalid ... got: undefined` | Default vs named `{ }` export/import mismatch | Check `export default` vs `export const` |
| `read ECONNRESET` on startup | Offline or blocked network | Run `npx expo start --offline` |

---

## 🚀 How to Run (PC & Phone)

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Expo
```bash
npx expo start
```

- 📱 **iPhone / Android (Expo Go):** Scan the QR code in the terminal (use `npx expo start --tunnel` if your phone and PC are on different networks).
- 🌐 **PC (Browser):** Press `w` in the Expo terminal or open the local web URL shown by Metro (e.g. `http://localhost:8081`).
