import { useEffect, useState } from "react";
import { useLibrary } from "./context/LibraryContext.jsx";
import AuthPage from "./pages/AuthPage.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";
import BrowsePage from "./pages/BrowsePage.jsx";
import ReservationsPage from "./pages/ReservationsPage.jsx";
import ProfilePage from "./pages/ProfilePage.jsx";
import Shell from "./components/Shell.jsx";
import { BookCover } from "./components/BookCard.jsx";
import Modal from "./components/Modal.jsx";
import Toast from "./components/Toast.jsx";
import { CheckCircle2, Info } from "lucide-react";

export default function App() {
  const library = useLibrary();
  const [page, setPage] = useState("dashboard");
  const [toast, setToast] = useState(null);
  const [selectedBook, setSelectedBook] = useState(null);
  const [confirmReservation, setConfirmReservation] = useState(null);
  const notify = (message, type = "info") => setToast({ message, type, id: Date.now() });

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(null), 4200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const reserve = (book) => {
    try {
      library.reserveBook(book.id);
      setSelectedBook(null);
      notify(`“${book.title}” is reserved for you.`, "success");
    } catch (error) {
      notify(error.message || "Could not reserve this book.", "error");
    }
  };

  const cancel = (reservation) => {
    const book = library.books.find((item) => item.id === reservation.bookId);
    setConfirmReservation({ reservation, book });
  };

  const confirmCancel = () => {
    try {
      library.cancelReservation(confirmReservation.reservation.id);
      notify("Reservation cancelled. A copy is available again.", "success");
      setConfirmReservation(null);
    } catch (error) {
      notify(error.message || "Could not cancel this reservation.", "error");
      setConfirmReservation(null);
    }
  };

  if (!library.student) return <><AuthPage onLogin={library.login} onRegister={library.register} notify={notify} /><Toast key={toast?.id} toast={toast} onClose={() => setToast(null)} /></>;

  return (
    <Shell student={library.student} activePage={page} onNavigate={setPage} onLogout={library.logout}>
      {page === "dashboard" && <DashboardPage books={library.books} reservations={library.studentReservations} student={library.student} onNavigate={setPage} onReserve={reserve} onDetails={setSelectedBook} />}
      {page === "browse" && <BrowsePage books={library.books} reservations={library.studentReservations} onReserve={reserve} onDetails={setSelectedBook} />}
      {page === "reservations" && <ReservationsPage reservations={library.studentReservations} books={library.books} onCancel={cancel} />}
      {page === "profile" && <ProfilePage student={library.student} reservations={library.studentReservations} onSave={library.updateProfile} onLogout={library.logout} notify={notify} />}

      {selectedBook && <Modal title="Book details" onClose={() => setSelectedBook(null)} wide>
        <div className="book-detail">
          <div className="detail-cover-wrap"><BookCover book={selectedBook} /></div>
          <div className="detail-copy">
            <span className="section-overline">{selectedBook.category} · {selectedBook.year}</span>
            <h2>{selectedBook.title}</h2>
            <p className="detail-author">by {selectedBook.author}</p>
            <p className="detail-description">{selectedBook.description}</p>
            <div className="detail-meta"><span>ISBN</span><strong>{selectedBook.isbn}</strong><span>AVAILABILITY</span><strong>{selectedBook.availableCopies} of {selectedBook.totalCopies} copies</strong></div>
            {library.studentReservations.some((item) => item.bookId === selectedBook.id && item.status === "Confirmed")
              ? <div className="detail-reserved"><CheckCircle2 size={17} /> You already have this book reserved.</div>
              : selectedBook.availableCopies > 0
                ? <button className="primary-button detail-reserve" onClick={() => reserve(selectedBook)}><CheckCircle2 size={17} /> Reserve this book</button>
                : <div className="detail-unavailable"><Info size={17} /> All copies are currently reserved.</div>}
          </div>
        </div>
      </Modal>}

      {confirmReservation && <Modal title="Cancel reservation?" onClose={() => setConfirmReservation(null)}>
        <div className="confirm-content"><div className="confirm-icon"><Info size={22} /></div><p>Are you sure you want to cancel <strong>{confirmReservation.book?.title}</strong>? The copy will become available to other students.</p><div className="confirm-actions"><button className="secondary-button" onClick={() => setConfirmReservation(null)}>Keep reservation</button><button className="danger-button" onClick={confirmCancel}>Cancel reservation</button></div></div>
      </Modal>}
      <Toast key={toast?.id} toast={toast} onClose={() => setToast(null)} />
    </Shell>
  );
}
