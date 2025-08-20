import { useState } from 'react'
import reactLogo from './assets/react.svg'
import './App.css'
import Die from './components/Die.jsx'
import {nanoid} from 'nanoid'
import Confetti from 'react-confetti'

export default function App() {

  const [dice, setDice] = useState(()=>generateAllNewDice())

  const gameWon = dice.every(die => die.isHeld) &&
        dice.every(die => die.value === dice[0].value)



  function generateAllNewDice() {
    const newDice = []
    for (let i = 0; i < 10; i++) {
        const rand = Math.ceil(Math.random() * 6)
        newDice.push({value:rand,
          isHeld:false,
          id:nanoid()

        })
    }
    return newDice

}
function hold(id) {
  setDice(oldDice => {
      return oldDice.map(die => {
          return die.id === id ?
              {...die, isHeld: !die.isHeld} :
              die
      })
  })
}

const diceElements = dice.map(dieObj => <Die
  key={dieObj.id}
  value={dieObj.value}
  isHeld={dieObj.isHeld}
  hold={hold}
  id={dieObj.id}
/>)

function rollDice() {
 if(!gameWon){
  setDice(oldDice => oldDice.map(die => 
    die.isHeld ?
        die :
        { ...die, value: Math.ceil(Math.random() * 6) }
))
 }
 else{
  setDice(generateAllNewDice())
 }
}
  return (
  <main>
    {gameWon && <Confetti />}
    <h1 className="title">Tenzies</h1>
    <p className="instructions">Roll until all dice are the same. Click each die to freeze it at its current value between rolls.</p>
   <div className="dice-container">
   {diceElements}

   </div>

   <button onClick={rollDice}>{gameWon ? "New Game" : "Roll"}</button>
  </main>
  )
}

