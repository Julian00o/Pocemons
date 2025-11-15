import React, { useState, useEffect } from 'react'
import Card from '../components/Card/Card'
import { ApiClient } from '../Axios/ApiClient'

function Home() {
  const [pokemons, setPokemons] = useState([])

  async function getPokemon() {
    try {
      const res = await ApiClient.get("/pokemon?limit=20")
      setPokemons(res.data.results)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    getPokemon()
  }, [])

  return (
    <div className="cards-container">
      {pokemons.map((pokemon, index) => (
        <Card key={index} data={pokemon} />
      ))}
    </div>
  )
}

export default Home



