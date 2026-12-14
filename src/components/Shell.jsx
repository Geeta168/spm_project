import { useState } from "react";
import { BookOpen, BookmarkCheck, ChevronRight, LayoutDashboard, LibraryBig, LogOut, Menu, X, UserRound } from "lucide-react";

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "browse", label: "Browse books", icon: LibraryBig },
  { id: "reservations", label: "My reservations", icon: BookmarkCheck },
  { id: "profile", label: "My profile", icon: UserRound },
];

export default function Shell({ student, activePage, onNavigate, onLogout, children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = (page) => {
    onNavigate(page);
    setMenuOpen(false);
  };
  return (
    <div className="app-shell">
      {menuOpen && <button className="sidebar-scrim" aria-label="Close navigation" onClick={() => setMenuOpen(false)} />}
      <aside className={`sidebar ${menuOpen ? "sidebar-open" : ""}`}>
        <div className="brand-lockup">
          <div className="brand-mark"><BookOpen size={20} strokeWidth={2.2} /></div>
          <span>page<span>turn</span></span>
          <button className="mobile-close icon-button" onClick={() => setMenuOpen(false)} aria-label="Close menu"><X size={20} /></button>
        </div>
        <div className="library-label">YOUR LIBRARY</div>
        <nav className="side-nav">
          {navItems.map(({ id, label, icon: Icon }) => (
            <button key={id} className={`nav-item ${activePage === id ? "nav-active" : ""}`} onClick={() => navigate(id)}>
              <Icon size={18} strokeWidth={1.9} /><span>{label}</span>{activePage === id && <ChevronRight className="nav-chevron" size={15} />}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="sidebar-note">
            <div className="note-icon"><BookOpen size={18} /></div>
            <strong>A little reading<br />goes a long way.</strong>
            <span>Your next favorite is waiting.</span>
            <button onClick={() => navigate("browse")}>Explore books <span>→</span></button>
          </div>
          <div className="sidebar-profile">
            <div className="avatar">{student.name.split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase()}</div>
            <div className="sidebar-profile-info"><strong>{student.name}</strong><span>Student member</span></div>
            <button className="icon-button logout-button" onClick={onLogout} aria-label="Log out" title="Log out"><LogOut size={17} /></button>
          </div>
        </div>
      </aside>
      <main className="main-area">
        <header className="topbar">
          <button className="mobile-menu icon-button" onClick={() => setMenuOpen(true)} aria-label="Open menu"><Menu size={21} /></button>
          <div className="breadcrumb"><span>PageTurn Library</span><span className="breadcrumb-slash">/</span><strong>{navItems.find((item) => item.id === activePage)?.label}</strong></div>
          <button className="topbar-user" onClick={() => navigate("profile")} aria-label="Open profile"><div className="avatar avatar-small">{student.name.split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase()}</div><span>{student.name.split(" ")[0]}</span></button>
        </header>
        <div className="page-content">{children}</div>
      </main>
    </div>
  );
}
