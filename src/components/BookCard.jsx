import { ArrowUpRight, Bookmark, Check, Clock3 } from "lucide-react";

export function BookCover({ book, compact = false }) {
  return (
    <div className={`book-cover cover-${book.color} ${compact ? "cover-compact" : ""}`}>
      <div className="cover-orbit" />
      <div className="cover-content">
        <span className="cover-category">{book.category}</span>
        <strong>{book.title}</strong>
        <span className="cover-author">{book.author}</span>
      </div>
      <div className="cover-spine" />
    </div>
  );
}

export default function BookCard({ book, active, onReserve, onDetails }) {
  const available = book.availableCopies > 0;
  return (
    <article className="book-card">
      <button className="book-cover-button" onClick={onDetails} aria-label={`View details for ${book.title}`}>
        <BookCover book={book} />
        <span className={`availability-pill ${available ? "is-available" : "is-unavailable"}`}>
          <span />{available ? `${book.availableCopies} available` : "All reserved"}
        </span>
      </button>
      <div className="book-card-body">
        <div className="book-card-heading">
          <div>
            <p className="book-category">{book.category}</p>
            <h3>{book.title}</h3>
          </div>
          <button className="icon-button details-icon" onClick={onDetails} aria-label={`More details about ${book.title}`}><ArrowUpRight size={17} /></button>
        </div>
        <p className="book-author">by {book.author}</p>
        <div className="book-card-footer">
          <span className="book-isbn">ISBN {book.isbn.slice(-7)}</span>
          {active ? (
            <span className="reserved-label"><Check size={14} /> Reserved</span>
          ) : available ? (
            <button className="reserve-button" onClick={onReserve}><Bookmark size={14} /> Reserve</button>
          ) : (
            <span className="unavailable-label"><Clock3 size={14} /> Unavailable</span>
          )}
        </div>
      </div>
    </article>
  );
}
