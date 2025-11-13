import React from 'react'
import { data } from "../restApi.json"

function Services() {
  return (
    <div className="who_are_we">
      <div className="container">
        <div className="text_banner">
          {
            data[0].who_we_are.slice(0, 2).map((item) => (
              <div className="card" key={item.id}>
                <h1 className='heading'>{item.number}</h1>
                <p>{item.title}</p>
              </div>

            ))

          }
        </div>
        <div className="image_banner">
          <img  className="  gradient_bg " src="/center.svg" alt="center"  />
          <img   src="/foodRecipe.png" alt="who_we_are" />
        </div>
         <div className="text_banner">
          {
            data[0].who_we_are.slice( 2).map((item) => (
              <div className="card" key={item.id}>
                <h1 className='heading'>{item.number}</h1>
                <p>{item.title}</p>
              </div>

            ))

          }
        </div>
      </div>
    </div>
  )
}

export default Services