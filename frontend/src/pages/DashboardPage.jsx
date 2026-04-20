import { useEffect, useState } from 'react';
import apiClient from '../api/client';
import { useAuth } from '../context/AuthContext';
import StatsCards from '../components/StatsCards';
import LeadsTable from '../components/LeadsTable';

function DashboardPage() {
  const { token, logout } = useAuth();
  const [leads, setLeads] = useState([]);
  const [stats, setStats] = useState({ totalLeads: 0, todayLeads: 0 });
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const headers = { Authorization: `Bearer ${token}` };
        const [leadsRes, statsRes] = await Promise.all([
          apiClient.get('/leads', { headers }),
          apiClient.get('/stats', { headers }),
        ]);

        setLeads(leadsRes.data);
        setStats(statsRes.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load dashboard data');
      }
    };

    fetchData();
  }, [token]);

  return (
    <div className="container">
      <div className="header-row">
        <h1>WhatsApp Leads Dashboard</h1>
        <button onClick={logout}>Logout</button>
      </div>
      {error && <p className="error">{error}</p>}
      <StatsCards stats={stats} />
      <LeadsTable leads={leads} />
    </div>
  );
}

export default DashboardPage;
