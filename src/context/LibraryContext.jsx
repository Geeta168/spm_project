import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { hashPassword, loadBooks, loadCollection, saveValue, STORAGE_KEYS } from "../utils/storage.js";

const LibraryContext = createContext(null);

function createId(prefix) {
  return `${prefix}-${globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(16).slice(2)}`}`;
}

export function LibraryProvider({ children }) {
  const [students, setStudents] = useState(() => loadCollection(STORAGE_KEYS.students, []));
  const [books, setBooks] = useState(loadBooks);
  const [reservations, setReservations] = useState(() => loadCollection(STORAGE_KEYS.reservations, []));
  const [studentId, setStudentId] = useState(() => loadCollection(STORAGE_KEYS.session, null));

  const persist = useCallback((key, value) => {
    saveValue(key, value);
  }, []);

  const register = useCallback(async ({ name, email, studentNumber, password }) => {
    const normalizedEmail = email.trim().toLowerCase();
    if (students.some((student) => student.email === normalizedEmail)) {
      throw new Error("An account with this email already exists.");
    }
    if (students.some((student) => student.studentNumber.toLowerCase() === studentNumber.trim().toLowerCase())) {
      throw new Error("This student ID is already registered.");
    }
    const student = {
      id: createId("student"),
      name: name.trim(),
      email: normalizedEmail,
      studentNumber: studentNumber.trim(),
      passwordHash: await hashPassword(password),
      joinedAt: new Date().toISOString(),
    };
    const updatedStudents = [...students, student];
    persist(STORAGE_KEYS.students, updatedStudents);
    persist(STORAGE_KEYS.session, student.id);
    setStudents(updatedStudents);
    setStudentId(student.id);
  }, [persist, students]);

  const login = useCallback(async (email, password) => {
    const normalizedEmail = email.trim().toLowerCase();
    const student = students.find((item) => item.email === normalizedEmail);
    if (!student || student.passwordHash !== await hashPassword(password)) {
      throw new Error("The email or password you entered is incorrect.");
    }
    persist(STORAGE_KEYS.session, student.id);
    setStudentId(student.id);
  }, [persist, students]);

  const logout = useCallback(() => {
    localStorage.removeItem(STORAGE_KEYS.session);
    setStudentId(null);
  }, []);

  const updateProfile = useCallback((updates) => {
    const student = students.find((item) => item.id === studentId);
    if (!student) throw new Error("Your student account could not be found.");
    const normalizedEmail = updates.email.trim().toLowerCase();
    if (students.some((item) => item.id !== studentId && item.email === normalizedEmail)) {
      throw new Error("That email address is already associated with another account.");
    }
    if (students.some((item) => item.id !== studentId && item.studentNumber.toLowerCase() === updates.studentNumber.trim().toLowerCase())) {
      throw new Error("That student ID is already associated with another account.");
    }
    const updatedStudents = students.map((item) => item.id === studentId
      ? { ...item, name: updates.name.trim(), email: normalizedEmail, studentNumber: updates.studentNumber.trim() }
      : item);
    persist(STORAGE_KEYS.students, updatedStudents);
    setStudents(updatedStudents);
  }, [persist, studentId, students]);

  const reserveBook = useCallback((bookId) => {
    const book = books.find((item) => item.id === bookId);
    if (!book) throw new Error("This book could not be found.");
    if (book.availableCopies < 1) throw new Error("This book is currently out of stock.");
    if (reservations.some((item) => item.studentId === studentId && item.bookId === bookId && item.status === "Confirmed")) {
      throw new Error("You already have an active reservation for this book.");
    }
    const updatedBooks = books.map((item) => item.id === bookId
      ? { ...item, availableCopies: item.availableCopies - 1 }
      : item);
    const reservation = {
      id: createId("reservation"),
      studentId,
      bookId,
      status: "Confirmed",
      reservedAt: new Date().toISOString(),
    };
    const updatedReservations = [reservation, ...reservations];
    persist(STORAGE_KEYS.books, updatedBooks);
    persist(STORAGE_KEYS.reservations, updatedReservations);
    setBooks(updatedBooks);
    setReservations(updatedReservations);
    return reservation;
  }, [books, persist, reservations, studentId]);

  const cancelReservation = useCallback((reservationId) => {
    const reservation = reservations.find((item) => item.id === reservationId && item.studentId === studentId);
    if (!reservation || reservation.status !== "Confirmed") {
      throw new Error("This active reservation could not be found.");
    }
    const updatedReservations = reservations.map((item) => item.id === reservationId
      ? { ...item, status: "Cancelled", cancelledAt: new Date().toISOString() }
      : item);
    const updatedBooks = books.map((item) => item.id === reservation.bookId
      ? { ...item, availableCopies: Math.min(item.totalCopies, item.availableCopies + 1) }
      : item);
    persist(STORAGE_KEYS.reservations, updatedReservations);
    persist(STORAGE_KEYS.books, updatedBooks);
    setReservations(updatedReservations);
    setBooks(updatedBooks);
  }, [books, persist, reservations, studentId]);

  const activeStudent = students.find((student) => student.id === studentId) ?? null;
  const studentReservations = reservations.filter((item) => item.studentId === studentId);
  const value = useMemo(() => ({
    students,
    books,
    reservations,
    student: activeStudent,
    studentReservations,
    register,
    login,
    logout,
    updateProfile,
    reserveBook,
    cancelReservation,
  }), [activeStudent, books, cancelReservation, login, logout, register, reservations, studentReservations, students, updateProfile, reserveBook]);

  return <LibraryContext.Provider value={value}>{children}</LibraryContext.Provider>;
}

export function useLibrary() {
  const context = useContext(LibraryContext);
  if (!context) throw new Error("useLibrary must be used inside LibraryProvider.");
  return context;
}
