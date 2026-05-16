import { Activity, LayoutDashboard, Server, Database, Settings } from 'lucide-react';

export function Sidebar() {
  return (
    <nav className="sidebar">
      <div className="logo">
        <h2>Nexus<span className="text-gradient">.B2B</span></h2>
      </div>
      <ul className="nav-links">
        <li className="active"><LayoutDashboard size={20} /> Dashboard</li>
        <li><Activity size={20} /> Analytics</li>
        <li><Server size={20} /> Servers</li>
        <li><Database size={20} /> Database</li>
        <li><Settings size={20} /> Settings</li>
      </ul>
    </nav>
  );
}
