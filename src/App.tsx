import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import type { RootState } from './store';
import { Users, Activity, AlertTriangle } from 'lucide-react';
import { Sidebar } from './components/layout/Sidebar';
import { Topbar } from './components/layout/Topbar';
import { MetricCard } from './components/dashboard/MetricCard';
import { NetworkChart } from './components/dashboard/NetworkChart';
import { ServerTable } from './components/dashboard/ServerTable';
import './App.css';

const initialData = [
  { time: '00:00', requests: 1200 },
  { time: '04:00', requests: 900 },
  { time: '08:00', requests: 2500 },
  { time: '12:00', requests: 3800 },
  { time: '16:00', requests: 4100 },
  { time: '20:00', requests: 2900 },
];

function App() {
  const [onlineUsers, setOnlineUsers] = useState(1243);
  const [chartData, setChartData] = useState(initialData);
  const themeMode = useSelector((state: RootState) => state.theme.mode);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', themeMode);
  }, [themeMode]);

  useEffect(() => {
    const interval = setInterval(() => {
      setOnlineUsers(prev => prev + Math.floor(Math.random() * 9) - 4);
      setChartData(prevData => {
        const newData = [...prevData];
        const lastEntry = newData[newData.length - 1];
        newData.shift();
        const date = new Date();
        const timeStr = `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
        newData.push({
          time: timeStr,
          requests: lastEntry.requests + (Math.floor(Math.random() * 200) - 100)
        });
        return newData;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="app-container">
      <Sidebar />
      <main className="main-content">
        <Topbar />
        
        <div className="dashboard-grid">
          <MetricCard 
            title="Active Users" 
            value={onlineUsers} 
            trend="+5.2% since last hour" 
            trendType="success" 
            icon={<Users size={20} className="icon-blue" />} 
          />
          <MetricCard 
            title="System Status" 
            value="Operational" 
            trend="All clusters running optimally" 
            trendType="neutral" 
            valueColor="text-success"
            icon={<Activity size={20} className="icon-green" />} 
          />
          <MetricCard 
            title="Avg Latency" 
            value="42ms" 
            trend="Spikes detected in US-East" 
            trendType="warning" 
            icon={<AlertTriangle size={20} className="icon-yellow" />} 
          />
        </div>

        <div className="content-grid">
          <NetworkChart data={chartData} />
          <ServerTable />
        </div>
      </main>
    </div>
  );
}

export default App;
