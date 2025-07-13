import { useState } from 'react'
import React from 'react'
import './App.css'

function App() {
  const [board, setBoard] = useState(Array(9).fill(null))
  const [isXTurn, setIsXTurn] = useState(true)

  const winningCombos = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
  ]

  function winner(squares) {
    for (let combo of winningCombos) {
      const [a, b, c] = combo
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a]
      }
    }
    return null
  }

  function handleClickBoard(index) {
    if (board[index] || winner(board)) return

    const updatedBoard = [...board]
    updatedBoard[index] = isXTurn ? 'X' : 'O'
    setBoard(updatedBoard)
    setIsXTurn(!isXTurn)
  }

  function getStatus() {
    const win = winner(board)
    if (win) return `Winner: ${win}`
    if (board.every(square => square !== null)) return "It's a Draw"
    return `Next Player: ${isXTurn ? 'X' : 'O'}`
  }

  function reset() {
    setBoard(Array(9).fill(null))
    setIsXTurn(true)
  }

  return (
    <div className='min-h-screen bg-gray-950 flex items-center justify-center text-center'>
      <div className='w-full max-w-[450px] mx-5'>
        <h1 className='text-5xl text-white mb-8 text-center'>
          Tic Tac Toe
        </h1>

        <div className={`text-center mb-6 ${winner(board) ? "text-2xl font-bold text-green-600 animate-bounce" : "text-white text-xl"}`}>
          {getStatus()}
        </div>

        <div className='grid grid-cols-3 gap-1 rounded-xl overflow-hidden mb-6'>
          {board.map((value, index) => (
            <button
              key={index}
              onClick={() => handleClickBoard(index)}
              className='w-full aspect-square text-white text-3xl font-bold bg-gray-800 hover:bg-gray-700 transition-all duration-200'
            >
              {value}
            </button>
          ))}
        </div>

        <button
          onClick={reset}
          className='w-full py-3 text-lg text-white border rounded-xl hover:bg-gray-800 transition-colors duration-200'
        >
          NEW GAME
        </button>
      </div>
    </div>
  )
}

export default App
 

