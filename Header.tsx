

import { NavLink } from 'react-router-dom';
import { ServerStatus } from '../ServerStatus/ServerStatus';
import styles from './Header.module.css'; 

export function Header() {
  return (
    
    <header className={styles.header}>
      
      
      <div className={styles.headerTop}>
        <div className={styles.logo}>
          <h1>TochkaCraft</h1>
        </div>
        <div className={styles.headerControls}>
          <ServerStatus />
        </div>
      </div>

      <nav className={styles.tabNav}>
        
        <NavLink 
          to="/" 
          className={({ isActive }) => 
            isActive ? `${styles.tabButton} ${styles.active}` : styles.tabButton
          }
        >
          Главная
        </NavLink>
        <NavLink 
          to="/rules" 
          className={({ isActive }) => 
            isActive ? `${styles.tabButton} ${styles.active}` : styles.tabButton
          }
        >
          Правила
        </NavLink>
        <NavLink 
          to="/wiki" 
          className={({ isActive }) => 
            isActive ? `${styles.tabButton} ${styles.active}` : styles.tabButton
          }
        >
          Вики
        </NavLink>
        <NavLink 
          to="/guides" 
          className={({ isActive }) => 
            isActive ? `${styles.tabButton} ${styles.active}` : styles.tabButton
          }
        >
          Гайды
        </NavLink>
        <NavLink 
          to="/creators" 
          className={({ isActive }) => 
            isActive ? `${styles.tabButton} ${styles.active}` : styles.tabButton
          }
        >
          Создатели
        </NavLink>
      </nav>
    </header>
  );
}