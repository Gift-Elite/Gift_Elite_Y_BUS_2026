import { useState, useEffect } from 'react';
import axios from 'axios';

export const UserDashboard = () => {
  const [activeTab, setActiveTab] = useState('schedules');
  const [schedules, setSchedules] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [user, setUser] = useState(null);

  // Booking form
  const [bookingForm, setBookingForm] = useState({
    scheduleID: '',
    passengerName: '',
    passengerGender: '',
    passengerPhone: '',
    seatNumber: ''
  });

  useEffect(() => {
    fetchUser();
    fetchData();
  }, [activeTab]);

  const fetchUser = async () => {
    try {
      const response = await axios.get('http://localhost:3000/auth/me', {
        withCredentials: true
      });
      setUser(response.data.user);
    } catch (err) {
      console.error('Failed to fetch user');
    }
  };

  const fetchData = async () => {
    setLoading(true);
    setError('');
    try {
      if (activeTab === 'schedules') {
        const response = await axios.get('http://localhost:3000/schedules', {
          withCredentials: true
        });
        setSchedules(response.data);
      } else if (activeTab === 'bookings' && user) {
        const response = await axios.get(`http://localhost:3000/bookings/user/${user.userID}`, {
          withCredentials: true
        });
        setBookings(response.data);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  const handleBooking = async (e) => {
    e.preventDefault();
    if (!user) {
      setError('User not found');
      return;
    }

    try {
      await axios.post('http://localhost:3000/bookings/make', {
        scheduleID: bookingForm.scheduleID,
        userID: user.userID,
        passengerName: bookingForm.passengerName,
        passengerGender: bookingForm.passengerGender,
        passengerPhone: bookingForm.passengerPhone,
        seatNumber: bookingForm.seatNumber,
        paymentStatus: 'NOT PAID'
      }, {
        withCredentials: true
      });

      setBookingForm({
        scheduleID: '',
        passengerName: '',
        passengerGender: '',
        passengerPhone: '',
        seatNumber: ''
      });
      setError('');
      alert('Booking successful!');
      setActiveTab('bookings');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to make booking');
    }
  };

  const handleCancelBooking = async (bookingId) => {
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      try {
        await axios.delete(`http://localhost:3000/bookings/${bookingId}`, {
          withCredentials: true
        });
        fetchData();
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to cancel booking');
      }
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <div className="w-64 bg-white shadow">
        <div className="p-6">
          <h2 className="text-2xl font-bold text-gray-900">Dashboard</h2>
          {user && (
            <div className="mt-4 p-4 bg-blue-50 rounded">
              <p className="text-gray-700">Welcome, <span className="font-semibold">{user.username}</span>!</p>
            </div>
          )}
        </div>
        <nav className="space-y-2 p-4">
          <button
            className={`w-full text-left px-4 py-2 rounded ${activeTab === 'schedules' ? 'bg-blue-600 text-white' : 'hover:bg-gray-100'}`}
            onClick={() => setActiveTab('schedules')}
          >
            Browse Schedules
          </button>
          <button
            className={`w-full text-left px-4 py-2 rounded ${activeTab === 'bookings' ? 'bg-blue-600 text-white' : 'hover:bg-gray-100'}`}
            onClick={() => setActiveTab('bookings')}
          >
            My Bookings
          </button>
        </nav>
      </div>

      <div className="flex-1 p-8">
        {error && <div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded">{error}</div>}

        {activeTab === 'schedules' && (
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Available Schedules</h2>

            {loading ? (
              <p className="text-gray-600">Loading...</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {schedules.map((schedule) => (
                  <div key={schedule.scheduleID} className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-xl font-semibold text-gray-900">{schedule.routeName}</h3>
                      <span className="text-2xl font-bold text-blue-600">${schedule.ticketPrice}</span>
                    </div>

                    <div className="space-y-2 text-sm text-gray-700 mb-4">
                      <p><strong>From:</strong> {schedule.departmentPoint}</p>
                      <p><strong>To:</strong> {schedule.destination}</p>
                      <p><strong>Departure:</strong> {schedule.departureTime}</p>
                      <p><strong>Arrival:</strong> {schedule.estimatedArrivalTime}</p>
                      <p><strong>Bus:</strong> {schedule.busType} ({schedule.plateNumber})</p>
                      <p><strong>Status:</strong> <span className={`px-2 py-1 rounded text-xs font-semibold ${schedule.scheduleStatus === 'Active' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>{schedule.scheduleStatus}</span></p>
                    </div>

                    <button
                      className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
                      onClick={() => {
                        setBookingForm({ ...bookingForm, scheduleID: schedule.scheduleID });
                        setActiveTab('book');
                      }}
                    >
                      Book Now
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'bookings' && (
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">My Bookings</h2>

            {bookings.length === 0 ? (
              <p className="text-gray-600">No bookings yet.</p>
            ) : (
              <div className="overflow-x-auto bg-white rounded-lg shadow">
                <table className="w-full">
                  <thead className="bg-gray-100">
                    <tr>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Booking ID</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Passenger</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Route</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Departure</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Seat</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Payment</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Date</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookings.map((booking) => (
                      <tr key={booking.bookingID} className="border-t hover:bg-gray-50">
                        <td className="px-6 py-3 text-sm text-gray-900">{booking.bookingID}</td>
                        <td className="px-6 py-3 text-sm text-gray-900">{booking.passengerName}</td>
                        <td className="px-6 py-3 text-sm text-gray-900">{booking.routeName}</td>
                        <td className="px-6 py-3 text-sm text-gray-900">{booking.departureTime}</td>
                        <td className="px-6 py-3 text-sm text-gray-900">{booking.seatNumber}</td>
                        <td className="px-6 py-3 text-sm"><span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded text-xs">{booking.paymentStatus}</span></td>
                        <td className="px-6 py-3 text-sm text-gray-900">{new Date(booking.bookingDate).toLocaleDateString()}</td>
                        <td className="px-6 py-3 text-sm">
                          <button
                            className="text-red-600 hover:text-red-900 font-semibold"
                            onClick={() => handleCancelBooking(booking.bookingID)}
                          >
                            Cancel
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {activeTab === 'book' && (
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Make a Booking</h2>

            <form onSubmit={handleBooking} className="max-w-lg bg-white p-6 rounded-lg shadow">
              <div className="mb-4">
                <label className="block text-sm font-semibold text-gray-900 mb-2">Schedule</label>
                <select
                  value={bookingForm.scheduleID}
                  onChange={(e) => setBookingForm({ ...bookingForm, scheduleID: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                >
                  <option value="">Select Schedule</option>
                  {schedules.map((schedule) => (
                    <option key={schedule.scheduleID} value={schedule.scheduleID}>
                      {schedule.routeName} - {schedule.departureTime}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-semibold text-gray-900 mb-2">Passenger Name</label>
                <input
                  type="text"
                  value={bookingForm.passengerName}
                  onChange={(e) => setBookingForm({ ...bookingForm, passengerName: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div className="mb-4">
                <label className="block text-sm font-semibold text-gray-900 mb-2">Gender</label>
                <select
                  value={bookingForm.passengerGender}
                  onChange={(e) => setBookingForm({ ...bookingForm, passengerGender: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-semibold text-gray-900 mb-2">Phone</label>
                <input
                  type="tel"
                  value={bookingForm.passengerPhone}
                  onChange={(e) => setBookingForm({ ...bookingForm, passengerPhone: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div className="mb-4">
                <label className="block text-sm font-semibold text-gray-900 mb-2">Seat Number</label>
                <input
                  type="number"
                  value={bookingForm.seatNumber}
                  onChange={(e) => setBookingForm({ ...bookingForm, seatNumber: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div className="flex gap-3">
                <button type="submit" className="flex-1 bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition font-semibold">
                  Confirm Booking
                </button>
                <button type="button" onClick={() => setActiveTab('schedules')} className="flex-1 bg-gray-300 text-gray-900 py-2 rounded hover:bg-gray-400 transition font-semibold">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserDashboard;
