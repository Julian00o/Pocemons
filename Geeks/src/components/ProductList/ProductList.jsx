import React from 'react'
import Card from '../Card/Card'
import './List.css'

function Pocemons({ list }) {
  return (
    <section className="productSection">
      <div>
        {list?.map((item) => (
          <Card key={item.name} data={item} />
        ))}
      </div>
    </section>
  )
}

export default Pocemons

