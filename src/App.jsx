import {useState} from "react"
import Die from "./Die"
import "./App.css"


function generateNewDie() {
    return {
      value: Math.floor(Math.random()*6) +1,
      isHeld: false,
      id: crypto.randomUUID()
    }
  }

  function generateAllNewDice() {
    const newDice = []

    for (let i = 0; i<10;i++){
      newDice.push(generateNewDie())
    }

    return newDice
  }


function App() {
   
 const [dice,setDice] = useState(generateAllNewDice)

 const won = dice.every(die =>die.isHeld) && dice.every(die => die.value === dice[0].value)

 function  rollDice(){
  setDice( oldDice => oldDice.map(die => 
    die.isHeld ? die : generateNewDie()
  )

  )
 }

 function holdDice(id) {
  setDice(oldDice => 
     oldDice.map(die =>
         die.id === id ? {...die, isHeld: !die.isHeld} : die
     )
  )
 }

 function newGame() {
  setDice(generateAllNewDice())
}
  

  return (
    <main>
      <h1 aria-live="polite">{won ? "You won!" : "Tenzies"}</h1>
      <p>
  { won ? "Click on New Game to continue playing" : "Roll until all dice are the same. Click each die to freeze it at its current value between rolls."}
</p>
      
      <div className="die-container">
      {dice.map(die => (
        <Die 
             key = {die.id}
             value={die.value}
             isHeld={die.isHeld}
             hold = {() => holdDice(die.id)}
        />
      ))}
      </div>

      <button onClick={won ? newGame : rollDice}>
        {won ? "New Game" : "Roll"}
      </button>

    </main>
  )
}

export default App
