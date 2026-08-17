# 🎲 Tenzies

A fun and interactive **Tenzies dice game** built with React.

The goal is simple: roll the dice until all 10 dice show the same number. Players can hold individual dice between rolls to keep their values while rolling the remaining dice.

## 🎮 Live Demo

[Add your deployed project link here]

## 📸 Preview

[Add a screenshot or GIF of your game here]

## ✨ Features

- 🎲 Roll 10 dice
- 🖱️ Click individual dice to hold or release them
- 🔄 Held dice remain unchanged when rolling
- 🏆 Automatic win detection
- 🎉 New Game functionality
- 🎨 Responsive and interactive UI
- ⌨️ Keyboard-accessible controls
- ♿ Accessibility improvements using ARIA attributes

## 🛠️ Technologies Used

- **React**
- **JavaScript**
- **Vite**
- **CSS**
- **HTML**

## 🧠 React Concepts Practiced

This project was built as a learning project to practice core React concepts.

### Components

The UI is divided into reusable components, including the main `App` component and individual `Die` components.

### Props

The `App` component passes information to each `Die` component:

```jsx
<Die
  value={die.value}
  isHeld={die.isHeld}
  hold={() => holdDice(die.id)}
/>
```

### State with `useState`

The dice are stored in React state so changes automatically update the UI.

```jsx
const [dice, setDice] = useState(generateAllNewDice)
```

### Arrays of Objects

Each die is represented as an object:

```javascript
{
  value: 4,
  isHeld: false,
  id: "unique-id"
}
```

This allows each die to store multiple pieces of information.

### `.map()`

The dice array is mapped into individual `Die` components:

```jsx
dice.map(die => (
  <Die
    key={die.id}
    value={die.value}
    isHeld={die.isHeld}
    hold={() => holdDice(die.id)}
  />
))
```

### Immutable State Updates

The project uses `map()` and the spread operator to update state without directly mutating existing objects.

```jsx
setDice(oldDice =>
  oldDice.map(die =>
    die.id === id
      ? { ...die, isHeld: !die.isHeld }
      : die
  )
)
```

### Derived State

The win condition is calculated from the existing dice state instead of being stored as separate state.

```jsx
const won =
  dice.every(die => die.isHeld) &&
  dice.every(die => die.value === dice[0].value)
```

### Lazy State Initialization

The initial dice are generated using lazy state initialization:

```jsx
useState(generateAllNewDice)
```

### Conditional Rendering

The UI changes depending on the game state:

```jsx
{won ? "New Game" : "Roll"}
```

### Event Handling

User interactions are handled using React event handlers such as:

```jsx
onClick={rollDice}
```

and:

```jsx
onClick={props.hold}
```

## 🎯 How to Play

1. Start with 10 randomly generated dice.
2. Click any die to hold it.
3. Click **Roll** to roll all unheld dice.
4. Continue holding matching dice and rolling the others.
5. Get all 10 dice to the same value.
6. Hold all 10 dice.
7. You win!
8. Click **New Game** to start over.

## 📂 Project Structure

```text
tenzies/
├── public/
├── src/
│   ├── App.jsx
│   ├── App.css
│   ├── Die.jsx
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── index.html
├── package.json
└── README.md
```

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone <your-repository-url>
```

### 2. Navigate into the project

```bash
cd tenzies
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

## 📚 What I Learned

Building Tenzies helped me understand how React can be used to create an interactive application where the UI is driven by state.

The most important concept from this project was:

> **State → UI**

User interactions update state, React re-renders the components, and the UI reflects the new state.

## 🔮 Possible Future Improvements

- Track the number of rolls
- Track game time
- Add a best-score system
- Add dice animations
- Add dice face graphics instead of numbers
- Add sound effects
- Add a winning animation
- Save high scores using local storage

## 👨‍💻 Author

**Saurabh Tiwari**

B.Tech Computer Science & Engineering student

---

⭐ If you like the project, consider giving the repository a star!

