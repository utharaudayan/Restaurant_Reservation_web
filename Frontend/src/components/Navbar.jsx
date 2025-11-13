import React, { useState } from 'react'
import { Link } from "react-scroll";
import { GiHamburgerMenu } from "react-icons/gi";
import { data } from "../restApi.json"
import { NavLink } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

// const navigate=useNavigate()


function Navbar() {
  const [show, setShow] = useState(false);

  return (
    <nav className="shadow-md px-6 py-4 bg-white">
      <div className="flex items-center justify-between">
        <div className="text-2xl font-bold text-gray-800">KINGDOM</div>

        {/* Hamburger Icon */}
        <div className="md:hidden">
          <button onClick={() => setShow(!show)}>
            <GiHamburgerMenu className="text-2xl text-gray-700" />
          </button>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-6 text-gray-600 font-medium">
          <li><NavLink to="/">HOME</NavLink></li>
          <li><NavLink to="/about">ABOUTUS</NavLink></li>
          <li><NavLink to="/services">SERVICES</NavLink></li>
          <li><NavLink to="/teams">TEAMS</NavLink></li>
          <li><NavLink to="/reservation">RESERVATION</NavLink></li>
          <li>
            <NavLink to="/menu">
              <button className="bg-black text-white px-4 py-2 rounded-2xl hover:bg-blue-700 transition">
                OUR MENU
              </button>
            </NavLink>
          </li>
        </ul>
      </div>

      {/* Mobile Menu */}
      {show && (
        <ul className="flex flex-col gap-4 mt-4 text-gray-600 font-medium md:hidden">
          <li><NavLink to="/" onClick={() => setShow(false)}>HOME</NavLink></li>
          <li><NavLink to="/about" onClick={() => setShow(false)}>ABOUTUS</NavLink></li>
          <li><NavLink to="/services" onClick={() => setShow(false)}>SERVICES</NavLink></li>
          <li><NavLink to="/teams" onClick={() => setShow(false)}>TEAMS</NavLink></li>
          <li><NavLink to="/reservation" onClick={() => setShow(false)}>RESERVATION</NavLink></li>
          <li>
            <NavLink to="/menu" onClick={() => setShow(false)}>
              <button className="bg-black text-white px-4 py-2 rounded-2xl hover:bg-blue-700 transition">
                OUR MENU
              </button>
            </NavLink>
          </li>
        </ul>
      )}
    </nav>
  );
}

export default Navbar;


// function Navbar() {
//   const [show, setShow] = useState(false);
//   return (
//     <>
//       <nav className='flex  items-center justify-between  shadow-md '>
//         <div className="logo">KINGDOM</div>
//         <div className="navigation justify-between">
//           <ul className='flex gap-6 text-gray-600 font-medium'>


//             <li><NavLink to="/">HOME</NavLink></li>
//             <li><NavLink to="/about">ABOUTUS</NavLink></li>
//             <li><NavLink to="/services">SERVICES</NavLink></li>
//             <li><NavLink to="/teams">TEAMS</NavLink></li>
//             <li><NavLink to="/reservation">RESERVATION</NavLink></li>
//             <li className='bg-black text-white  text-1xl px-4 py-2 rounded-2xl hover:bg-blue-700 transition'><NavLink to="/menu" ><button  >OUR MENU</button></NavLink></li>
//           </ul>

//         </div>
//       </nav>
//     </>
//   )
// }

// export default Navbar