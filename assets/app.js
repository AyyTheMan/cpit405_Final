/* Course Study Site — Zero-dependency interactive runtime */
(function () {
  const THEME_KEY = "course_site_theme";
  const PROGRESS_PREFIX = "course_site_progress::";
  const courseSlug = document.body.dataset.courseSlug || "course";
  const chapterId = document.body.dataset.chapterId || "";

  function loadProgress() {
    try {
      return JSON.parse(localStorage.getItem(PROGRESS_PREFIX + courseSlug) || "{}");
    } catch {
      return {};
    }
  }

  function saveProgress(data) {
    try {
      localStorage.setItem(PROGRESS_PREFIX + courseSlug, JSON.stringify(data));
    } catch {
      /* ignore private-mode quota errors */
    }
  }

  /* 1. Light / Dark Theme Toggle */
  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY) || "dark";
    document.documentElement.dataset.theme = saved;
    const btn = document.getElementById("theme-toggle");
    if (!btn) return;
    const updateLabel = () => {
      const isLight = document.documentElement.dataset.theme === "light";
      btn.textContent = isLight ? "Dark Mode" : "Light Mode";
      btn.setAttribute("aria-pressed", String(isLight));
    };
    updateLabel();
    btn.addEventListener("click", () => {
      const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
      document.documentElement.dataset.theme = next;
      localStorage.setItem(THEME_KEY, next);
      updateLabel();
    });
  }

  /* 2. Quick Review Mode Toggle */
  function initQuickReview() {
    const btn = document.getElementById("quick-review-toggle");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const active = document.body.classList.toggle("quick-review-mode");
      btn.classList.toggle("is-active", active);
      btn.textContent = active ? "Full Study Mode" : "Quick Review";
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  /* 3. Block B Interactive SVG / Panel Tabs */
  function initFigureTabs() {
    document.querySelectorAll("[data-fig-tabs]").forEach((figure) => {
      const buttons = figure.querySelectorAll(".fig-pill[data-target]");
      const panels = figure.querySelectorAll("[data-fig-panel]");
      const noteEl = figure.querySelector(".block-b-note");
      if (!buttons.length) return;

      const activate = (targetId) => {
        buttons.forEach((b) => {
          const on = b.dataset.target === targetId;
          b.classList.toggle("is-active", on);
          b.setAttribute("aria-pressed", String(on));
          if (on && noteEl && b.dataset.note) {
            noteEl.textContent = b.dataset.note;
          }
        });
        panels.forEach((panel) => {
          const match = panel.dataset.figPanel === targetId;
          if (panel.tagName.toLowerCase() === "g") {
            panel.style.display = match ? "" : "none";
          } else {
            panel.hidden = !match;
          }
        });
      };

      buttons.forEach((btn) => {
        btn.addEventListener("click", () => activate(btn.dataset.target));
      });
      const initial = figure.querySelector(".fig-pill.is-active") || buttons[0];
      if (initial) activate(initial.dataset.target);
    });
  }

  /* 4. Live HTML/CSS/JS Preview Frames */
  function initLivePreviews() {
    document.querySelectorAll("[data-live-preview]").forEach((box) => {
      const tpl = box.querySelector("template.preview-src");
      const frame = box.querySelector("iframe.live-preview-frame");
      const codeEl = box.querySelector(".live-preview-code code");
      if (!tpl || !frame) return;
      const rawHtml = tpl.innerHTML.trim();
      frame.setAttribute("sandbox", "allow-scripts");
      frame.srcdoc = rawHtml;
      if (codeEl && !codeEl.textContent.trim()) {
        codeEl.textContent = rawHtml;
      }
    });
  }

  /* 5. Block C Interactive Pin Comparator */
  function initPinComparators() {
    document.querySelectorAll("[data-pin-comparator]").forEach((wrap) => {
      const dataScript = wrap.querySelector("script.pin-data");
      if (!dataScript) return;
      let payload;
      try {
        payload = JSON.parse(dataScript.textContent);
      } catch {
        return;
      }
      const items = payload.items || [];
      const fields = payload.fields || [];
      if (items.length < 2) return;

      const selA = wrap.querySelector(".pin-select-a");
      const selB = wrap.querySelector(".pin-select-b");
      const colA = wrap.querySelector(".pin-col-a");
      const colB = wrap.querySelector(".pin-col-b");
      if (!selA || !selB || !colA || !colB) return;

      const fillOptions = (sel, defaultIdx) => {
        sel.innerHTML = "";
        items.forEach((item, idx) => {
          const opt = document.createElement("option");
          opt.value = String(idx);
          opt.textContent = item.name;
          if (idx === defaultIdx) opt.selected = true;
          sel.appendChild(opt);
        });
      };

      const renderCol = (container, item) => {
        container.innerHTML = "";
        const h4 = document.createElement("h4");
        h4.textContent = item.name;
        container.appendChild(h4);
        fields.forEach((field) => {
          const row = document.createElement("div");
          row.className = "pin-row";
          const lbl = document.createElement("strong");
          lbl.textContent = field;
          const val = document.createElement("span");
          val.textContent = (item.values && item.values[field]) || "";
          row.appendChild(lbl);
          row.appendChild(val);
          container.appendChild(row);
        });
      };

      fillOptions(selA, 0);
      fillOptions(selB, 1);
      const update = () => {
        renderCol(colA, items[Number(selA.value)] || items[0]);
        renderCol(colB, items[Number(selB.value)] || items[1]);
      };
      selA.addEventListener("change", update);
      selB.addEventListener("change", update);
      update();
    });
  }

  /* 6. Topic Knowledge Checks (Instant Feedback) */
  function initTopicChecks() {
    document.querySelectorAll(".topic-check").forEach((box) => {
      const correctIdx = Number(box.dataset.correct);
      const explanation = box.dataset.explanation || "";
      const buttons = box.querySelectorAll(".quiz-option");
      const feedback = box.querySelector(".quiz-feedback");
      if (!buttons.length || !feedback) return;

      buttons.forEach((btn, idx) => {
        btn.addEventListener("click", () => {
          const isRight = idx === correctIdx;
          buttons.forEach((b, i) => {
            b.disabled = true;
            b.classList.remove("is-selected", "is-correct", "is-wrong");
            if (i === correctIdx) b.classList.add("is-correct");
            else if (i === idx && !isRight) b.classList.add("is-wrong");
          });
          feedback.className = "quiz-feedback is-visible " + (isRight ? "is-correct" : "is-wrong");
          feedback.innerHTML = "";
          const lead = document.createElement("strong");
          lead.textContent = isRight ? "Correct. " : "Not quite. ";
          feedback.appendChild(lead);
          feedback.appendChild(document.createTextNode(explanation));
        });
      });
    });
  }

  /* 7. Chapter Checkpoint (Practice Mode + Mock Exam Mode) */
  function initCheckpoint() {
    const section = document.querySelector(".checkpoint");
    if (!section) return;
    const dataEl = section.querySelector("script.checkpoint-data");
    const bodyEl = section.querySelector(".checkpoint-body");
    const modeBtns = section.querySelectorAll(".mode-btn");
    if (!dataEl || !bodyEl) return;

    let questions = [];
    try {
      const parsed = JSON.parse(dataEl.textContent);
      questions = Array.isArray(parsed) ? parsed : parsed.questions || [];
    } catch {
      return;
    }
    if (!questions.length) return;

    let currentMode = "practice";
    let timerHandle = null;
    let elapsedSeconds = 0;

    function stopTimer() {
      if (timerHandle) {
        clearInterval(timerHandle);
        timerHandle = null;
      }
    }

    function formatTime(secs) {
      const m = String(Math.floor(secs / 60)).padStart(2, "0");
      const s = String(secs % 60).padStart(2, "0");
      return m + ":" + s;
    }

    function appendExplanation(container, q, isRight) {
      container.innerHTML = "";
      container.className = "quiz-feedback is-visible " + (isRight ? "is-correct" : "is-wrong");
      const lead = document.createElement("strong");
      lead.textContent = isRight ? "Correct. " : "Incorrect. ";
      container.appendChild(lead);
      container.appendChild(document.createTextNode(q.explanation || ""));
      if (q.sourceNote) {
        const br = document.createElement("br");
        const note = document.createElement("span");
        note.className = "source-note";
        note.textContent = q.sourceNote;
        container.appendChild(br);
        container.appendChild(note);
      }
    }

    function renderMode(mode) {
      stopTimer();
      currentMode = mode;
      modeBtns.forEach((b) => {
        const on = b.dataset.mode === mode;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", String(on));
      });
      bodyEl.innerHTML = "";

      const answers = new Array(questions.length).fill(null);
      let submitted = false;

      let statusText = null;
      let timerText = null;
      if (mode === "mock") {
        const bar = document.createElement("div");
        bar.className = "mock-status-bar";
        statusText = document.createElement("span");
        statusText.textContent = "Answered: 0 / " + questions.length;
        timerText = document.createElement("span");
        elapsedSeconds = 0;
        timerText.textContent = "Time: 00:00";
        bar.appendChild(statusText);
        bar.appendChild(timerText);
        bodyEl.appendChild(bar);
        timerHandle = setInterval(() => {
          elapsedSeconds += 1;
          timerText.textContent = "Time: " + formatTime(elapsedSeconds);
        }, 1000);
      }

      const list = document.createElement("div");
      list.className = "checkpoint-q-list";
      const cardRefs = [];

      questions.forEach((q, qIdx) => {
        const card = document.createElement("div");
        card.className = "checkpoint-q-card";

        const num = document.createElement("div");
        num.className = "checkpoint-q-num";
        num.textContent = "Question " + (qIdx + 1) + " of " + questions.length;
        card.appendChild(num);

        if (q.scenario) {
          const scen = document.createElement("p");
          scen.className = "checkpoint-scenario";
          scen.textContent = q.scenario;
          card.appendChild(scen);
        }

        const qText = document.createElement("p");
        qText.className = "quiz-question";
        qText.textContent = q.question;
        card.appendChild(qText);

        const optsWrap = document.createElement("div");
        optsWrap.className = "quiz-options";
        const feedback = document.createElement("div");
        feedback.className = "quiz-feedback";

        const optButtons = [];
        const letters = ["A", "B", "C", "D", "E", "F"];
        (q.options || []).forEach((optText, oIdx) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "quiz-option";
          const letter = document.createElement("span");
          letter.className = "opt-letter";
          letter.textContent = letters[oIdx] || String(oIdx + 1);
          const span = document.createElement("span");
          span.textContent = optText;
          btn.appendChild(letter);
          btn.appendChild(span);

          btn.addEventListener("click", () => {
            if (mode === "practice") {
              const isRight = oIdx === q.correctAnswerIndex;
              optButtons.forEach((b, i) => {
                b.disabled = true;
                if (i === q.correctAnswerIndex) b.classList.add("is-correct");
                else if (i === oIdx && !isRight) b.classList.add("is-wrong");
              });
              appendExplanation(feedback, q, isRight);
            } else {
              if (submitted) return;
              answers[qIdx] = oIdx;
              optButtons.forEach((b, i) => b.classList.toggle("is-selected", i === oIdx));
              const doneCount = answers.filter((v) => v !== null).length;
              if (statusText) statusText.textContent = "Answered: " + doneCount + " / " + questions.length;
            }
          });

          optButtons.push(btn);
          optsWrap.appendChild(btn);
        });

        card.appendChild(optsWrap);
        card.appendChild(feedback);
        list.appendChild(card);
        cardRefs.push({ q, optButtons, feedback });
      });

      bodyEl.appendChild(list);

      if (mode === "mock") {
        const actions = document.createElement("div");
        actions.className = "mock-actions";

        const submitBtn = document.createElement("button");
        submitBtn.type = "button";
        submitBtn.className = "btn btn-primary";
        submitBtn.textContent = "Submit Mock Exam";

        const retakeBtn = document.createElement("button");
        retakeBtn.type = "button";
        retakeBtn.className = "btn";
        retakeBtn.textContent = "Retake Mock Exam";
        retakeBtn.hidden = true;

        const resultBox = document.createElement("div");
        resultBox.className = "mock-result";
        resultBox.hidden = true;

        submitBtn.addEventListener("click", () => {
          const unanswered = answers.filter((v) => v === null).length;
          if (unanswered > 0) {
            resultBox.hidden = false;
            resultBox.innerHTML =
              "<h3>Finish all questions first</h3><p>You still have " +
              unanswered +
              " unanswered question" +
              (unanswered === 1 ? "" : "s") +
              ".</p>";
            return;
          }
          submitted = true;
          stopTimer();
          let score = 0;
          cardRefs.forEach(({ q, optButtons, feedback }, idx) => {
            const chosen = answers[idx];
            const isRight = chosen === q.correctAnswerIndex;
            if (isRight) score += 1;
            optButtons.forEach((b, i) => {
              b.disabled = true;
              b.classList.remove("is-selected");
              if (i === q.correctAnswerIndex) b.classList.add("is-correct");
              else if (i === chosen && !isRight) b.classList.add("is-wrong");
            });
            appendExplanation(feedback, q, isRight);
          });

          const pct = Math.round((score / questions.length) * 100);
          resultBox.hidden = false;
          resultBox.innerHTML =
            "<h3>Score: " +
            score +
            " / " +
            questions.length +
            " (" +
            pct +
            "%)</h3><p>Completed in " +
            formatTime(elapsedSeconds) +
            ". Review each explanation above, especially any missed questions.</p>";

          submitBtn.hidden = true;
          retakeBtn.hidden = false;

          if (chapterId) {
            const prog = loadProgress();
            const prevBest = (prog[chapterId] && prog[chapterId].bestScore) || 0;
            prog[chapterId] = {
              completed: true,
              bestScore: Math.max(prevBest, pct),
              lastScore: pct,
              updatedAt: new Date().toISOString()
            };
            saveProgress(prog);
            syncCompleteButton();
          }
        });

        retakeBtn.addEventListener("click", () => renderMode("mock"));
        actions.appendChild(submitBtn);
        actions.appendChild(retakeBtn);
        bodyEl.appendChild(actions);
        bodyEl.appendChild(resultBox);
      }
    }

    modeBtns.forEach((btn) => {
      btn.addEventListener("click", () => renderMode(btn.dataset.mode));
    });
    renderMode("practice");
  }

  /* 8. Mark Chapter Complete & Dashboard Progress Sync */
  function syncCompleteButton() {
    const btn = document.getElementById("mark-complete-btn");
    if (!btn || !chapterId) return;
    const prog = loadProgress();
    const done = Boolean(prog[chapterId] && prog[chapterId].completed);
    btn.classList.toggle("is-active", done);
    btn.textContent = done ? "Completed" : "Mark Chapter Complete";
  }

  function initCompletionAndDashboard() {
    const btn = document.getElementById("mark-complete-btn");
    if (btn && chapterId) {
      syncCompleteButton();
      btn.addEventListener("click", () => {
        const prog = loadProgress();
        const cur = prog[chapterId] || {};
        prog[chapterId] = { ...cur, completed: !cur.completed, updatedAt: new Date().toISOString() };
        saveProgress(prog);
        syncCompleteButton();
      });
    }

    const cards = document.querySelectorAll(".chapter-card[data-chapter-id]");
    if (!cards.length) return;
    const prog = loadProgress();
    let builtCount = 0;
    let doneCount = 0;

    cards.forEach((card) => {
      const id = card.dataset.chapterId;
      const isBuilt = card.dataset.status === "built";
      if (isBuilt) builtCount += 1;
      const entry = prog[id];
      const badgeHost = card.querySelector(".chapter-progress-slot");
      if (entry && entry.completed) {
        doneCount += 1;
        if (badgeHost) {
          const scorePart = typeof entry.bestScore === "number" ? " (" + entry.bestScore + "%)" : "";
          badgeHost.innerHTML = '<span class="tag tag-done">Done' + scorePart + "</span>";
        }
      }
    });

    const pct = builtCount > 0 ? Math.round((doneCount / builtCount) * 100) : 0;
    const fill = document.getElementById("course-progress-fill");
    const label = document.getElementById("course-progress-label");
    if (fill) fill.style.width = pct + "%";
    if (label) label.textContent = doneCount + " of " + builtCount + " built chapters completed (" + pct + "%)";
  }

  /* 9. Sidebar Active Section Highlight */
  function initTocHighlight() {
    const links = Array.from(document.querySelectorAll(".toc-list a[href^='#']"));
    if (!links.length || !("IntersectionObserver" in window)) return;
    const map = new Map();
    links.forEach((a) => {
      const target = document.querySelector(a.getAttribute("href"));
      if (target) map.set(target, a);
    });
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            links.forEach((l) => l.classList.remove("is-current"));
            const link = map.get(entry.target);
            if (link) link.classList.add("is-current");
          }
        });
      },
      { rootMargin: "-15% 0px -70% 0px" }
    );
    map.forEach((_, target) => observer.observe(target));
  }

  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initQuickReview();
    initFigureTabs();
    initLivePreviews();
    initPinComparators();
    initTopicChecks();
    initCheckpoint();
    initCompletionAndDashboard();
    initTocHighlight();
  });
})();
