import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { getSummary, getTransactions, deleteTransaction, addTransaction } from '../services/api';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { useNavigate } from 'react-router-dom';

const COLORS = ['#667eea', '#f093fb'];

const Dashboard = () => {
  const { user, logoutUser } = useAuth();
  const navigate = useNavigate();
  const [summary, setSummary] = useState({ totalIncome: 0, totalExpense: 0, balance: 0 });
  const [transactions, setTransactions] = useState([]);
  const [form, setForm] = useState({ title: '', amount: '', type: 'INCOME', category: '', description: '' });
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [summaryRes, transRes] = await Promise.all([getSummary(), getTransactions()]);
      setSummary(summaryRes.data);
      setTransactions(transRes.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await addTransaction(form);
      setForm({ title: '', amount: '', type: 'INCOME', category: '', description: '' });
      fetchData();
    } catch (err) {
      alert('Failed to add transaction!');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this transaction?')) {
      await deleteTransaction(id);
      fetchData();
    }
  };

  const handleLogout = () => {
    logoutUser();
    navigate('/login');
  };

  const pieData = [
    { name: 'Income', value: parseFloat(summary.totalIncome) },
    { name: 'Expense', value: parseFloat(summary.totalExpense) },
  ];

  return (
    <div style={styles.container}>
      {/* Sidebar */}
      <div style={styles.sidebar}>
        <h2 style={styles.logo}>💰 Finance</h2>
        <p style={styles.welcomeText}>Welcome, {user?.username}!</p>
        <nav>
          {['overview', 'transactions', 'slots', 'claritybot'].map(tab => (
            <button key={tab} onClick={() => { setActiveTab(tab); if(tab === 'slots') navigate('/slots'); if(tab === 'claritybot') navigate('/claritybot'); }}
              style={{ ...styles.navBtn, ...(activeTab === tab ? styles.navBtnActive : {}) }}>
              {tab === 'overview' && '📊 Overview'}
              {tab === 'transactions' && '💳 Transactions'}
              {tab === 'slots' && '📅 Slot Booking'}
              {tab === 'claritybot' && '🤖 ClarityBot'}
            </button>
          ))}
        </nav>
        <button onClick={handleLogout} style={styles.logoutBtn}>🚪 Logout</button>
      </div>

      {/* Main Content */}
      <div style={styles.main}>
        {activeTab === 'overview' && (
          <>
            <h2 style={styles.pageTitle}>Dashboard Overview</h2>
            {/* Summary Cards */}
            <div style={styles.cardRow}>
              <div style={{ ...styles.summaryCard, background: 'linear-gradient(135deg, #667eea, #764ba2)' }}>
                <p style={styles.cardLabel}>Total Income</p>
                <h3 style={styles.cardValue}>₹{summary.totalIncome}</h3>
              </div>
              <div style={{ ...styles.summaryCard, background: 'linear-gradient(135deg, #f093fb, #f5576c)' }}>
                <p style={styles.cardLabel}>Total Expense</p>
                <h3 style={styles.cardValue}>₹{summary.totalExpense}</h3>
              </div>
              <div style={{ ...styles.summaryCard, background: 'linear-gradient(135deg, #4facfe, #00f2fe)' }}>
                <p style={styles.cardLabel}>Balance</p>
                <h3 style={styles.cardValue}>₹{summary.balance}</h3>
              </div>
            </div>

            {/* Pie Chart */}
            <div style={styles.chartBox}>
              <h3 style={styles.sectionTitle}>Income vs Expense</h3>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" outerRadius={80} dataKey="value" label>
                    {pieData.map((entry, index) => (
                      <Cell key={index} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </>
        )}

        {activeTab === 'transactions' && (
          <>
            <h2 style={styles.pageTitle}>Transactions</h2>
            {/* Add Transaction Form */}
            <div style={styles.formBox}>
              <h3 style={styles.sectionTitle}>Add Transaction</h3>
              <form onSubmit={handleAdd} style={styles.form}>
                <input style={styles.input} placeholder="Title" value={form.title}
                  onChange={e => setForm({ ...form, title: e.target.value })} required />
                <input style={styles.input} placeholder="Amount" type="number" value={form.amount}
                  onChange={e => setForm({ ...form, amount: e.target.value })} required />
                <select style={styles.input} value={form.type}
                  onChange={e => setForm({ ...form, type: e.target.value })}>
                  <option value="INCOME">Income</option>
                  <option value="EXPENSE">Expense</option>
                </select>
                <input style={styles.input} placeholder="Category" value={form.category}
                  onChange={e => setForm({ ...form, category: e.target.value })} />
                <input style={styles.input} placeholder="Description" value={form.description}
                  onChange={e => setForm({ ...form, description: e.target.value })} />
                <button style={styles.button} type="submit" disabled={loading}>
                  {loading ? 'Adding...' : '+ Add Transaction'}
                </button>
              </form>
            </div>

            {/* Transaction List */}
            <div style={styles.formBox}>
              <h3 style={styles.sectionTitle}>Recent Transactions</h3>
              {transactions.length === 0 && <p style={{ color: '#999' }}>No transactions yet.</p>}
              {transactions.map(t => (
                <div key={t.id} style={styles.transactionItem}>
                  <div>
                    <strong>{t.title}</strong>
                    <span style={{ marginLeft: 8, color: '#999', fontSize: 12 }}>{t.category}</span>
                    <p style={{ margin: 0, fontSize: 12, color: '#666' }}>{t.description}</p>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <span style={{ color: t.type === 'INCOME' ? '#667eea' : '#f5576c', fontWeight: 'bold' }}>
                      {t.type === 'INCOME' ? '+' : '-'}₹{t.amount}
                    </span>
                    <button onClick={() => handleDelete(t.id)} style={styles.deleteBtn}>🗑</button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: { display: 'flex', minHeight: '100vh', background: '#f0f2f5' },
  sidebar: {
    width: '240px', background: 'linear-gradient(180deg, #1a1a2e, #16213e)',
    padding: '32px 16px', display: 'flex', flexDirection: 'column', gap: '8px',
  },
  logo: { color: '#fff', textAlign: 'center', marginBottom: '8px' },
  welcomeText: { color: '#aaa', textAlign: 'center', fontSize: '13px', marginBottom: '24px' },
  navBtn: {
    width: '100%', padding: '12px 16px', background: 'transparent',
    color: '#aaa', border: 'none', borderRadius: '8px', cursor: 'pointer',
    textAlign: 'left', fontSize: '14px', marginBottom: '4px',
  },
  navBtnActive: { background: 'rgba(102,126,234,0.3)', color: '#fff' },
  logoutBtn: {
    marginTop: 'auto', padding: '12px', background: 'rgba(245,87,108,0.2)',
    color: '#f5576c', border: 'none', borderRadius: '8px', cursor: 'pointer',
  },
  main: { flex: 1, padding: '32px', overflowY: 'auto' },
  pageTitle: { fontSize: '24px', marginBottom: '24px', color: '#1a1a2e' },
  cardRow: { display: 'flex', gap: '16px', marginBottom: '24px', flexWrap: 'wrap' },
  summaryCard: {
    flex: 1, minWidth: '150px', padding: '24px', borderRadius: '16px', color: '#fff',
  },
  cardLabel: { margin: 0, fontSize: '13px', opacity: 0.8 },
  cardValue: { margin: '8px 0 0', fontSize: '24px' },
  chartBox: {
    background: '#fff', borderRadius: '16px', padding: '24px', marginBottom: '24px',
  },
  sectionTitle: { marginTop: 0, color: '#1a1a2e' },
  formBox: { background: '#fff', borderRadius: '16px', padding: '24px', marginBottom: '24px' },
  form: { display: 'flex', flexDirection: 'column', gap: '12px' },
  input: {
    padding: '10px 12px', borderRadius: '8px', border: '1px solid #ddd',
    fontSize: '14px', outline: 'none',
  },
  button: {
    padding: '12px', background: 'linear-gradient(135deg, #667eea, #764ba2)',
    color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '14px',
  },
  transactionItem: {
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    padding: '12px 0', borderBottom: '1px solid #f0f0f0',
  },
  deleteBtn: {
    background: 'none', border: 'none', cursor: 'pointer', fontSize: '16px',
  },
};

export default Dashboard;