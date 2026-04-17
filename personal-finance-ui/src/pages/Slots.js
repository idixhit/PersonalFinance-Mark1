import React, { useState, useEffect } from 'react';
import { getSlots, bookSlot, cancelSlot } from '../services/api';
import { useNavigate } from 'react-router-dom';

const Slots = () => {
  const [slots, setSlots] = useState([]);
  const [form, setForm] = useState({ serviceType: '', bookingDate: '', bookingTime: '', notes: '' });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => { fetchSlots(); }, []);

  const fetchSlots = async () => {
    try {
      const res = await getSlots();
      setSlots(res.data);
    } catch (err) { console.error(err); }
  };

  const handleBook = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await bookSlot(form);
      setForm({ serviceType: '', bookingDate: '', bookingTime: '', notes: '' });
      fetchSlots();
    } catch (err) {
      alert(err.response?.data || 'Slot already booked!');
    } finally { setLoading(false); }
  };

  const handleCancel = async (id) => {
    if (window.confirm('Cancel this booking?')) {
      await cancelSlot(id);
      fetchSlots();
    }
  };

  return (
    <div style={styles.container}>
      <button onClick={() => navigate('/dashboard')} style={styles.backBtn}>← Back</button>
      <h2 style={styles.title}>📅 Slot Booking</h2>

      {/* Book Slot Form */}
      <div style={styles.card}>
        <h3 style={styles.sectionTitle}>Book a Slot</h3>
        <form onSubmit={handleBook} style={styles.form}>
          <select style={styles.input} value={form.serviceType}
            onChange={e => setForm({ ...form, serviceType: e.target.value })} required>
            <option value="">Select Service</option>
            <option value="Account Review">Account Review</option>
            <option value="Financial Planning">Financial Planning</option>
            <option value="Investment Advice">Investment Advice</option>
            <option value="Tax Consultation">Tax Consultation</option>
            <option value="Loan Assistance">Loan Assistance</option>
          </select>
          <input style={styles.input} type="date" value={form.bookingDate}
            onChange={e => setForm({ ...form, bookingDate: e.target.value })} required />
          <input style={styles.input} type="time" value={form.bookingTime}
            onChange={e => setForm({ ...form, bookingTime: e.target.value })} required />
          <input style={styles.input} placeholder="Notes (optional)" value={form.notes}
            onChange={e => setForm({ ...form, notes: e.target.value })} />
          <button style={styles.button} type="submit" disabled={loading}>
            {loading ? 'Booking...' : '📅 Book Slot'}
          </button>
        </form>
      </div>

      {/* Slots List */}
      <div style={styles.card}>
        <h3 style={styles.sectionTitle}>My Bookings</h3>
        {slots.length === 0 && <p style={{ color: '#999' }}>No bookings yet.</p>}
        {slots.map(slot => (
          <div key={slot.id} style={styles.slotItem}>
            <div>
              <strong>{slot.serviceType}</strong>
              <p style={styles.slotMeta}>📅 {slot.bookingDate} at 🕐 {slot.bookingTime}</p>
              {slot.notes && <p style={styles.slotNotes}>{slot.notes}</p>}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{
                ...styles.badge,
                background: slot.status === 'PENDING' ? '#fff3cd' :
                  slot.status === 'CONFIRMED' ? '#d4edda' : '#f8d7da',
                color: slot.status === 'PENDING' ? '#856404' :
                  slot.status === 'CONFIRMED' ? '#155724' : '#721c24',
              }}>{slot.status}</span>
              {slot.status !== 'CANCELLED' && (
                <button onClick={() => handleCancel(slot.id)} style={styles.cancelBtn}>
                  Cancel
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: { padding: '32px', maxWidth: '800px', margin: '0 auto' },
  backBtn: {
    background: 'none', border: 'none', cursor: 'pointer',
    color: '#667eea', fontSize: '14px', marginBottom: '16px',
  },
  title: { color: '#1a1a2e', marginBottom: '24px' },
  card: { background: '#fff', borderRadius: '16px', padding: '24px', marginBottom: '24px' },
  sectionTitle: { marginTop: 0, color: '#1a1a2e' },
  form: { display: 'flex', flexDirection: 'column', gap: '12px' },
  input: {
    padding: '10px 12px', borderRadius: '8px',
    border: '1px solid #ddd', fontSize: '14px',
  },
  button: {
    padding: '12px', background: 'linear-gradient(135deg, #667eea, #764ba2)',
    color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer',
  },
  slotItem: {
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    padding: '12px 0', borderBottom: '1px solid #f0f0f0',
  },
  slotMeta: { margin: '4px 0 0', fontSize: '13px', color: '#666' },
  slotNotes: { margin: '4px 0 0', fontSize: '12px', color: '#999' },
  badge: { padding: '4px 10px', borderRadius: '12px', fontSize: '12px', fontWeight: 'bold' },
  cancelBtn: {
    padding: '6px 12px', background: '#f8d7da', color: '#721c24',
    border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '12px',
  },
};

export default Slots;