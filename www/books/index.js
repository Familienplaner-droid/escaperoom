// Alle Bücher der App. Neues Buch: Ordner unter books/ anlegen und hier an beiden Stellen eintragen.
import villaMorgenrot from './villa-morgenrot/book.js';
import augeDesJaguars from './auge-des-jaguars/book.js';
import stationNyx from './station-nyx/book.js';
import dieAlchemistin from './die-alchemistin/book.js';
import nachtzug from './nachtzug/book.js';
import hotelAmNebelsee from './hotel-am-nebelsee/book.js';
import aurora from './aurora/book.js';

// Spezialbücher (Blickrichtungen, Zoom, Videos) gibt es nur in der App, nicht in der Schüler-Datei.
// tools/html_datei.py setzt window.__questoryStudent und lässt die Ordner aus SPECIAL_DIRS weg.
const STUDENT = typeof window !== 'undefined' && window.__questoryStudent;
const SPECIAL = STUDENT ? [] : [aurora];
export const SPECIAL_DIRS = ['books/aurora'];

export const BOOKS = [villaMorgenrot, augeDesJaguars, stationNyx, dieAlchemistin, nachtzug, hotelAmNebelsee, ...SPECIAL];
// Ordner der Bücher (für die Übersetzungsdateien), gleiche Reihenfolge wie BOOKS
export const BOOK_DIRS = ['books/villa-morgenrot', 'books/auge-des-jaguars', 'books/station-nyx', 'books/die-alchemistin', 'books/nachtzug', 'books/hotel-am-nebelsee', ...(STUDENT ? [] : SPECIAL_DIRS)];
