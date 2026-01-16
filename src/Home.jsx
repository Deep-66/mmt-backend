import React from "react";

const Home = ({ onLogout }) => {
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  return (
    <div className="min-h-screen bg-gray-100">
      
      {/* Navbar */}
      <nav className="bg-white shadow-md px-8 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-blue-600">MakeMyTrip</h1>
        <div className="space-x-6 text-gray-700 font-medium flex items-center">
          <a href="#">Flights</a>
          <a href="#">Hotels</a>
          <a href="#">Trains</a>
          <a href="#">Buses</a>
          <span className="text-blue-600 font-bold">{user.fullName || "User"}</span>
          <button
            onClick={onLogout}
            className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
          >
            Logout
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="bg-gradient from-blue-600 to-blue-400 text-white py-16 text-center">
        <h2 className="text-4xl font-bold mb-4">
          Book Flights, Hotels & Holidays
        </h2>
        <p className="text-lg">
          Trusted by millions of travellers across India
        </p>
      </div>

      {/* Search Box */}
      <div className="bg-white max-w-6xl mx-auto p-6 rounded-xl shadow-lg -mt-10">
        
        {/* Tabs */}
        <div className="flex justify-around mb-6 font-semibold text-gray-600">
          <button className="text-blue-600 border-b-2 border-blue-600">
            Flights
          </button>
          <button>Hotels</button>
          <button>Trains</button>
          <button>Buses</button>
        </div>

        {/* Inputs */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <input
            type="text"
            placeholder="From"
            className="border p-3 rounded-md"
          />
          <input
            type="text"
            placeholder="To"
            className="border p-3 rounded-md"
          />
          <input
            type="date"
            className="border p-3 rounded-md"
          />
          <button className="bg-blue-600 text-white rounded-md font-bold hover:bg-blue-700">
            Search
          </button>
        </div>
      </div>

      {/* Offers Section */}
      <div className="max-w-6xl mx-auto mt-16 px-4">
        <h3 className="text-2xl font-bold mb-6">Exclusive Offers</h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow">
            <h4 className="font-bold text-lg mb-2">Flight Offers</h4>
            <p className="text-gray-600">
              Up to ₹3000 OFF on domestic flights
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <h4 className="font-bold text-lg mb-2">Hotel Deals</h4>
            <p className="text-gray-600">
              Save up to 40% on luxury hotels
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <h4 className="font-bold text-lg mb-2">Holiday Packages</h4>
            <p className="text-gray-600">
              Best international holiday packages
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white text-center py-6 mt-16">
        <p>© 2026 MakeMyTrip Clone. All Rights Reserved.</p>
      </footer>
    </div>
  );
};

export default Home;
