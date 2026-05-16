import { Moon, Sun } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../../store';
import { toggleTheme } from '../../store/themeSlice';

export function Topbar() {
  const dispatch = useDispatch();
  const themeMode = useSelector((state: RootState) => state.theme.mode);

  return (
    <header className="topbar">
      <div className="search-bar">
        <h1>Real-time Metrics</h1>
      </div>
      <div className="user-profile">
        <button 
          onClick={() => dispatch(toggleTheme())}
          className="theme-toggle"
          title="Toggle Theme"
        >
          {themeMode === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        <span className="user-role">Administrator</span>
        <div className="avatar">AD</div>
      </div>
    </header>
  );
}
