import React from 'react'
import { data } from '../restApi.json'

function OurMenu() {
  return (
    <div className="menu"  style={{ backgroundImage: "url('/background.svg')" }}>
      <div className="container">
        <div className='heading_section'>
          <h1 className='heading'>POPULAR DISHES</h1>
          <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Harum illum architecto ut hic quas? Veniam.</p>
        </div>
        <div className="dishes_container">
          {
          data[0].dishes.map((items)=>(
            <div className="card" key={items.id}>
              <img src={items.image} alt={items.title} />
              <h3>{items.title}</h3>
              <button>{items.category}</button>
            </div>
          ))
          
          }

        </div>
        
      </div>

    </div>
  )
}

export default OurMenu