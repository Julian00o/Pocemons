import React from 'react'
import "./Card.css"
import { Link } from 'react-router-dom'

function Card({ data }) {
  const id = data.url.split("/").filter(Boolean).pop()

  return (
    <Link className='PocemonsCard'>
      <div className='SuperBoss'>
      <div className='DivBoss'>
      <img
        src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`}
        alt={data.name}
        className='PocemonsImage'
      />
      <h3 className='PocemonsText'>{data.name}</h3>
      </div>
      </div>
    </Link>
  )
}

export default Card

