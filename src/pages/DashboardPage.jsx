import { useMemo, useState } from "react";
import { ArrowRight, BookMarked, BookOpen, CalendarDays, Search, Sparkles } from "lucide-react";
import BookCard from "../components/BookCard.jsx";

export default function DashboardPage({ books, reservations, student, onNavigate, onReserve, onDetails }) {
  const [query, setQuery] = useState("");
  const active = reservations.filter((item) => item.status === "Confirmed");
  const recent = [...books].slice(-4).reverse();
  const matches = useMemo(() => query.trim()
    ? books.filter((book) => `${book.title} ${book.author} ${book.category}`.toLowerCase().includes(query.toLowerCase())).slice(0, 3)
    : [], [books, query]);
  return (
    <div className="dashboard-page page-enter">
      <section className="welcome-banner">
        <div className="welcome-copy">
          <span className="eyebrow welcome-eyebrow"><Sparkles size={13} /> YOUR SPACE TO DISCOVER</span>
          <h1>A good book is a<br />great place to <em>start.</em></h1>
          <p>Take a moment. Find a new perspective. Your next chapter is on the shelves.</p>
          <button className="welcome-cta" onClick={() => onNavigate("browse")}>Explore the collection <ArrowRight size={16} /></button>
        </div>
        <div className="welcome-art" aria-hidden="true">
          <div className="art-sun" /><div className="art-book art-book-one"><span>THE ART OF<br />SLOW LIVING</span></div>
          <div className="art-book art-book-two"><span>THE<br />WANDERER</span></div>
          <div className="art-book art-book-three"><span>GROW<br />THROUGH IT</span></div>
          <div className="art-leaf leaf-one" /><div className="art-leaf leaf-two" /><div className="art-leaf leaf-three" />
          <div className="art-caption">a world between<br />the pages <span>✳</span></div>
        </div>
        <div className="banner-student">A NOTE FOR YOU, {student.name.split(" ")[0].toUpperCase()} <span>✳</span></div>
      </section>

      <section className="stats-row" aria-label="Library statistics">
        <div className="stat-card"><div className="stat-icon stat-blue"><BookOpen size={18} /></div><div><span>IN THE COLLECTION</span><strong>{books.length}</strong><small>books to explore</small></div><div className="stat-mini">01</div></div>
        <div className="stat-card"><div className="stat-icon stat-green"><BookMarked size={18} /></div><div><span>READY TO RESERVE</span><strong>{books.reduce((sum, book) => sum + book.availableCopies, 0)}</strong><small>copies available</small></div><div className="stat-mini">02</div></div>
        <div className="stat-card"><div className="stat-icon stat-orange"><CalendarDays size={18} /></div><div><span>YOUR RESERVATIONS</span><strong>{active.length}</strong><small>active right now</small></div><div className="stat-mini">03</div></div>
      </section>

      <section className="dashboard-lower">
        <div className="recent-section">
          <div className="section-heading"><div><span className="section-overline">FRESH OFF THE SHELF</span><h2>Recently added</h2></div><button className="text-link" onClick={() => onNavigate("browse")}>View all books <ArrowRight size={15} /></button></div>
          <div className="book-grid recent-grid">{recent.map((book) => <BookCard key={book.id} book={book} active={reservations.some((item) => item.bookId === book.id && item.status === "Confirmed")} onReserve={() => onReserve(book)} onDetails={() => onDetails(book)} />)}</div>
        </div>
        <aside className="quick-search-panel">
          <span className="section-overline">LOOKING FOR SOMETHING?</span>
          <h2>Find a book<br />that <em>finds you.</em></h2>
          <p>Search by title, author, or a subject you're curious about.</p>
          <label className="search-field dashboard-search"><Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Try “design” or “Dune”" aria-label="Search books" /><span>↵</span></label>
          {query && <div className="quick-results">
            {matches.length ? matches.map((book) => <button key={book.id} onClick={() => onDetails(book)}><span>{book.title}</span><small>{book.author}</small><ArrowRight size={14} /></button>) : <div className="quick-empty">No books match that search yet.</div>}
            <button className="quick-all" onClick={() => onNavigate("browse")}>Search all books <ArrowRight size={14} /></button>
          </div>}
          {!query && <div className="search-quote"><span>“</span><div>There is no friend as loyal<br />as a book.<small>— Ernest Hemingway</small></div></div>}
        </aside>
      </section>
    </div>
  );
}
