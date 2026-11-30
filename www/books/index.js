// Alle Bücher der App. Neues Buch: Ordner unter books/ anlegen und hier an beiden Stellen eintragen.
import villaMorgenrot from './villa-morgenrot/book.js';
import augeDesJaguars from './auge-des-jaguars/book.js';
import stationNyx from './station-nyx/book.js';
import dieAlchemistin from './die-alchemistin/book.js';

export const BOOKS = [villaMorgenrot, augeDesJaguars, stationNyx, dieAlchemistin];
// Ordner der Bücher (für die Übersetzungsdateien), gleiche Reihenfolge wie BOOKS
export const BOOK_DIRS = ['books/villa-morgenrot', 'books/auge-des-jaguars', 'books/station-nyx', 'books/die-alchemistin'];
