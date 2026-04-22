import React, { useState } from "react";

function App() {
  const [users] = useState([
    { id: 1, name: "Gaurav", age: 22, course: "BCA" },
    { id: 2, name: "Rahul", age: 23, course: "BBA" },
    { id: 3, name: "Amit", age: 21, course: "MBA" },
    { id: 4, name: "Sneha", age: 22, course: "MCA" },
    { id: 5, name: "Pooja", age: 20, course: "BCA" },
    { id: 6, name: "Rohit", age: 24, course: "MBA" },
    { id: 7, name: "Neha", age: 23, course: "BBA" },
    { id: 8, name: "Kiran", age: 22, course: "MCA" },
    { id: 9, name: "Anjali", age: 21, course: "BCA" },
    { id: 10, name: "Vikas", age: 25, course: "MBA" },
  ]);

  const [filter, setFilter] = useState("ALL");

  // Filter logic
  const filteredUsers =
    filter === "ALL"
      ? users
      : users.filter((user) => user.course === filter);

  return (
    <div className="p-5">
      
      {/* Buttons */}
      <div className="mb-4 space-x-2">
        <button onClick={() => setFilter("ALL")} className="bg-gray-500 text-white px-3 py-1">
          All
        </button>
        <button onClick={() => setFilter("BCA")} className="bg-blue-500 text-white px-3 py-1">
          BCA
        </button>
        <button onClick={() => setFilter("MCA")} className="bg-green-500 text-white px-3 py-1">
          MCA
        </button>
        <button onClick={() => setFilter("MBA")} className="bg-red-500 text-white px-3 py-1">
          MBA
        </button>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {filteredUsers.map((user) => (
          <div key={user.id} className="border p-4 shadow rounded">
            <h2>Name: {user.name}</h2>
            <p>Age: {user.age}</p>
            <p>Course: {user.course}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;