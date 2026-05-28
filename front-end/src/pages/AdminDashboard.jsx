import { useState, useEffect } from 'react';
import axios from 'axios';

export const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('buses');
  const [buses, setBuses] = useState([]);
  const [schedules, setSchedules] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Form states
  const [busForm, setBusForm] = useState({ plateNumber: '', totalSeats: '', busType: '' });
  const [scheduleForm, setScheduleForm] = useState({
    BusID: '',
    routeName: '',
    departmentPoint: '',
    destination: '',
    departureTime: '',
    estimatedArrivalTime: '',
    ticketPrice: '',
    scheduleStatus: 'Active'
  });

  useEffect(() => {
    fetchData();
  }, [activeTab]);

  const fetchData = async () => {
    setLoading(true);
    setError('');
    try {
      if (activeTab === 'buses') {
        const response = await axios.get('http://localhost:3000/buses', {
          withCredentials: true
        });
        setBuses(response.data);
      } else if (activeTab === 'schedules') {
        const response = await axios.get('http://localhost:3000/schedules', {
          withCredentials: true
        });
        setSchedules(response.data);
      } else if (activeTab === 'users') {
        const response = await axios.get('http://localhost:3000/users', {
          withCredentials: true
        });
        setUsers(response.data);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  const handleAddBus = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:3000/buses/add', busForm, {
        withCredentials: true
      });
      setBusForm({ plateNumber: '', totalSeats: '', busType: '' });
      fetchData();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add bus');
    }
  };

  const handleDeleteBus = async (busId) => {
    if (window.confirm('Are you sure?')) {
      try {
        await axios.delete(`http://localhost:3000/buses/${busId}`, {
          withCredentials: true
        });
        fetchData();
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to delete bus');
      }
    }
  };

  const handleAddSchedule = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:3000/schedules/add', scheduleForm, {
        withCredentials: true
      });
      setScheduleForm({
        BusID: '',
        routeName: '',
        departmentPoint: '',
        destination: '',
        departureTime: '',
        estimatedArrivalTime: '',
        ticketPrice: '',
        scheduleStatus: 'Active'
      });
      fetchData();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add schedule');
    }
  };

  const handleDeleteSchedule = async (scheduleId) => {
    if (window.confirm('Are you sure?')) {
      try {
        await axios.delete(`http://localhost:3000/schedules/${scheduleId}`, {
          withCredentials: true
        });
        fetchData();
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to delete schedule');
      }
    }
  };

  const handleDeleteUser = async (userId) => {
    if (window.confirm('Are you sure?')) {
      try {
        await axios.delete(`http://localhost:3000/users/${userId}`, {
          withCredentials: true
        });
        fetchData();
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to delete user');
      }
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <div className="w-64 bg-white shadow">
        <div className="p-6">
          <h2 className="text-2xl font-bold text-gray-900">Admin Panel</h2>
        </div>
        <nav className="space-y-2 p-4">
          <button
            className={`w-full text-left px-4 py-2 rounded font-semibold transition ${activeTab === 'buses' ? 'bg-blue-600 text-white' : 'hover:bg-gray-100'}`}
            onClick={() => setActiveTab('buses')}
          >
            Buses
          </button>
          <button
            className={`w-full text-left px-4 py-2 rounded font-semibold transition ${activeTab === 'schedules' ? 'bg-blue-600 text-white' : 'hover:bg-gray-100'}`}
            onClick={() => setActiveTab('schedules')}
          >
            Schedules
          </button>
          <button
            className={`w-full text-left px-4 py-2 rounded font-semibold transition ${activeTab === 'users' ? 'bg-blue-600 text-white' : 'hover:bg-gray-100'}`}
            onClick={() => setActiveTab('users')}
          >
            Users
          </button>
        </nav>
      </div>

      <div className="flex-1 p-8">
        {error && <div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded">{error}</div>}

        {activeTab === 'buses' && (
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Manage Buses</h2>

            <form onSubmit={handleAddBus} className="mb-8 bg-white p-6 rounded-lg shadow max-w-lg">
              <div className="mb-4">
                <input
                  type="text"
                  placeholder="Plate Number"
                  value={busForm.plateNumber}
                  onChange={(e) => setBusForm({ ...busForm, plateNumber: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div className="mb-4">
                <input
                  type="number"
                  placeholder="Total Seats"
                  value={busForm.totalSeats}
                  onChange={(e) => setBusForm({ ...busForm, totalSeats: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div className="mb-4">
                <input
                  type="text"
                  placeholder="Bus Type"
                  value={busForm.busType}
                  onChange={(e) => setBusForm({ ...busForm, busType: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition font-semibold">
                Add Bus
              </button>
            </form>

            <div className="bg-white rounded-lg shadow overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Bus ID</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Plate</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Seats</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Type</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {buses.map((bus) => (
                    <tr key={bus.BusID} className="border-t hover:bg-gray-50">
                      <td className="px-6 py-3 text-sm text-gray-900">{bus.BusID}</td>
                      <td className="px-6 py-3 text-sm text-gray-900">{bus.plateNumber}</td>
                      <td className="px-6 py-3 text-sm text-gray-900">{bus.totalSeats}</td>
                      <td className="px-6 py-3 text-sm text-gray-900">{bus.busType}</td>
                      <td className="px-6 py-3 text-sm">
                        <button
                          className="text-red-600 hover:text-red-900 font-semibold"
                          onClick={() => handleDeleteBus(bus.BusID)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'schedules' && (
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Manage Schedules</h2>

            <form onSubmit={handleAddSchedule} className="mb-8 bg-white p-6 rounded-lg shadow max-w-2xl">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <select
                    value={scheduleForm.BusID}
                    onChange={(e) => setScheduleForm({ ...scheduleForm, BusID: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  >
                    <option value="">Select Bus</option>
                    {buses.map((bus) => (
                      <option key={bus.BusID} value={bus.BusID}>
                        {bus.plateNumber}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <input
                    type="text"
                    placeholder="Route Name"
                    value={scheduleForm.routeName}
                    onChange={(e) => setScheduleForm({ ...scheduleForm, routeName: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                <div>
                  <input
                    type="text"
                    placeholder="From"
                    value={scheduleForm.departmentPoint}
                    onChange={(e) => setScheduleForm({ ...scheduleForm, departmentPoint: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                <div>
                  <input
                    type="text"
                    placeholder="To"
                    value={scheduleForm.destination}
                    onChange={(e) => setScheduleForm({ ...scheduleForm, destination: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                <div>
                  <input
                    type="time"
                    value={scheduleForm.departureTime}
                    onChange={(e) => setScheduleForm({ ...scheduleForm, departureTime: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                <div>
                  <input
                    type="time"
                    value={scheduleForm.estimatedArrivalTime}
                    onChange={(e) => setScheduleForm({ ...scheduleForm, estimatedArrivalTime: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                <div>
                  <input
                    type="number"
                    placeholder="Price"
                    value={scheduleForm.ticketPrice}
                    onChange={(e) => setScheduleForm({ ...scheduleForm, ticketPrice: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
              </div>
              <button type="submit" className="mt-4 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition font-semibold">
                Add Schedule
              </button>
            </form>

            <div className="bg-white rounded-lg shadow overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">ID</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Route</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">From</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">To</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Departure</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Arrival</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Price</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Status</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {schedules.map((schedule) => (
                    <tr key={schedule.scheduleID} className="border-t hover:bg-gray-50">
                      <td className="px-6 py-3 text-sm text-gray-900">{schedule.scheduleID}</td>
                      <td className="px-6 py-3 text-sm text-gray-900">{schedule.routeName}</td>
                      <td className="px-6 py-3 text-sm text-gray-900">{schedule.departmentPoint}</td>
                      <td className="px-6 py-3 text-sm text-gray-900">{schedule.destination}</td>
                      <td className="px-6 py-3 text-sm text-gray-900">{schedule.departureTime}</td>
                      <td className="px-6 py-3 text-sm text-gray-900">{schedule.estimatedArrivalTime}</td>
                      <td className="px-6 py-3 text-sm text-gray-900">${schedule.ticketPrice}</td>
                      <td className="px-6 py-3 text-sm">{schedule.scheduleStatus}</td>
                      <td className="px-6 py-3 text-sm">
                        <button
                          className="text-red-600 hover:text-red-900 font-semibold"
                          onClick={() => handleDeleteSchedule(schedule.scheduleID)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'users' && (
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Manage Users</h2>

            <div className="bg-white rounded-lg shadow overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">User ID</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Username</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Role</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u.userID} className="border-t hover:bg-gray-50">
                      <td className="px-6 py-3 text-sm text-gray-900">{u.userID}</td>
                      <td className="px-6 py-3 text-sm text-gray-900">{u.username}</td>
                      <td className="px-6 py-3 text-sm"><span className={`px-2 py-1 rounded text-xs font-semibold ${u.userRole === 'Admin' ? 'bg-red-100 text-red-800' : 'bg-blue-100 text-blue-800'}`}>{u.userRole}</span></td>
                      <td className="px-6 py-3 text-sm">
                        <button
                          className="text-red-600 hover:text-red-900 font-semibold"
                          onClick={() => handleDeleteUser(u.userID)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
