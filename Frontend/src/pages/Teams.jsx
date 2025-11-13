import React from "react";
import { data } from "../restApi.json";

function Teams() {
  return (
    <div className="team"  style={{ backgroundImage: "url('/background.svg')" }}>
      <div className="container">
        <div className="heading_section">
          <h1>OUR TEAM</h1>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsa,
            labore molestias porro suscipit cumque necessitatibus dolorem
            laudantium iure nulla minus ducimus officia, architecto error magni
            assumenda! Vero blanditiis aspernatur doloremque.
          </p>
        </div>
        <div className="team_container">
          {
            data[0].team.map((elements)=>(
              <div className="card" key={elements.id}>
                <img src={elements.image} alt={elements.name} />
                <h3>{elements.name}</h3>
                <p>{elements.designation}</p>
              </div>
            ))
          }
        </div>
      </div>
    </div>
  );
}

export default Teams;
