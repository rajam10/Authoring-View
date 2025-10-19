import React, { useState } from 'react';
import Header from './components/Header';
import SidebarTree from './components/SidebarTree';
import EditorCanvas from './components/EditorCanvas';

export default function App() {
  const [view, setView] = useState('tree'); 
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [inviteOpen, setInviteOpen] = useState(false);
  const [theme, setTheme] = useState('light');
  return (
    <div className="app-root">
      <Header
        view={view}
        setView={setView}
        onHamburger={() => setDrawerOpen(true)}
        onInvite={() => setInviteOpen(true)}
      />
      {drawerOpen && (
        <div className="side-drawer" onClick={() => setDrawerOpen(false)}>
          <div className="side-drawer-inner" onClick={(e) => e.stopPropagation()}>
            <h4>Modules</h4>
            <ul>
              <li><button onClick={() => { setView('tree'); setDrawerOpen(false); }}>Authoring</button></li>
              <li><button onClick={() => { setView('graph'); setDrawerOpen(false); }}>Graph Explorer</button></li>
              <li><button onClick={() => { alert('Open Content Library'); }}>Content Library</button></li>
            </ul>
            <button className="close-drawer" onClick={() => setDrawerOpen(false)}>Close</button>
          </div>
        </div>
      )}
      {inviteOpen && (
        <div className="invite-modal" onClick={() => setInviteOpen(false)}>
          <div className="invite-inner" onClick={(e) => e.stopPropagation()}>
            <h3>Invite collaborators</h3>
            <p>Enter email to invite a team member</p>
            <input placeholder="email@example.com" />
            <div className="invite-actions">
              <button className="primary" onClick={() => { alert('Invite sent'); setInviteOpen(false); }}>Send Invite</button>
              <button className="secondary" onClick={() => setInviteOpen(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
      <div className="main-area">
        <aside className="left-panel">
          {view === 'tree' ? (
            <SidebarTree />
          ) : (
            <div className="sidebar">
              <h4 style={{color:'white'}}>Graph view</h4>
              <p style={{color:'#cbd5e1'}}>Graph mode is a placeholder in this build.</p>
            </div>
          )}
        </aside>
        <section className="center-panel">
          <div className="center-placeholder">
            {view === 'tree' ? (
              <EditorCanvas />
            ) : (
              <>
                <h2>Graph View</h2>
                <p>This tab intentionally shows a static placeholder for graph visualization.</p>
              </>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}