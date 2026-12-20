# CPIT-405: Internet Applications — Final Exam Revision Map

This map aligns the study site strictly with the official **CPIT-405 Final Exam: Revision Guide** (`_extracted/attached_final_revision_guide.txt`) and **all four past exam files** in `_extracted/`:
- `_extracted/attached_past_midterm_fall2023.txt`
- `_extracted/attached_past_midterm_solved_notes.txt` (Fall 2024 Midterm)
- `_extracted/attached_past_final_fall2023.txt`
- `_extracted/attached_past_final_recent.txt` (Recent Past Final Exam: Sections A, B, and C.1)

## Exam Weight Breakdown (30 Marks, 120 Minutes, Paper)
- **AJAX, fetch, JSON, and HTTP:** ~9.5 marks (32%) — Chapters 1 & 6
- **JavaScript, DOM, and Events:** ~8 marks (27%) — Chapters 4, 5 & 6
- **PHP Basics, Forms, Sessions, and Cookies:** ~7 marks (23%) — Chapter 9
- **HTML Forms and CSS:** 3 marks (10%) — Chapters 2 & 3 *(CSS layouts slides 60–70 excluded)*
- **PDO and MySQL:** ~2.5 marks (8%, plus prepared statements in MCQ/short answers) — Chapter 10
- **React (old Ch 7–8):** Excluded from the Final Exam and removed from this site.

## Active Chapters
1. **Chapter 1 (`chapter-01.html`) — HTTP Methods, Status Codes, and Web Essentials**
   - Trimmed to: Internet vs World Wide Web, HTTP methods (`GET`, `POST`, `PUT`, `DELETE`, `GET` vs `POST` form limits), and status codes (`200`, `201`, `301`, `302`, `400`, `401`, `403`, `404`, `500`).
   - Removed: OSI/TCP-IP models, HTTP/1.1–3, URL/URI 6 parts, 7-step page load, static/dynamic, three-tier architecture.
   - Red Exam Questions: Revision Guide Practice Q1 (`201 Created`).
2. **Chapter 2 (`chapter-02.html`) — HTML Forms, Tables, Links, and Structure**
   - Trimmed to: Document skeleton & void elements, links & lists, tables (`colspan`/`rowspan`), and **Focus** HTML forms & debugging 4-error forms (`action`, `method`, `name`, `type`, `label for`/`id`, `submit` button, `<textarea>`).
   - Removed: `<video>`/`<audio>`/`<iframe>` multimedia and Block/Inline/Semantic Sectioning.
   - Red Exam Questions: Revision Guide Practice Q9 (4-error `/join` form).
3. **Chapter 3 (`chapter-03.html`) — CSS Selectors, States, Box Model, and Specificity**
   - Trimmed to: Applying CSS, core/attribute/combinator selectors, **Focus** pseudo-classes (`:hover`, `:focus`, `:visited`, `:first-child`, `:last-child`, `:nth-child`), **Focus** properties (`font-size`, `color`, `background-color`, `border`), Box Model & TRBL shorthand, units (`rem` vs `em`), and specificity/`!important`.
   - Removed: Pseudo-elements and all optional layouts (`float`, Flexbox, Grid).
4. **Chapter 4 (`chapter-04.html`) — JavaScript Fundamentals: Variables, Objects, Arrays, Loops, and Functions**
   - Review slides JS 3–58 for code-output tracing + all 19 past-exam items including nested `weather` object access and adding `weather.humidity = 60` on a `const` object.
   - Trimmed: IIFE and unused `Math` trivia.
5. **Chapter 5 (`chapter-05.html`) — Browser JavaScript: DOM Manipulation, Events, and Cookies**
   - **Focus** JS 59–68 & 75–100 + Review 69–74: DOM tree, single vs list selectors (`getElementById`, `querySelector`, `querySelectorAll`, `getElementsByTagName`, `Array.from().forEach`), `textContent`/`innerText`/`innerHTML`/`value`/`style`/`classList`/`src`, `createElement`/`appendChild`/`removeChild`/`firstElementChild`/`remove`, `addEventListener` (`click`, `dblclick`, `input`, `change`, `submit`, `blur`, `focus`, `mouseout`, `mouseover`, `mousedown`, `keydown`, `keyup`, `load`), and `document.cookie`.
   - Red Exam Questions: Revision Guide Skeletons #4 & #5, Practice Q2 & Q4.
6. **Chapter 6 (`chapter-06.html`) — JSON, Promises, AJAX, Fetch API, and Array Methods**
   - **#1 Focus** JS 101–125 + Review 139–146: JSON rules & `stringify`/`parse`, callbacks vs Promises vs `async`/`await`, AJAX (JSON or HTML) & `XMLHttpRequest` (`onload`/`onreadystatechange`), `fetch()` with `.then()`/`.catch()`, `async`/`await`, `response.ok` (404 trap), and `map`/`filter`/`reduce`/`forEach` tracing.
   - Removed: Higher-Order Function factory theory and `some`/`every`.
   - Red Exam Questions: Revision Guide Skeletons #1, #2, #3, and Practice Q7.
7. **Chapter 9 (`chapter-09.html`) — PHP Basics, Arrays, Forms, Validation, Cookies, and Sessions**
   - **Focus** PHP 18, 34–39, 42–56 + Review 10–41: syntax/scopes/superglobals, `.` concatenation, string functions (`strlen`, `strrev`, `strpos`, `substr`, `str_replace`, `trim`, `strtoupper`), default parameters, indexed & associative arrays (`count`, `foreach`, manual max loop), forms (`$_GET`/`$_POST`, `isset`/`empty`, `filter_var` `INT`/`EMAIL`, `htmlspecialchars`, `header`), SQL injection, cookies (client) vs sessions (server, `session_start` before output, `session_destroy`).
   - Removed: Hack/HHVM/frameworks, `define()` constants, and `include`/`require`.
   - Red Exam Questions: Revision Guide Skeleton #6, Practice Q3, Q5, and Q8.
8. **Chapter 10 (`chapter-10.html`) — PDO and MySQL: Prepared Statements and CRUD Queries**
   - **Focus** PHP 63–67 + Review 57–62: `new PDO()`, `ATTR_ERRMODE`/`ERRMODE_EXCEPTION`, `try`/`catch (PDOException $e)` + `$e->getMessage()`, prepared statements (`:named`, `bindParam`, `PDO::PARAM_INT`/`PARAM_STR`, `execute`), `fetch`/`fetchAll`/`PDO::FETCH_ASSOC`/`rowCount`, SQL injection defense, plus concise MySQLi prepared `INSERT` (Fall 2023 Final Q5.4).
   - Removed: Separation of Concerns (PHP vs HTML) and CRUD RESTful APIs / Postman.
   - Red Exam Questions: Revision Guide Skeleton #7, Practice Q6 & Q10.
