import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { HiOutlineArrowNarrowRight} from "react-icons/hi";


function Success() {
  const [countDown, setCountDown] = useState(10)
  const navigate = useNavigate()

  useEffect(() => {
    const timeoutId = setInterval(() => {
      setCountDown((prev) => {
        if (prev === 1) {
          clearInterval(timeoutId)
          navigate("/")
        }
        return prev - 1;
      })
      return () => clearInterval(timeoutId)

    }, 1000)
  }, [countDown])


  return (
    <>

<section className='notFound'>
  <div className="container">
    <img src="/sandwich.png" alt="succes_page" />
    <h1>Redirectiong to Home {countDown} second.....</h1>
    <Link to="/">Backe to Home <span><HiOutlineArrowNarrowRight /></span></Link>
  </div>
</section>
    </>
  )
}

export default Success