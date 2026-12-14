import { useState } from "react";
import { ArrowRight, BookOpen, CheckCircle2, Eye, EyeOff, LibraryBig } from "lucide-react";

export default function AuthPage({ onLogin, onRegister, notify }) {
  const [mode, setMode] = useState("login");
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [form, setForm] = useState({ name: "", studentNumber: "", email: "", password: "" });
  const isRegister = mode === "register";
  const update = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  const submit = async (event) => {
    event.preventDefault();
    setBusy(true);
    try {
      if (isRegister) await onRegister(form);
      else await onLogin(form.email, form.password);
      notify("Welcome to PageTurn. Happy reading!", "success");
    } catch (error) {
      notify(error.message || "Something went wrong. Please try again.", "error");
    } finally {
      setBusy(false);
    }
  };
  return (
    <div className="auth-page">
      <aside className="auth-aside">
        <div className="auth-brand"><div className="brand-mark"><BookOpen size={20} /></div><span>page<span>turn</span></span></div>
        <div className="auth-story">
          <span className="eyebrow"><span className="eyebrow-dot" /> YOUR CAMPUS LIBRARY, REIMAGINED</span>
          <h1>Find your next<br />great <em>read.</em></h1>
          <p>Discover stories, ideas, and new perspectives. Your campus library is just a click away.</p>
          <div className="auth-features">
            <div><CheckCircle2 size={17} /><span>Browse 18+ hand-picked titles</span></div>
            <div><CheckCircle2 size={17} /><span>Reserve books in a single click</span></div>
            <div><CheckCircle2 size={17} /><span>Keep your reading in one place</span></div>
          </div>
        </div>
        <div className="auth-aside-footer"><span>READ A LITTLE. LEARN A LOT.</span><span>EST. FOR CURIOUS MINDS</span></div>
        <div className="auth-decoration decoration-one" /><div className="auth-decoration decoration-two" />
      </aside>
      <main className="auth-main">
        <div className="auth-top-note"><LibraryBig size={16} /> Student Library Portal</div>
        <div className="auth-card">
          <div className="auth-card-heading">
            <span className="auth-kicker">{isRegister ? "START YOUR STORY" : "WELCOME BACK"}</span>
            <h2>{isRegister ? "Create your account" : "Sign in to PageTurn"}</h2>
            <p>{isRegister ? "A whole library of ideas, one account away." : "Your next great read is waiting for you."}</p>
          </div>
          <form onSubmit={submit}>
            {isRegister && <>
              <label className="form-field"><span>Full name</span><input name="name" value={form.name} onChange={update} placeholder="e.g. Alex Morgan" autoComplete="name" required maxLength={70} /></label>
              <label className="form-field"><span>Student ID</span><input name="studentNumber" value={form.studentNumber} onChange={update} placeholder="e.g. STU2025001" required maxLength={30} /></label>
            </>}
            <label className="form-field"><span>College email</span><input type="email" name="email" value={form.email} onChange={update} placeholder="you@college.edu" autoComplete="email" required maxLength={254} /></label>
            <label className="form-field"><span>Password</span><div className="password-wrap"><input type={showPassword ? "text" : "password"} name="password" value={form.password} onChange={update} placeholder="At least 8 characters" autoComplete={isRegister ? "new-password" : "current-password"} required minLength={8} /><button type="button" className="password-toggle" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? "Hide password" : "Show password"}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></div></label>
            <button type="submit" className="auth-submit" disabled={busy}>{busy ? "Please wait..." : isRegister ? "Create account" : "Sign in"} {!busy && <ArrowRight size={17} />}</button>
          </form>
          <div className="auth-switch">{isRegister ? "Already have an account?" : "New to PageTurn?"} <button onClick={() => setMode(isRegister ? "login" : "register")}>{isRegister ? "Sign in" : "Create an account"}</button></div>
          <div className="auth-privacy"><span /> Your student account stays on this device</div>
        </div>
        <footer className="auth-footer"><span>© {new Date().getFullYear()} PAGETURN LIBRARY</span><span>MADE FOR THE LOVE OF READING</span></footer>
      </main>
    </div>
  );
}
