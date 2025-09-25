import React, { useState } from "react";
import useAuth from "../../hooks/useAuth";
import { useNavigate } from "react-router-dom";

const BookingModal = ({ isOpen, onClose, children }) => {
  const { user, slots, service, staff, slot, setSlot } = useAuth();
  const [bookingError, setBookingError] = useState("");
  const navigate = useNavigate();
  const bookNow = async () => {
    if (user.email) {
      if (slot.label) {
        const btn = document.getElementById("pay_now");
        btn.innerText = "Processing payment...";
        btn.disabled = true;
        const trx_id = await generateTransactionId();
        const formData = {
          date: new Date().toISOString().split("T")[0],
          email: user.email,
          name: user.name,
          service,
          staff,
          slot,
          trx_id,
          status: "pending",
        };
        console.log(formData);
        const fetchData = async () => {
          try {
            const response = await fetch(`http://localhost:5000/bookings`, {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify(formData),
            });
            const result = await response.json();
            if (result.status) {
              payNow(staff.rate, trx_id);
            } else {
              setBookingError(result.message);
            }
          } catch (err) {}
        };
        fetchData();
      }
    } else {
      navigate("/login");
    }
  };
  async function generateTransactionId(prefix = "TX") {
    const timeStamp = Date.now();
    const randomNumber = Math.floor(Math.random() * 9000 + 1000);
    const transactionId = `${prefix}-${timeStamp}-${randomNumber}`;
    return transactionId;
  }

  function timeChanger(timeString) {
    const [hours, minutes] = timeString.split(":");
    const changedHours = hours % 12 || 12;
    const period = hours < 12 ? "AM" : "PM";
    return `${changedHours}:${minutes} ${period}`;
  }
  const payNow = (amount, trx_id) => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          `http://localhost:5000/pay/${amount}/${trx_id}`
        );
        const result = await response.json();
        if (result.status) {
          window.location.replace(`${result.payment_link}`);
        } else {
          console.log(result);
        }
      } catch (err) {
        fetchData();
        // console.log(err);
      }
    };
    fetchData();
  };
  return (
    <div
      className={`fixed inset-0 z-10 flex items-center justify-center overflow-x-hidden overflow-y-auto transition-opacity duration-300 ease-in-out ${
        isOpen ? "" : "hidden"
      }`}
    >
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black opacity-50 z-0"
        onClick={onClose}
      ></div>
      {/* Modal Content */}
      <div className="relative bg-white rounded-lg w-96 opacity-100 z-10">
        {/* Header and Close Button */}
        <div className="flex items-center justify-between p-4 md:p-5 border-b rounded-t">
          <h3 className="text-lg font-semibold ">Available Slots</h3>
          <button
            onClick={onClose}
            className="text-white bg-blue-500 hover:bg-blue-700 rounded-full p-1 focus:outline-none ms-auto inline-flex justify-center items-center"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              className="w-6 h-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
        {/* Slot selection and error */}
        <div className="p-4 md:p-5 ">
          <p className="text-gray-900 ">Select your slot</p>
          <p className="text-rose-700 text-sm">{bookingError}</p>
          <ul className="space-y-4 mb-4 max-h-80 overflow-auto px-2 mt-4 text-white">
            {slots.length > 0 &&
              slots.map((slotItem) => (
                <li key={slotItem._id}>
                  <button
                    onClick={() => {
                      setSlot(slotItem);
                    }}
                    className="inline-flex items-center justify-between w-full p-5 text-white bg-white border border-gray-200 rounded-lg cursor-pointer hover:text-white hover:bg-gray-50 transition-colors duration-200 shadow-sm"
                  >
                    <div className="block text-left">
                      <div className="w-full text-lg font-semibold">
                        {slotItem.label}
                      </div>
                      <div className="w-full text-gray-300">
                        {timeChanger(slotItem.start_time)} -{" "}
                        {timeChanger(slotItem.end_time)}
                      </div>
                    </div>
                  </button>
                </li>
              ))}
          </ul>

          {/* Selected Slot Display */}
          {slot && slot.label && (
            <div className="mb-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <h4 className="text-sm font-medium text-blue-800 mb-1">
                Selected Slot:
              </h4>
              <div className="text-blue-900">
                <div className="font-semibold">{slot.label}</div>
                <div className="text-sm text-blue-700">
                  {timeChanger(slot.start_time)} - {timeChanger(slot.end_time)}
                </div>
              </div>
            </div>
          )}

          <button
            id="pay_now"
            onClick={bookNow}
            className="text-white inline-flex w-full justify-center bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center "
          >
            Select Slots and Pay Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookingModal;
