import { BookmarkCheck, CalendarDays, Check, Clock3, RotateCcw } from "lucide-react";
import { BookCover } from "../components/BookCard.jsx";

function formatDate(value) {
  return new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric" }).format(new Date(value));
}

export default function ReservationsPage({ reservations, books, onCancel }) {
  const sorted = [...reservations].sort((a, b) => new Date(b.reservedAt) - new Date(a.reservedAt));
  const active = sorted.filter((reservation) => reservation.status === "Confirmed");
  const history = sorted.filter((reservation) => reservation.status !== "Confirmed");
  const bookFor = (id) => books.find((book) => book.id === id);
  return (
    <div className="page-enter">
      <div className="page-heading"><div><span className="section-overline">YOUR READING JOURNEY</span><h1>My <em>reservations.</em></h1><p>Your reading list, all in one place.</p></div><div className="reservation-count"><BookmarkCheck size={18} /><strong>{active.length}</strong><span>ACTIVE</span></div></div>
      <section className="reservation-section">
        <div className="section-heading compact-heading"><div><span className="section-overline">ON YOUR LIST</span><h2>Active reservations <span className="count-badge">{active.length}</span></h2></div></div>
        {active.length ? <div className="reservation-list">{active.map((reservation) => {
          const book = bookFor(reservation.bookId);
          if (!book) return null;
          return <article className="reservation-card" key={reservation.id}><div className="reservation-cover"><BookCover book={book} compact /></div><div className="reservation-info"><span className="book-category">{book.category}</span><h3>{book.title}</h3><p>by {book.author}</p><div className="reservation-date"><CalendarDays size={14} /> Reserved {formatDate(reservation.reservedAt)}</div></div><div className="reservation-status"><span><span className="status-dot" /> CONFIRMED</span><small>Ready for pickup</small></div><button className="cancel-button" onClick={() => onCancel(reservation)}>Cancel reservation</button></article>;
        })}</div> : <div className="empty-state reservation-empty"><div className="empty-icon"><BookmarkCheck size={22} /></div><h2>Your reading list is a blank page.</h2><p>Explore the shelves and reserve a book to get started.</p><span className="empty-decoration">✳</span></div>}
      </section>
      <section className="reservation-section history-section">
        <div className="section-heading compact-heading"><div><span className="section-overline">THE STORY SO FAR</span><h2>Reservation history <span className="count-badge">{history.length}</span></h2></div></div>
        {history.length ? <div className="history-list">{history.map((reservation) => {
          const book = bookFor(reservation.bookId);
          if (!book) return null;
          const cancelled = reservation.status === "Cancelled";
          return <div className="history-row" key={reservation.id}><div className={`history-icon ${cancelled ? "history-cancelled" : ""}`}>{cancelled ? <RotateCcw size={17} /> : <Check size={17} />}</div><div className="history-book"><strong>{book.title}</strong><span>{book.author}</span></div><div className="history-date"><Clock3 size={14} />{formatDate(cancelled ? reservation.cancelledAt : reservation.reservedAt)}</div><span className={`history-status ${cancelled ? "status-cancelled" : ""}`}>{reservation.status}</span></div>;
        })}</div> : <p className="history-note">Completed and cancelled reservations will appear here.</p>}
      </section>
    </div>
  );
}
