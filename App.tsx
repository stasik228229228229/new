

import React, { useEffect, Suspense } from 'react'; 
import { Routes, Route } from 'react-router-dom';
import { Header } from './components/Header/Header';
import { useToastStore } from './store/useToastStore';
import { useCustomCursor } from './hooks/useCustomCursor';


const MainPage = React.lazy(() => import('./pages/MainPage').then(module => ({ default: module.MainPage })));
const RulesPage = React.lazy(() => import('./pages/RulesPage').then(module => ({ default: module.RulesPage })));
const WikiPage = React.lazy(() => import('./pages/WikiPage').then(module => ({ default: module.WikiPage })));
const GuidesPage = React.lazy(() => import('./pages/GuidesPage').then(module => ({ default: module.GuidesPage })));
const CreatorsPage = React.lazy(() => import('./pages/CreatorsPage').then(module => ({ default: module.CreatorsPage })));

function App() {
  const toastMessage = useToastStore(state => state.message);
  
 
  const { cursorPos, isCursorVisible } = useCustomCursor();

  
  useEffect(() => {
    const splashScreen = document.getElementById('splash-screen');
    document.body.classList.add('loaded');
    if (splashScreen) {
      splashScreen.classList.add('fade-out');
    }
  }, []);

  return (
    <>
      
      <div className={`cursor-dot ${!isCursorVisible ? 'cursor-hidden' : ''}`} style={{ left: `${cursorPos.x}px`, top: `${cursorPos.y}px` }}></div>
      <div className={`cursor-outline ${!isCursorVisible ? 'cursor-hidden' : ''}`} style={{ left: `${cursorPos.x}px`, top: `${cursorPos.y}px` }}></div>
      <div className="background-glow"></div>

      <div className="container">
        <Header />
        <main>
          <Suspense fallback={<div className="spinner" style={{ margin: '40px auto' }}></div>}>
            <Routes>
              <Route path="/" element={<MainPage />} />
              <Route path="/rules" element={<RulesPage />} />
              <Route path="/wiki" element={<WikiPage />} />
              <Route path="/guides" element={<GuidesPage />} />
              <Route path="/creators" element={<CreatorsPage />} />
            </Routes>
          </Suspense>
        </main>
      </div>

      <div id="toast-notification" className={`toast ${toastMessage ? 'show' : ''}`}>{toastMessage}</div>
    </>
  );
}

export default App;