import React from 'react'
import { HiOutlineArrowNarrowRight} from "react-icons/hi";
import { Link } from 'react-router-dom'

function NoteFound() {
  return (
    <>
      <section className='notFound  justify-center '>
        <div className='container'>
          <img src="/notFound.svg" alt="not_found" />
          <h1 className=' text-3xl'>LOOKS LIKE YOU'R LOST</h1>
          <p>we cant seem to find the page your looking for</p>

          <Link to="/"> GO BACK TO HOME  <span>
            <HiOutlineArrowNarrowRight/>
          </span>
          </Link>
        </div>
      </section>
    </>
  )
}

export default NoteFound