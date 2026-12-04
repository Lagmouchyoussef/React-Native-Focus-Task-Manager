# 🎯 Focus Task Manager — React Native Hooks & State Management Lab

![React Native](https://img.shields.io/badge/React_Native-0.88-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Expo](https://img.shields.io/badge/Expo-SDK_58-000020?style=for-the-badge&logo=expo&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![React Hooks](https://img.shields.io/badge/React_Hooks-useState_%7C_useEffect-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Platforms](https://img.shields.io/badge/Platforms-iOS_%7C_Android_%7C_Web-4CAF50?style=for-the-badge&logo=smartphone&logoColor=white)

> 📱 A hands-on, beginner-friendly **React Native & Expo** mobile application designed to master **React Hooks (`useState`, `useEffect`)**, **controlled inputs**, **immutable state updates**, and **effect cleanup** through an incremental, step-by-step build of a **Focus Timer & Task Manager**.

---

## ✨ Features

- ⏱️ **Focus Timer (`Timer`)** — Start, pause, and reset a live `MM:SS` stopwatch powered by `useEffect` + `setInterval` with proper `clearInterval` cleanup.
- 📝 **Controlled Task Form (`TaskForm`)** — Real-time character preview, whitespace trimming, 3-character minimum validation, and keyboard submit support.
- ✅ **Interactive Task List (`TasksScreen` & `TaskItem`)** — Add tasks to the top of the list, tap to toggle completion (with strikethrough styling), or delete items using `FlatList`.
- ⏳ **Simulated Async Loading** — Displays a loading spinner (`ActivityIndicator`) for `1.5s` on mount with `setTimeout` and `clearTimeout` cleanup.
- 📊 **Reactive Remaining Counter** — Dynamically computes remaining tasks and logs changes via a dependency-tracked `useEffect`.
- 🧪 **Sandbox Counter (`Counter`)** — Standalone learning component demonstrating why local variables do not trigger re-renders and how functional state updates (`c => c + 1`) solve React state batching.

---

## 🛠️ Tech Stack

| Technology | Role | Icon |
| :--- | :--- | :---: |
| **JavaScript (ES6+)** | Core application language | 🟨 |
| **React (Hooks)** | Declarative UI, `useState`, `useEffect` | ⚛️ |
| **React Native** | Native UI primitives (`View`, `Text`, `TextInput`, `Pressable`, `FlatList`, `ActivityIndicator`) | 📱 |
| **Expo** | Cross-platform tooling, Metro bundler, Expo Go & Web support | 🚀 |

---

## 📂 Project Structure

```text
React-Native-Focus-Task-Manager/
├── App.js                        # Root entry point rendering TasksScreen
├── app.json                      # Expo application configuration
├── package.json                  # Project dependencies & npm scripts
├── components/
│   ├── Counter.js                # Phase 1: useState & functional update demo
│   ├── TaskForm.js               # Phase 2: Controlled TextInput & validation
│   ├── TaskItem.js               # Phase 3A: Single task row (toggle & delete)
│   ├── TasksScreen.js            # Phase 3B & 4B: Main screen, state & effects
│   ├── Timer.js                  # Phase 4A: Stopwatch with interval cleanup
│   ├── ThemeButton.js            # Reserved placeholder for future extensions
│   └── RemainingBadge.js         # Reserved placeholder for future extensions
├── context/
│   └── ThemeContext.js           # Reserved placeholder for Context API extension
└── store/
    └── useTasksStore.js          # Reserved placeholder for external store extension
```

> 💡 **Note:** Empty placeholder files (`ThemeButton.js`, `RemainingBadge.js`, `ThemeContext.js`, `useTasksStore.js`) are intentionally kept ready for future extensions and do not affect the app as long as they are not imported.

---

## 📐 UML Architecture & Diagrams

### 1. Component UML Class Diagram

```mermaid
classDiagram
    class App {
        +render() JSX
    }

    class TasksScreen {
        -tasks: Array~Task~
        -loading: boolean
        -remaining: number
        +useEffect(mountFetch, [])
        +useEffect(logRemaining, [remaining])
        +addTask(title: string)
        +toggleTask(id: string)
        +deleteTask(id: string)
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
        -title: string
        -isTitleValid: boolean
        +onAdd: function
        +submit()
        +render() JSX
    }

    class TaskItem {
        +task: Task
        +onToggle: function
        +onDelete: function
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

    App --> TasksScreen : renders
    TasksScreen *-- Timer : composes
    TasksScreen *-- TaskForm : composes
    TasksScreen *-- TaskItem : renders via FlatList
    TasksScreen o-- Task : manages state
    TaskItem --> Task : displays
```

### 2. Hooks & Side-Effect Lifecycle Sequence Diagram

```mermaid
sequenceDiagram
    actor User
    participant TasksScreen
    participant Timer
    participant TaskForm
    participant Console

    Note over TasksScreen: Component Mounts
    TasksScreen->>TasksScreen: loading = true (ActivityIndicator shown)
    TasksScreen->>TasksScreen: useEffect([]) starts 1500ms setTimeout
    TasksScreen->>Console: "0 task(s) remaining"
    TasksScreen-->>TasksScreen: 1500ms elapsed -> setTasks(initialTasks), setLoading(false)
    TasksScreen->>Console: "1 task(s) remaining"

    User->>Timer: Taps "Start"
    Timer->>Timer: setActive(true)
    loop Every 1000ms while active === true
        Timer->>Timer: setSeconds(s => s + 1)
    end
    User->>Timer: Taps "Pause"
    Timer->>Timer: setActive(false) -> cleanup runs clearInterval(id)

    User->>TaskForm: Types >= 3 chars & taps "Add"
    TaskForm->>TasksScreen: onAdd(trimmedTitle)
    TasksScreen->>TasksScreen: setTasks(list => [newTask, ...list])
    TasksScreen->>Console: "2 task(s) remaining"
```

### 3. Beginner's Lab Progression Roadmap

```mermaid
flowchart LR
    P0["🛠️ Phase 0: Expo Setup"] --> P1["🔢 Phase 1: Counter (useState)"]
    P1 --> P2["⌨️ Phase 2: Controlled Form (TaskForm)"]
    P2 --> P3["📋 Phase 3: Immutable List (TaskItem + TasksScreen)"]
    P3 --> P4["⏱️ Phase 4: Side Effects & Cleanup (Timer + useEffect)"]
```

---

## 🎓 Beginner's Step-by-Step Guide (How to Build This Lab)

Follow these phases in exact order if you are building this project from scratch. Each phase introduces one core React Native concept and includes a **Checkpoint** to verify your progress.

### 🛠️ Phase 0: Environment & Project Setup

1. **Prerequisites:** Install **Node.js (v22.13+)**, **VS Code**, and **Expo Go** on your iOS/Android device (or use a web browser).
2. **Create the Expo app** (avoid cloud-synced folders like OneDrive, which can lock `npm`/Expo files):
   ```bash
   npx create-expo-app@latest Focus --template blank
   cd Focus
   npx expo start
   ```
3. **Create the folder tree** (`components/`, `context/`, `store/` and all files listed in the Project Structure above).
4. ✅ **Checkpoint:** Your screen displays `"Open up App.js to start working on your app!"`. Empty files cause no errors until imported.

---

### 🔢 Phase 1: State Management with `useState` (`components/Counter.js`)

> **Core Concept:** A React component is a function re-executed on every render. Local variables reset on every render and do not trigger UI updates—you need **state**.

1. **Step A — Why a plain variable fails:**
   - Start by declaring `let count = 0;` and incrementing it inside `<Button onPress={() => { count = count + 1; console.log(count); }} />`.
   - Render `<Counter />` in `App.js`.
   - 🔍 **Observation:** The terminal prints `1, 2, 3...`, yet the screen stays stuck at `0` because React does not know anything changed.
2. **Step B — Upgrading to `useState` and functional updates:**
   - Replace `let count = 0;` with `const [count, setCount] = useState(0);`.
   - Compare two ways to add 3 at once:
     - **Version 1 (`addThreeWrong`):** Calling `setCount(count + 1)` three times uses the *same* snapshot of `count` from the current render, so the counter only increases by **1**.
     - **Version 2 (`addThreeCorrect`):** Calling `setCount(c => c + 1)` three times chains the latest pending value `c`, so the counter properly increases by **3**.
3. ✅ **Checkpoint:** `-1`, `Reset`, `+1`, and `+3 (version 2)` work as expected.
4. ⚠️ **Golden Rule:** Never mutate state directly (`count = 5`). Always call its setter (`setCount(5)`).

---

### ⌨️ Phase 2: Controlled Form Input (`components/TaskForm.js`)

> **Core Concept:** An input is **controlled** when React state drives its `value`, and every keystroke updates that state via `onChangeText`.

1. Create `title` state (`useState('')`) and compute derived validation: `const isTitleValid = title.trim().length >= 3;`.
2. Bind `<TextInput value={title} onChangeText={setTitle} onSubmitEditing={submit} />`.
   - ⚠️ **Important:** Pass `onChangeText={setTitle}` **without parentheses**—you are passing the function reference, not invoking it during render.
3. Disable the **Add** button when `!isTitleValid`.
4. On `submit()`, call the parent's `onAdd(title.trim())` callback prop and reset the input with `setTitle('')`.
5. Temporarily test `<TaskForm onAdd={setLastTask} />` inside `App.js`.
6. ✅ **Checkpoint:** The live preview updates letter by letter, the button stays disabled below 3 characters, and submitting clears the input while updating the parent state.

---

### 📋 Phase 3: Immutable Task List & `FlatList` (`TaskItem.js` & `TasksScreen.js`)

> **Core Concept:** React detects array state changes by **reference equality**. Adding, toggling, or deleting items must always produce a **brand-new array**.

1. **Step A — Row Component (`components/TaskItem.js`):**
   - Receive `{ task, onToggle, onDelete }` as props.
   - Use `<Pressable>` to toggle completion and apply conditional strikethrough styling (`[styles.text, task.done && styles.done]`).
   - Add a **Delete** button calling `onDelete(task.id)`.
2. **Step B — Screen State & Immutable Operations (`components/TasksScreen.js`):**
   - **Add:** `setTasks(list => [newTask, ...list])` (prepends a new object with `id: Date.now().toString()`).
   - **Toggle:** `setTasks(list => list.map(t => (t.id === id ? { ...t, done: !t.done } : t)))`.
   - **Delete:** `setTasks(list => list.filter(t => t.id !== id))`.
   - **Derived count:** `const remaining = tasks.filter(t => !t.done).length;` (no extra state needed!).
   - Render items with `<FlatList data={tasks} keyExtractor={(item) => item.id} ... ListEmptyComponent={...} />`.
   - Update `App.js` to return `<TasksScreen />`.
3. ✅ **Checkpoint:** `"No tasks yet."` appears initially; added tasks appear at the top; tapping crosses them out and updates the header counter; **Delete** removes them.
4. **Step C — Mutation Experiment (Why `push` breaks React):**
   - Temporarily replace `addTask` with `tasks.push(newTask); setTasks(tasks);`.
   - 🔍 **Observation:** Nothing appears on screen even though the array was modified, because the array reference stayed identical. Restore the immutable Step B version afterward.

---

### ⏱️ Phase 4: Side Effects & Cleanup with `useEffect` (`Timer.js` & `TasksScreen.js`)

> **Core Concept:** `useEffect` runs side effects after rendering in three patterns: **mount-only** (`[]`), **reactive to dependencies** (`[remaining]`), and **cleaned up** (`[active]` + `return () => ...`).

1. **Step A — Stopwatch with Cleanup (`components/Timer.js`):**
   - Maintain `seconds` (`0`) and `active` (`false`) states.
   - Inside `useEffect(..., [active])`:
     - If `!active`, return early.
     - Start `setInterval(() => setSeconds(s => s + 1), 1000)`.
     - Return `() => clearInterval(id)` so React stops the previous interval on pause or unmount.
   - Format `MM:SS` with `String(...).padStart(2, '0')`.
2. **Step B — Simulated Loading & Reactive Logging (`components/TasksScreen.js`):**
   - Add `loading` state initialized to `true`.
   - **Mount effect (`[]`):** Start a `1500ms` `setTimeout` that populates 2 initial tasks and sets `loading` to `false`, returning `() => clearTimeout(timer)`.
   - **Reactive effect (`[remaining]`):** Log ``console.log(`${remaining} task(s) remaining`)`` whenever `remaining` changes.
   - **Early return:** If `loading` is `true`, render `<ActivityIndicator size="large" />` + `"Loading tasks..."`.
   - ⚠️ **Rules of Hooks:** Always place **all** `useState` and `useEffect` calls **before** any conditional `if (loading) return (...)`. Placing a hook after an early return crashes React with `"Rendered more hooks than during the previous render"`.
   - Render `<Timer />` above `<TaskForm />`.
3. ✅ **Checkpoint:** On launch, a spinner shows for `1.5s`, then 2 tasks appear. The terminal logs `0 task(s) remaining` on mount, then `1 task(s) remaining` after load, and updates only when the remaining count changes.
4. **Step C — Cleanup Experiment (Forgetting `clearInterval`):**
   - Temporarily remove `return () => clearInterval(id);` in `Timer.js`, then toggle Start/Pause repeatedly.
   - 🔍 **Observation:** Multiple intervals stack up—the seconds accelerate and Pause can no longer stop them. Restore the cleanup line and reload the app (`r`).

---

## 🧯 Common Errors & Troubleshooting

| Symptom / Error Message | Probable Cause | Solution |
| :--- | :--- | :--- |
| Screen does not update, but terminal logs change | Plain variable used or state mutated directly | Use the state setter: `setCount(...)` |
| List does not update after adding an item | Mutated array in place with `push` and passed same array | Create a new array: `[newTask, ...list]`, `.map()`, `.filter()` |
| `Too many re-renders` | Setter invoked directly during render (e.g. `onPress={setFilter('all')}`) | Pass a callback function: `onPress={() => setFilter('all')}` |
| `Rendered more hooks than during the previous render` | Hook placed after an early `return` or inside an `if` block | Move all hooks to the very top of the component |
| Timer speeds up and won't stop | Missing cleanup function in `useEffect` | Add `return () => clearInterval(id);` |
| `Element type is invalid ... got: undefined` | Forgot `export default` or used named `{ }` import by mistake | Verify matching `export default` and `import` syntax |
| `read ECONNRESET` on startup | Offline or unstable network connection | Run `npx expo start --offline` |

---

## 🚀 Getting Started

### 1. Install Dependencies

```bash
npm install
```

*(If running on Web for the first time and web packages are missing:)*

```bash
npx expo install react-dom react-native-web
```

### 2. Launch the App

```bash
npx expo start
```

- 📱 **iOS / Android (Expo Go):** Scan the QR code displayed in the terminal (or run `npx expo start --tunnel` if your phone and PC are on separate networks).
- 🌐 **PC (Web Browser):** Press `w` in the Expo CLI or open the local URL printed in the terminal (e.g. `http://localhost:8081`).
