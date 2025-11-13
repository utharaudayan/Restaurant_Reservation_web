
import React, { useState } from "react";
import { HiOutlineArrowCircleRight } from "react-icons/hi";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

function Reservation() {
  const [FirstName, setFirstName] = useState("");
  const [LastName, setLastName] = useState("");
  const [Email, setEmail] = useState("");
  const [PhoneNumber, setPhoneNumber] = useState("");
  const [Address, setAddress] = useState("");
  const [time, settime] = useState("");
  const [Date, setDate] = useState("");
  const [SpecialRequirment, setSpecialRequirment] = useState("");
  const navigation = useNavigate();

  const handleReservation = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post("http://localhost:3000/api/application", {
        FirstName,
        LastName,
        Email,
        PhoneNumber,
        Address,
        time,
        Date,
        SpecialRequirment,
      });
      toast.success(data.message);
      setFirstName("");
      setLastName("");
      setEmail("");
      setPhoneNumber("");
      settime("");
      setAddress("");
      setDate("");
      setSpecialRequirment("");
      navigation("/success");
    } catch (error) {
      toast.error(error.response?.data?.message || "Reservation failed");
    }
  };

  return (
    <section className="bg-gray-50 py-12 px-4 md:px-10 " style={{ backgroundImage: "url('/background.svg')" }}>
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        {/* Image Section */}
        <div className="hidden md:block">
          <img src="/reservation.png" alt="Reservation" className="w-full rounded-lg shadow-md" />
        </div>

        {/* Form Section */}
        <div className="bg-white p-8 rounded-lg shadow-lg">
          <h2 className="text-3xl font-bold mb-2 text-gray-800">Make Reservation</h2>
          <p className="text-sm text-gray-500 mb-6">For further details please call</p>

          <form onSubmit={handleReservation} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="First Name"
                value={FirstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="border border-gray-300 rounded px-4 py-2 w-full"
                required
              />
              <input
                type="text"
                placeholder="Last Name"
                value={LastName}
                onChange={(e) => setLastName(e.target.value)}
                className="border border-gray-300 rounded px-4 py-2 w-full"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="date"
                value={Date}
                onChange={(e) => setDate(e.target.value)}
                className="border border-gray-300 rounded px-4 py-2 w-full"
                required
              />
              <input
                type="time"
                value={time}
                onChange={(e) => settime(e.target.value)}
                className="border border-gray-300 rounded px-4 py-2 w-full"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="email"
                placeholder="Email"
                value={Email}
                onChange={(e) => setEmail(e.target.value)}
                className="border border-gray-300 rounded px-4 py-2 w-full"
                required
              />
              <input
                type="tel"
                placeholder="Phone Number"
                value={PhoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                className="border border-gray-300 rounded px-4 py-2 w-full"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <textarea
                placeholder="Address"
                value={Address}
                onChange={(e) => setAddress(e.target.value)}
                rows={4}
                className="border border-gray-300 rounded px-4 py-2 w-full resize-none"
              />
              <textarea
                placeholder="Special Requirements"
                value={SpecialRequirment}
                onChange={(e) => setSpecialRequirment(e.target.value)}
                rows={4}
                className="border border-gray-300 rounded px-4 py-2 w-full resize-none"
              />
            </div>

            <div className=" flex justify-center gap-7">
              <button
                type="submit"
                className="flex  justify-center items-center  mt-7 gap-2 bg-black text-white px-8 py-4 rounded-full hover:bg-gray-700 transition"
              >
                Reserve Now <HiOutlineArrowCircleRight className="text-xl" />
              </button>
            </div>


          </form>
        </div>
      </div>
    </section>
  );
}

export default Reservation;

