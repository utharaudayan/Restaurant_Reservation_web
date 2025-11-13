import React from "react";

import {Link} from "react-router-dom"
import { HiOutlineArrowCircleRight } from "react-icons/hi"

function Aboutus() {
  return (
    <section className="about">
      <div className="container">
        <div className="banner">
          <div className="top ">
            <h1 className="text-4xl heading">ABOUT US</h1>
            <p className="text-4xl ">The Only Thing we Are serios about is food.</p>
          </div>
          <p className="mid">
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Tenetur
            aspernatur voluptates nobis tempore molestias cupiditate. Lorem
            ipsum, dolor sit amet consectetur adipisicing elit. Fugit nam
            perspiciatis et quisquam ea voluptas debitis totam sapiente, omnis
            accusamus ipsum fuga dicta ducimus culpa id nostrum porro
            reprehenderit vitae?
          </p>


          <Link to={"/menu"}>Explore Menu <span>
            <HiOutlineArrowCircleRight />
          </span></Link>
        </div>
        <div>
          <img className="w-xl h-122 rounded-3xl" src="/spices.jpg" alt="about " />
        </div>
      </div>
    </section>
  );
}

export default Aboutus;
