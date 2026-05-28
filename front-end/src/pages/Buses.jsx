import { useState } from "react";

export const Buses = () => {
  const [buses] = useState([
    { id: 1, plateNumber: 'BUS-001', totalSeats: 50, busType: 'Coaster' },
    { id: 2, plateNumber: 'BUS-002', totalSeats: 45, busType: 'Coach' },
    { id: 3, plateNumber: 'BUS-003', totalSeats: 60, busType: 'Express' }
  ]);

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Our Buses</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {buses.map((bus) => (
            <div key={bus.id} className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition">
              <div className="text-center mb-4">
                <h3 className="text-2xl font-bold text-blue-600">{bus.plateNumber}</h3>
              </div>
              <div className="space-y-3 text-gray-700">
                <p><strong>Type:</strong> {bus.busType}</p>
                <p><strong>Seats:</strong> {bus.totalSeats}</p>
              </div>
              <button className="w-full mt-4 bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition font-semibold">
                View Details
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Buses;
