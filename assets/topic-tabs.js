/* Topic Curriculum Sequence Tabs — Separates each Topic & Checkpoint into clean tabs */
(function () {
  function initTopicTabs() {
    const main = document.querySelector(".chapter-main");
    if (!main) return;

    const topics = Array.from(main.querySelectorAll("section.topic-section[id]"));
    const checkpoint = main.querySelector("section.checkpoint");
    if (!topics.length) return;

    if (checkpoint && !checkpoint.id) {
      checkpoint.id = "checkpoint";
    }

    const panels = checkpoint ? [...topics, checkpoint] : [...topics];
    const courseSlug = document.body.dataset.courseSlug || "course";
    const chapterId = document.body.dataset.chapterId || location.pathname;
    const VISIT_KEY = "course_site_topic_visits::" + courseSlug + "::" + chapterId;

    function loadVisited() {
      try {
        const arr = JSON.parse(localStorage.getItem(VISIT_KEY) || "[]");
        return new Set(Array.isArray(arr) ? arr : []);
      } catch {
        return new Set();
      }
    }

    function saveVisited(set) {
      try {
        localStorage.setItem(VISIT_KEY, JSON.stringify(Array.from(set)));
      } catch {
        /* ignore quota errors */
      }
    }

    const visited = loadVisited();

    function extractTitle(panel, idx) {
      if (panel === checkpoint) return "Checkpoint";
      const h2 = panel.querySelector(".topic-head h2, h2");
      const raw = h2 ? h2.textContent.trim() : "Topic " + (idx + 1);
      return raw.replace(/^\d+\.\s*/, "");
    }

    // Build top Topic Curriculum Sequence bar
    const seqBar = document.createElement("nav");
    seqBar.className = "topic-seq-bar";
    seqBar.setAttribute("aria-label", "Topic curriculum sequence");

    const head = document.createElement("div");
    head.className = "topic-seq-head";

    const label = document.createElement("span");
    label.className = "topic-seq-label";
    label.textContent = "TOPIC CURRICULUM SEQUENCE:";

    const allToggle = document.createElement("button");
    allToggle.type = "button";
    allToggle.className = "topic-seq-toggle";
    allToggle.textContent = "Show All Topics";
    allToggle.setAttribute("aria-pressed", "false");

    head.appendChild(label);
    head.appendChild(allToggle);

    const track = document.createElement("div");
    track.className = "topic-seq-track";
    track.setAttribute("role", "tablist");

    const tabButtons = panels.map((panel, idx) => {
      const isCp = panel === checkpoint;
      const title = extractTitle(panel, idx);

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "topic-seq-card" + (isCp ? " is-checkpoint" : "");
      btn.setAttribute("role", "tab");
      btn.dataset.tabTarget = panel.id;
      btn.title = isCp ? "Chapter Checkpoint (Practice & Mock Exam)" : "Topic " + (idx + 1) + ": " + title;

      const top = document.createElement("div");
      top.className = "topic-seq-top";

      const kicker = document.createElement("span");
      kicker.textContent = isCp ? "Exam" : "Topic " + (idx + 1);

      const badge = document.createElement("span");
      badge.className = "seq-badge";

      top.appendChild(kicker);
      top.appendChild(badge);

      const titleEl = document.createElement("span");
      titleEl.className = "topic-seq-title";
      titleEl.textContent = isCp ? "Checkpoint" : title;

      btn.appendChild(top);
      btn.appendChild(titleEl);
      track.appendChild(btn);

      return { btn, badge, panel, isCp, idx, title };
    });

    seqBar.appendChild(head);
    seqBar.appendChild(track);

    const hero = main.querySelector(".chapter-hero");
    if (hero && hero.nextSibling) {
      main.insertBefore(seqBar, hero.nextSibling);
    } else {
      main.insertBefore(seqBar, panels[0]);
    }

    // Add Previous / Next Topic pager inside each panel
    panels.forEach((panel, idx) => {
      const pager = document.createElement("div");
      pager.className = "topic-tab-pager";

      const prevWrap = document.createElement("div");
      if (idx > 0) {
        const prevBtn = document.createElement("button");
        prevBtn.type = "button";
        prevBtn.className = "btn";
        prevBtn.textContent =
          panels[idx - 1] === checkpoint ? "Previous: Checkpoint" : "Previous: Topic " + idx;
        prevBtn.addEventListener("click", () => activate(panels[idx - 1].id, true));
        prevWrap.appendChild(prevBtn);
      }

      const info = document.createElement("span");
      info.className = "pager-info";
      info.textContent =
        panel === checkpoint
          ? "Chapter Checkpoint"
          : "Topic " + (idx + 1) + " of " + topics.length;

      const nextWrap = document.createElement("div");
      if (idx < panels.length - 1) {
        const nextBtn = document.createElement("button");
        nextBtn.type = "button";
        nextBtn.className = "btn btn-primary";
        const nextIsCp = panels[idx + 1] === checkpoint;
        nextBtn.textContent = nextIsCp ? "Go to Checkpoint" : "Next: Topic " + (idx + 2);
        nextBtn.addEventListener("click", () => {
          visited.add(panel.id);
          saveVisited(visited);
          activate(panels[idx + 1].id, true);
        });
        nextWrap.appendChild(nextBtn);
      }

      pager.appendChild(prevWrap);
      pager.appendChild(info);
      pager.appendChild(nextWrap);
      panel.appendChild(pager);
    });

    let activeId = panels[0].id;
    const tocLinks = Array.from(document.querySelectorAll(".toc-list a[href^='#']"));

    function refreshBadges() {
      tabButtons.forEach(({ btn, badge, panel, isCp }) => {
        const isActive = panel.id === activeId;
        const isDone = visited.has(panel.id);
        btn.classList.toggle("is-active", isActive);
        btn.setAttribute("aria-selected", String(isActive));

        if (isActive) {
          badge.className = "seq-badge seq-badge-active";
          badge.textContent = "\u2022 ACTIVE";
        } else if (isCp) {
          badge.className = "seq-badge seq-badge-test";
          badge.textContent = "TEST";
        } else if (isDone) {
          badge.className = "seq-badge seq-badge-done";
          badge.textContent = "\u2713";
        } else {
          badge.className = "seq-badge";
          badge.textContent = "";
        }
      });
    }

    function activate(targetId, scrollToBar) {
      const targetPanel = panels.find((p) => p.id === targetId);
      if (!targetPanel) return;

      // Mark previous topic as visited when navigating away
      if (activeId && activeId !== targetId && activeId !== "checkpoint") {
        visited.add(activeId);
        saveVisited(visited);
      }

      activeId = targetId;
      document.body.classList.remove("show-all-topics");
      allToggle.classList.remove("is-active");
      allToggle.textContent = "Show All Topics";
      allToggle.setAttribute("aria-pressed", "false");

      panels.forEach((p) => {
        p.classList.toggle("is-tab-active", p.id === targetId);
      });

      tocLinks.forEach((a) => {
        a.classList.toggle("is-current", a.getAttribute("href") === "#" + targetId);
      });

      refreshBadges();

      if (scrollToBar) {
        const y = seqBar.getBoundingClientRect().top + window.scrollY - 72;
        window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
      }
    }

    // Wire tab button clicks
    tabButtons.forEach(({ btn, panel }) => {
      btn.addEventListener("click", () => activate(panel.id, true));
    });

    // Wire sidebar TOC links so clicking any topic/checkpoint opens its tab
    tocLinks.forEach((a) => {
      a.addEventListener("click", (e) => {
        const hash = a.getAttribute("href");
        if (!hash || !hash.startsWith("#")) return;
        const id = hash.slice(1);
        if (panels.some((p) => p.id === id)) {
          e.preventDefault();
          activate(id, true);
          try {
            history.replaceState(null, "", hash);
          } catch {
            /* ignore */
          }
        }
      });
    });

    // Mark topic complete when student answers its Topic Knowledge Check
    topics.forEach((topic) => {
      const check = topic.querySelector(".topic-check");
      if (!check) return;
      check.addEventListener("click", (e) => {
        if (e.target && e.target.closest(".quiz-option")) {
          visited.add(topic.id);
          saveVisited(visited);
          refreshBadges();
        }
      });
    });

    // Show All Topics toggle (optional full-page scan view)
    allToggle.addEventListener("click", () => {
      const showAll = document.body.classList.toggle("show-all-topics");
      allToggle.classList.toggle("is-active", showAll);
      allToggle.textContent = showAll ? "Tabbed View" : "Show All Topics";
      allToggle.setAttribute("aria-pressed", String(showAll));
    });

    document.body.classList.add("has-topic-tabs");

    // Respect initial URL hash if present (e.g. #topic-3 or #checkpoint)
    const initHash = location.hash ? location.hash.slice(1) : "";
    const initialId = panels.some((p) => p.id === initHash) ? initHash : panels[0].id;
    activate(initialId, false);
  }

  function dedentLivePreviewCode() {
    document.querySelectorAll("[data-live-preview] .live-preview-code code").forEach((codeEl) => {
      const raw = codeEl.textContent || "";
      if (!raw.includes("\n")) return;
      const lines = raw.replace(/\r\n/g, "\n").split("\n");
      const indents = lines
        .slice(1)
        .filter((l) => l.trim().length > 0)
        .map((l) => (l.match(/^(\s*)/) || ["", ""])[1].length);
      if (!indents.length) return;
      const minIndent = Math.min(...indents);
      if (minIndent <= 0) return;
      const cleaned = lines
        .map((line, i) => (i === 0 ? line.trimStart() : line.startsWith(" ".repeat(minIndent)) ? line.slice(minIndent) : line))
        .join("\n")
        .trim();
      codeEl.textContent = cleaned;
    });
  }

  function initExamQuestionBadges() {
    const section = document.querySelector(".checkpoint");
    if (!section) return;
    const dataEl = section.querySelector("script.checkpoint-data");
    const bodyEl = section.querySelector(".checkpoint-body");
    if (!dataEl || !bodyEl) return;

    let questions = [];
    try {
      const parsed = JSON.parse(dataEl.textContent);
      questions = Array.isArray(parsed) ? parsed : parsed.questions || [];
    } catch {
      return;
    }
    if (!questions.length) return;

    function decorate() {
      const cards = bodyEl.querySelectorAll(".checkpoint-q-card");
      cards.forEach((card, idx) => {
        const q = questions[idx];
        if (!q || !q.examQuestion) return;
        card.classList.add("is-exam-question");
        const numEl = card.querySelector(".checkpoint-q-num");
        if (numEl && !numEl.querySelector(".exam-q-badge")) {
          const badge = document.createElement("span");
          badge.className = "exam-q-badge";
          badge.textContent = q.examBadge || "Exam Question";
          numEl.appendChild(badge);
        }
      });
    }

    decorate();
    const observer = new MutationObserver(() => decorate());
    observer.observe(bodyEl, { childList: true, subtree: false });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initTopicTabs();
    dedentLivePreviewCode();
    initExamQuestionBadges();
  });
})();
