import { initialBooks } from "../data/books.js";

export const STORAGE_KEYS = {
  students: "pageturn_students",
  books: "pageturn_books",
  reservations: "pageturn_reservations",
  session: "pageturn_session",
};

function readJSON(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch (error) {
    console.error(`Could not read ${key} from LocalStorage.`, error);
    return fallback;
  }
}

export function loadCollection(key, fallback) {
  return readJSON(key, fallback);
}

export function loadBooks() {
  const saved = readJSON(STORAGE_KEYS.books, null);
  if (Array.isArray(saved)) return saved;
  localStorage.setItem(STORAGE_KEYS.books, JSON.stringify(initialBooks));
  return initialBooks;
}

export function saveValue(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Could not save ${key} to LocalStorage.`, error);
    throw new Error("Your browser could not save this change. Check available storage and try again.");
  }
}

export async function hashPassword(password) {
  if (!globalThis.crypto?.subtle) {
    throw new Error("Secure password storage is unavailable in this browser context.");
  }
  const data = new TextEncoder().encode(password);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}
