# CPIT-405: Internet Applications — Strict Final Exam Focus Map

This site is aligned **strictly** to the official **CPIT-405 Final Exam: Revision Guide** (`_extracted/attached_final_revision_guide.txt`) Focus slides, Topic Checklist, Common Mistakes, 7 Code Skeletons, and 10 Practice Questions (plus the matching Recent Past Final Exam in `_extracted/attached_past_final_recent.txt`). Old-Midterm-only topics, background-only Review topics, React, and MySQLi have been removed.

## Exam Weight Breakdown (30 Marks, 120 Minutes, Paper)
- **AJAX, fetch, JSON, and HTTP:** ~9.5 marks (32%) — Chapters 1 & 6
- **JavaScript, DOM, and Events:** ~8 marks (27%) — Chapters 4, 5 & 6
- **PHP Basics, Forms, Sessions, and Cookies:** ~7 marks (23%) — Chapter 9
- **HTML Forms and CSS:** 3 marks (10%) — Chapters 2 & 3
- **PDO and MySQL:** ~2.5 marks (8%, plus prepared statements in MCQ/short answers) — Chapter 10

## Active Chapters
1. **Chapter 1 (`chapter-01.html`) — HTTP Methods and Status Codes** (~8 min, 1 topic, 8 Qs, 1 red Exam Q)
   - Focus: `GET`, `POST`, `PUT`, `DELETE`, `GET` vs `POST` form limits, status codes `200`, `201`, `301`, `400`, `401`, `403`, `404`, `500`.
2. **Chapter 2 (`chapter-02.html`) — HTML Forms and Debugging Broken Forms** (~8 min, 1 topic, 8 Qs, 1 red Exam Q)
   - Focus: `<form action method>`, `<label for>`/`id`, `name` attribute for PHP, input types (`password`, `email`, `tel`, `radio`, `checkbox`, `submit` vs `button`/`reset`), `<select>`, `<textarea>`, and fixing 4-error broken forms.
3. **Chapter 3 (`chapter-03.html`) — CSS Selectors, `:hover` & `:focus`, Font Size, and Borders** (~11 min, 2 topics, 8 Qs)
   - Focus: CSS rules inside `<style>`, element/ID/class/grouping/compound/combinator selectors, `:hover`/`:focus`/child pseudo-classes, and `font-size`, `color`, `background-color`, `border`.
4. **Chapter 4 (`chapter-04.html`) — JavaScript Tracing: Variables, Objects, Arrays, Loops, and Functions** (~15 min, 3 topics, 10 Qs)
   - Focus: Line-by-line output tracing with `let`/`const`/`var`, coercion & `==` vs `===`, nested/dynamic object properties, arrays (`push`, `pop`, `join`, `length`), loops, and functions/arrow functions.
5. **Chapter 5 (`chapter-05.html`) — Browser JavaScript: DOM Manipulation and Events** (~16 min, 4 topics, 14 Qs, 4 red Exam Qs)
   - Focus: DOM tree, single vs list selectors (`Array.from().forEach`), `textContent`/`innerHTML`/`value`/`style`/`classList`/`src`, `createElement`/`appendChild`/`removeChild`/`remove`, and `addEventListener` events.
6. **Chapter 6 (`chapter-06.html`) — JSON, Promises, AJAX, Fetch API, and Array Methods** (~19 min, 4 topics, 16 Qs, 4 red Exam Qs)
   - Focus: JSON syntax/`stringify`/`parse`, callbacks vs Promises vs `async`/`await`, AJAX (JSON/HTML) & `XMLHttpRequest` (`onload`), `fetch()` with `.then()`/`.catch()`, `async`/`await`, `response.ok` (404 trap), and `map`/`filter`/`reduce`/`forEach`.
7. **Chapter 9 (`chapter-09.html`) — PHP Basics, Arrays, Forms, Validation, Cookies, and Sessions** (~23 min, 5 topics, 15 Qs, 4 red Exam Qs)
   - Focus: PHP syntax/scopes/superglobals, `.` concatenation, string functions (`strlen`, `strrev`, `strpos`, `substr`, `str_replace`, `trim`, `strtoupper`), default parameters, indexed/associative arrays + `foreach`, `$_GET`/`$_POST`, `isset`/`!empty`, `filter_var`, `htmlspecialchars`, `header`, SQL injection, cookies (client) vs sessions (server).
8. **Chapter 10 (`chapter-10.html`) — PDO and MySQL: Prepared Statements and CRUD Queries** (~13 min, 3 topics, 10 Qs, 3 red Exam Qs)
   - Focus: 100% pure PDO (`new PDO`, `ATTR_ERRMODE`/`ERRMODE_EXCEPTION`, `try`/`catch (PDOException $e)` + `$e->getMessage()`, `:named` prepared statements + `bindParam` + `PARAM_INT`/`STR` + `execute()`, `fetch` vs `fetchAll` + `PDO::FETCH_ASSOC` + `rowCount()`, and SQL injection defense). Zero MySQLi.
