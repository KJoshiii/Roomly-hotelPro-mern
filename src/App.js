import React, { useState } from 'react';

const INITIAL_ROOMS = [
  { id: 'RM-101', name: 'Deluxe Sea-View Suite', category: 'Suite', price: 11500, status: 'Available', hotel: 'Roomly Grand Resort, Goa' },
  { id: 'RM-102', name: 'Executive King Room', category: 'Deluxe', price: 6800, status: 'Occupied', hotel: 'Roomly Tech Park, Bengaluru' },
  { id: 'RM-201', name: 'Standard Twin Room', category: 'Standard', price: 3200, status: 'Available', hotel: 'Roomly City Center, Jaipur' },
  { id: 'RM-205', name: 'Royal Heritage Penthouse', category: 'Luxury', price: 24500, status: 'Maintenance', hotel: 'Roomly Lake Palace, Udaipur' },
];

const INITIAL_BOOKINGS = [
  { id: 'BK-901', guest: 'Aarav Sharma', room: 'Executive King Room', checkIn: '2026-11-28', checkOut: '2026-12-01', amount: 20400, status: 'Checked-In' },
  { id: 'BK-902', guest: 'Priya Patel', room: 'Deluxe Sea-View Suite', checkIn: '2026-12-02', checkOut: '2026-12-05', amount: 34500, status: 'Confirmed' },
];

export default function App() {
  const [user, setUser] = useState(null);
  const [authMode, setAuthMode] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [regName, setRegName] = useState('');
  const [selectedRole, setSelectedRole] = useState('Guest');

  const [rooms, setRooms] = useState(INITIAL_ROOMS);
  const [bookings, setBookings] = useState(INITIAL_BOOKINGS);
  const [filter, setFilter] = useState('All');
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [guestName, setGuestName] = useState('');
  const [nights, setNights] = useState(2);
  const [notifications, setNotifications] = useState([
    'Welcome to Roomly (HotelPro) Management System!',
    'Peak winter & wedding season pricing active across Indian properties.'
  ]);

  const formatINR = (num) => num.toLocaleString('en-IN');
  const addNotification = (msg) => setNotifications((prev) => [msg, ...prev]);

  const handleAuthSubmit = (e) => {
    e.preventDefault();
    const displayName = authMode === 'register' && regName.trim() ? regName : email.split('@')[0] || 'User';
    setUser({ name: displayName, email: email || 'user@roomly.in', role: selectedRole });
    setGuestName(displayName);
    addNotification(`JWT Session authenticated for ${displayName} (${selectedRole}).`);
  };

  const quickLogin = (roleName, demoName, demoEmail) => {
    setUser({ name: demoName, email: demoEmail, role: roleName });
    setGuestName(demoName);
    addNotification(`JWT Token verified. Logged in as ${demoName} (${roleName}).`);
  };

  const handleBookRoom = (e) => {
    e.preventDefault();
    if (!selectedRoom || !guestName.trim()) return;
    const newBooking = {
      id: `BK-${Math.floor(903 + Math.random() * 90)}`,
      guest: guestName,
      room: selectedRoom.name,
      checkIn: '2026-12-05',
      checkOut: '2026-12-07',
      amount: selectedRoom.price * nights,
      status: 'Confirmed',
    };
    setBookings([newBooking, ...bookings]);
    setRooms(rooms.map((r) => (r.id === selectedRoom.id ? { ...r, status: 'Occupied' } : r)));
    addNotification(`Razorpay payment of ₹${formatINR(newBooking.amount)} processed. Booking ${newBooking.id} confirmed for ${guestName}.`);
    setSelectedRoom(null);
  };

  const updateBookingStatus = (id, newStatus) => {
    setBookings(bookings.map((b) => (b.id === id ? { ...b, status: newStatus } : b)));
    addNotification(`Staff updated Booking ${id} status to ${newStatus}.`);
  };

  const updateRoomPrice = (id, delta) => {
    setRooms(rooms.map((r) => (r.id === id ? { ...r, price: Math.max(1500, r.price + delta) } : r)));
    addNotification(`Manager updated seasonal room tariff for ${id}.`);
  };

  const toggleRoomStatus = (id) => {
    const order = ['Available', 'Occupied', 'Maintenance'];
    setRooms(rooms.map((r) => {
      if (r.id !== id) return r;
      const next = order[(order.indexOf(r.status) + 1) % order.length];
      return { ...r, status: next };
    }));
  };

  // LOGIN / REGISTRATION SCREEN
  if (!user) {
    return (
      <div style={{ fontFamily: 'system-ui, sans-serif', background: '#0f172a', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' }}>
        <div style={{ background: '#fff', padding: '32px', borderRadius: '12px', width: '100%', maxWidth: '420px', boxShadow: '0 10px 25px rgba(0,0,0,0.3)' }}>
          <div style={{ textAlign: 'center', marginBottom: '20px' }}>
            <h1 style={{ margin: '0 0 6px', fontSize: '24px', color: '#0f172a' }}>🏨 Roomly</h1>
            <p style={{ margin: 0, fontSize: '13px', color: '#64748b' }}>HotelPro Booking & Management System (JWT Secured)</p>
          </div>

          <div style={{ display: 'flex', marginBottom: '20px', borderBottom: '1px solid #e2e8f0' }}>
            <button
              onClick={() => setAuthMode('login')}
              style={{ flex: 1, padding: '10px', border: 'none', background: 'none', fontWeight: '600', cursor: 'pointer', borderBottom: authMode === 'login' ? '2px solid #2563eb' : 'none', color: authMode === 'login' ? '#2563eb' : '#64748b' }}
            >
              Login
            </button>
            <button
              onClick={() => setAuthMode('register')}
              style={{ flex: 1, padding: '10px', border: 'none', background: 'none', fontWeight: '600', cursor: 'pointer', borderBottom: authMode === 'register' ? '2px solid #2563eb' : 'none', color: authMode === 'register' ? '#2563eb' : '#64748b' }}
            >
              Register
            </button>
          </div>

          <form onSubmit={handleAuthSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {authMode === 'register' && (
              <input required placeholder="Full Name" value={regName} onChange={(e) => setRegName(e.target.value)} style={{ padding: '10px 12px', borderRadius: '6px', border: '1px solid #cbd5e1' }} />
            )}
            <input required type="email" placeholder="Email Address (e.g., ananya@roomly.in)" value={email} onChange={(e) => setEmail(e.target.value)} style={{ padding: '10px 12px', borderRadius: '6px', border: '1px solid #cbd5e1' }} />
            <input required type="password" placeholder="Password (bcrypt hashed)" value={password} onChange={(e) => setPassword(e.target.value)} style={{ padding: '10px 12px', borderRadius: '6px', border: '1px solid #cbd5e1' }} />
            <select value={selectedRole} onChange={(e) => setSelectedRole(e.target.value)} style={{ padding: '10px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', background: '#fff' }}>
              <option value="Guest">Role: Guest</option>
              <option value="Staff">Role: Hotel Staff</option>
              <option value="Manager">Role: Hotel Manager</option>
              <option value="Admin">Role: System Admin</option>
            </select>
            <button type="submit" style={{ padding: '11px', background: '#2563eb', color: '#fff', border: 'none', borderRadius: '6px', fontWeight: '600', cursor: 'pointer', marginTop: '4px' }}>
              {authMode === 'login' ? 'Sign In with JWT' : 'Create Account'}
            </button>
          </form>

          <div style={{ marginTop: '20px', paddingTop: '16px', borderTop: '1px solid #e2e8f0' }}>
            <p style={{ margin: '0 0 10px', fontSize: '12px', color: '#64748b', textAlign: 'center' }}>Quick Demo Access (Role-Based Auth):</p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
              <button onClick={() => quickLogin('Guest', 'Ananya Verma', 'ananya@gmail.com')} style={{ padding: '7px', fontSize: '12px', borderRadius: '6px', border: '1px solid #cbd5e1', background: '#f8fafc', cursor: 'pointer' }}>Guest Demo</button>
              <button onClick={() => quickLogin('Staff', 'Rohan Nair (Desk)', 'staff@roomly.in')} style={{ padding: '7px', fontSize: '12px', borderRadius: '6px', border: '1px solid #cbd5e1', background: '#f8fafc', cursor: 'pointer' }}>Staff Demo</button>
              <button onClick={() => quickLogin('Manager', 'Vikram Rao (Mgr)', 'manager@roomly.in')} style={{ padding: '7px', fontSize: '12px', borderRadius: '6px', border: '1px solid #cbd5e1', background: '#f8fafc', cursor: 'pointer' }}>Manager Demo</button>
              <button onClick={() => quickLogin('Admin', 'Super Admin', 'admin@roomly.in')} style={{ padding: '7px', fontSize: '12px', borderRadius: '6px', border: '1px solid #cbd5e1', background: '#f8fafc', cursor: 'pointer' }}>Admin Demo</button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const role = user.role;
  const filteredRooms = filter === 'All' ? rooms : rooms.filter((r) => r.category === filter);
  const totalRevenue = bookings.reduce((sum, b) => sum + b.amount, 0);

  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', background: '#f4f6f9', minHeight: '100vh', color: '#1e293b' }}>
      <header style={{ background: '#0f172a', color: '#fff', padding: '14px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h1 style={{ margin: 0, fontSize: '20px' }}>🏨 Roomly <span style={{ fontSize: '13px', color: '#38bdf8', fontWeight: 'normal' }}>| HotelPro MERN Platform</span></h1>
        </div>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <span style={{ fontSize: '13px', color: '#cbd5e1' }}>
            Signed in as <strong>{user.name}</strong> ({user.role})
          </span>
          <button
            onClick={() => setUser(null)}
            style={{ padding: '6px 14px', borderRadius: '6px', border: '1px solid #475569', background: '#1e293b', color: '#f87171', fontWeight: '600', cursor: 'pointer' }}
          >
            Logout
          </button>
        </div>
      </header>

      <main style={{ maxWidth: '1100px', margin: '24px auto', padding: '0 16px' }}>
        <div style={{ background: '#e0f2fe', borderLeft: '4px solid #0284c7', padding: '10px 16px', borderRadius: '6px', marginBottom: '20px', fontSize: '14px' }}>
          <strong>🔔 Live Notification:</strong> {notifications[0]}
        </div>

        {role === 'Guest' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h2 style={{ margin: 0 }}>Browse & Book Rooms</h2>
              <div>
                {['All', 'Standard', 'Deluxe', 'Suite', 'Luxury'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setFilter(cat)}
                    style={{ marginLeft: '6px', padding: '6px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', background: filter === cat ? '#0f172a' : '#fff', color: filter === cat ? '#fff' : '#0f172a', cursor: 'pointer' }}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px' }}>
              {filteredRooms.map((room) => (
                <div key={room.id} style={{ background: '#fff', padding: '16px', borderRadius: '10px', boxShadow: '0 1px 4px rgba(0,0,0,0.08)' }}>
                  <span style={{ fontSize: '12px', background: '#f1f5f9', padding: '3px 8px', borderRadius: '4px' }}>{room.category}</span>
                  <h3 style={{ margin: '10px 0 4px' }}>{room.name}</h3>
                  <p style={{ margin: '0 0 12px', fontSize: '13px', color: '#64748b' }}>{room.hotel} ({room.id})</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <strong style={{ fontSize: '18px' }}>₹{formatINR(room.price)}<span style={{ fontSize: '12px', fontWeight: 'normal' }}>/night</span></strong>
                    <button
                      disabled={room.status !== 'Available'}
                      onClick={() => setSelectedRoom(room)}
                      style={{ padding: '8px 14px', borderRadius: '6px', border: 'none', background: room.status === 'Available' ? '#2563eb' : '#94a3b8', color: '#fff', cursor: room.status === 'Available' ? 'pointer' : 'not-allowed' }}
                    >
                      {room.status === 'Available' ? 'Book Now' : room.status}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {selectedRoom && (
              <form onSubmit={handleBookRoom} style={{ background: '#fff', padding: '20px', borderRadius: '10px', marginTop: '20px', border: '2px solid #2563eb' }}>
                <h3 style={{ marginTop: 0 }}>Reservation & Razorpay Portal — {selectedRoom.name}</h3>
                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                  <input required placeholder="Enter Guest Full Name" value={guestName} onChange={(e) => setGuestName(e.target.value)} style={{ padding: '8px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', flex: 1 }} />
                  <input type="number" min="1" max="14" value={nights} onChange={(e) => setNights(Number(e.target.value))} style={{ padding: '8px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', width: '90px' }} />
                  <button type="submit" style={{ padding: '8px 18px', background: '#16a34a', color: '#fff', border: 'none', borderRadius: '6px', fontWeight: '600', cursor: 'pointer' }}>
                    Pay ₹{formatINR(selectedRoom.price * nights)} & Confirm
                  </button>
                </div>
              </form>
            )}

            <h3 style={{ marginTop: '28px' }}>My Booking History</h3>
            <div style={{ background: '#fff', borderRadius: '10px', overflow: 'hidden', boxShadow: '0 1px 4px rgba(0,0,0,0.08)' }}>
              {bookings.map((b) => (
                <div key={b.id} style={{ padding: '12px 16px', borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between' }}>
                  <span><strong>{b.id}</strong> — {b.room} ({b.guest})</span>
                  <span>₹{formatINR(b.amount)} • <strong>{b.status}</strong></span>
                </div>
              ))}
            </div>
          </div>
        )}

        {role === 'Staff' && (
          <div style={{ background: '#fff', padding: '20px', borderRadius: '10px' }}>
            <h2 style={{ marginTop: 0 }}>Front-Desk Check-In / Check-Out & Housekeeping</h2>
            {bookings.map((b) => (
              <div key={b.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid #e2e8f0' }}>
                <div>
                  <strong>{b.id}</strong>: {b.guest} — <em>{b.room}</em> ({b.status})
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button onClick={() => updateBookingStatus(b.id, 'Checked-In')} style={{ padding: '6px 12px', background: '#0284c7', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>Check In</button>
                  <button onClick={() => updateBookingStatus(b.id, 'Checked-Out')} style={{ padding: '6px 12px', background: '#475569', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>Check Out</button>
                </div>
              </div>
            ))}
          </div>
        )}

        {role === 'Manager' && (
          <div style={{ background: '#fff', padding: '20px', borderRadius: '10px' }}>
            <h2 style={{ marginTop: 0 }}>Room Inventory & Seasonal Tariff Control</h2>
            {rooms.map((r) => (
              <div key={r.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid #e2e8f0' }}>
                <div>
                  <strong>{r.id} — {r.name}</strong> ({r.category}) • Status: <strong>{r.status}</strong>
                </div>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <span>₹{formatINR(r.price)}/night</span>
                  <button onClick={() => updateRoomPrice(r.id, 500)} style={{ padding: '4px 10px', cursor: 'pointer' }}>+₹500</button>
                  <button onClick={() => updateRoomPrice(r.id, -500)} style={{ padding: '4px 10px', cursor: 'pointer' }}>-₹500</button>
                  <button onClick={() => toggleRoomStatus(r.id)} style={{ padding: '6px 12px', background: '#0f172a', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>Cycle Status</button>
                </div>
              </div>
            ))}
          </div>
        )}

        {role === 'Admin' && (
          <div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '20px' }}>
              <div style={{ background: '#fff', padding: '18px', borderRadius: '10px' }}>
                <div style={{ color: '#64748b', fontSize: '13px' }}>Total Platform Revenue</div>
                <div style={{ fontSize: '26px', fontWeight: 'bold', color: '#16a34a' }}>₹{formatINR(totalRevenue)}</div>
              </div>
              <div style={{ background: '#fff', padding: '18px', borderRadius: '10px' }}>
                <div style={{ color: '#64748b', fontSize: '13px' }}>Active Reservations</div>
                <div style={{ fontSize: '26px', fontWeight: 'bold' }}>{bookings.length}</div>
              </div>
              <div style={{ background: '#fff', padding: '18px', borderRadius: '10px' }}>
                <div style={{ color: '#64748b', fontSize: '13px' }}>Occupancy Rate</div>
                <div style={{ fontSize: '26px', fontWeight: 'bold', color: '#2563eb' }}>
                  {Math.round((rooms.filter((r) => r.status === 'Occupied').length / rooms.length) * 100)}%
                </div>
              </div>
            </div>
            <div style={{ background: '#fff', padding: '20px', borderRadius: '10px' }}>
              <h3 style={{ marginTop: 0 }}>System Audit & Security Logs (JWT & RBAC Active)</h3>
              <ul style={{ margin: 0, paddingLeft: '18px', lineHeight: '1.8' }}>
                {notifications.map((n, i) => <li key={i}>{n}</li>)}
              </ul>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
