"use client"
import React from 'react'
import { useState } from 'react'

function GameList() {
    let [game, setGame] = useState("")
    let [games, setGames] = useState<string[]>([])

    function AddFavorite() {
        let newGames = [...games]
        newGames.push(game)
        setGames(newGames)
        console.log(games)
    }

    return (
    <div>
        <input className='border-1' type="text" name="favgame" onChange={e => setGame(e.target.value)}/>
        <button className='border-1 ' type="submit" name="favgame" onClick={AddFavorite}>glop</button>
        <ul>
            {games.map((g, i) => {
                return (
                    <li key={i}>{g}</li>
            )
            })}
        </ul>
    </div>
  )
}

export default GameList