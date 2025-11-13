import React from 'react'
import { data } from "../restApi.json"

function Qualities() {
    return (
        <section className="qualities" id="qualities">
            <div className="container">
                {
                    data[0].ourQualities.map((itmes) => (
                        <div className='card ' key={itmes.id}>
                            <img src={itmes.image} alt={itmes.title} />
                            <p className='title'>{itmes.title}</p>
                            <p className='description'>{itmes.description}</p>

                        </div >
                    ))


                }
            </div>
        </section>
    )
}

export default Qualities