import { useEffect, useState } from "react";
import { BookOpen, CalendarDays, Check, LogOut, Mail, Pencil, ShieldCheck, UserRound } from "lucide-react";

export default function ProfilePage({ student, reservations, onSave, onLogout, notify }) {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: student.name, email: student.email, studentNumber: student.studentNumber });
  useEffect(() => setForm({ name: student.name, email: student.email, studentNumber: student.studentNumber }), [student]);
  const activeCount = reservations.filter((item) => item.status === "Confirmed").length;
  const save = (event) => {
    event.preventDefault();
    try {
      onSave(form);
      setEditing(false);
      notify("Your profile has been updated.", "success");
    } catch (error) {
      notify(error.message || "Your profile could not be updated.", "error");
    }
  };
  const initials = student.name.split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
  return (
    <div className="page-enter">
      <div className="page-heading"><div><span className="section-overline">YOUR CORNER OF THE LIBRARY</span><h1>My <em>profile.</em></h1><p>Your membership details and reading activity.</p></div></div>
      <div className="profile-layout">
        <section className="profile-main-card">
          <div className="profile-card-top"><div className="profile-avatar">{initials}</div><div><span className="profile-member"><span /> STUDENT MEMBER</span><h2>{student.name}</h2><p>Member since {new Intl.DateTimeFormat("en", { month: "long", year: "numeric" }).format(new Date(student.joinedAt))}</p></div>{!editing && <button className="edit-profile-button" onClick={() => setEditing(true)}><Pencil size={15} /> Edit profile</button>}</div>
          <div className="profile-divider" />
          {editing ? <form className="profile-form" onSubmit={save}>
            <label className="form-field"><span>Full name</span><input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required maxLength={70} /></label>
            <label className="form-field"><span>Email address</span><input type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} required maxLength={254} /></label>
            <label className="form-field"><span>Student ID</span><input value={form.studentNumber} onChange={(event) => setForm({ ...form, studentNumber: event.target.value })} required maxLength={30} /></label>
            <div className="profile-form-actions"><button type="button" className="secondary-button" onClick={() => { setEditing(false); setForm({ name: student.name, email: student.email, studentNumber: student.studentNumber }); }}>Cancel</button><button className="primary-button" type="submit"><Check size={15} /> Save changes</button></div>
          </form> : <div className="profile-details">
            <div><Mail size={17} /><span>EMAIL ADDRESS</span><strong>{student.email}</strong></div>
            <div><UserRound size={17} /><span>STUDENT ID</span><strong>{student.studentNumber}</strong></div>
          </div>}
        </section>
        <aside className="profile-side">
          <div className="profile-stats-card"><span className="section-overline">YOUR READING ACTIVITY</span><div className="profile-stat"><div className="profile-stat-icon"><BookOpen size={17} /></div><div><strong>{reservations.length}</strong><span>Total reservations</span></div></div><div className="profile-stat"><div className="profile-stat-icon profile-stat-green"><CalendarDays size={17} /></div><div><strong>{activeCount}</strong><span>Active right now</span></div></div></div>
          <div className="privacy-card"><div><ShieldCheck size={18} /><strong>Your details stay yours.</strong></div><p>Your account is stored securely on this device and is only accessible from this browser.</p><span>LOCAL & PRIVATE <span>✳</span></span></div>
        </aside>
      </div>
      <button className="profile-logout" onClick={onLogout}><LogOut size={16} /> Sign out of PageTurn</button>
    </div>
  );
}
