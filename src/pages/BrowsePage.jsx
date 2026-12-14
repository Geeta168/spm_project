import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, Sparkles } from "lucide-react";
import BookCard from "../components/BookCard.jsx";

export default function BrowsePage({ books, reservations, onReserve, onDetails }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All books");
  const categories = ["All books", ...new Set(books.map((book) => book.category))];
  const filtered = useMemo(() => books.filter((book) => {
    const matchesCategory = category === "All books" || book.category === category;
    const matchesQuery = `${book.title} ${book.author} ${book.category} ${book.isbn}`.toLowerCase().includes(query.trim().toLowerCase());
    return matchesCategory && matchesQuery;
  }), [books, category, query]);
  return (
    <div className="page-enter">
      <div className="page-heading browse-heading"><div><span className="section-overline">THE COLLECTION</span><h1>Find your next <em>favorite.</em></h1><p>Thoughtful reads for curious minds. Pick a shelf and start exploring.</p></div><div className="collection-note"><Sparkles size={15} /><span>{books.length} titles, selected for you</span></div></div>
      <div className="browse-toolbar">
        <label className="search-field browse-search"><Search size={18} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search title, author, category, ISBN..." aria-label="Search the collection" />{query && <button aria-label="Clear search" onClick={() => setQuery("")}>×</button>}</label>
        <div className="filter-label"><SlidersHorizontal size={15} /><span>FILTER BY</span></div>
        <div className="category-pills" role="group" aria-label="Filter by category">{categories.map((item) => <button key={item} className={`category-pill ${item === category ? "category-selected" : ""}`} onClick={() => setCategory(item)}>{item}</button>)}</div>
      </div>
      <div className="results-heading"><span>{query || category !== "All books" ? `${filtered.length} ${filtered.length === 1 ? "book" : "books"} found` : "ALL TITLES"}</span><span>{filtered.reduce((sum, book) => sum + book.availableCopies, 0)} copies available</span></div>
      {filtered.length ? <div className="book-grid browse-grid">{filtered.map((book) => <BookCard key={book.id} book={book} active={reservations.some((item) => item.bookId === book.id && item.status === "Confirmed")} onReserve={() => onReserve(book)} onDetails={() => onDetails(book)} />)}</div> : <div className="empty-state"><div className="empty-icon"><Search size={23} /></div><h2>No books found</h2><p>Try a different title, author, or category.</p><button className="secondary-button" onClick={() => { setQuery(""); setCategory("All books"); }}>Clear filters</button></div>}
    </div>
  );
}
