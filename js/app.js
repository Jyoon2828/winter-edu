(function () {
  "use strict";

  var DATA = window.EDU_DATA;
  if (!DATA || !DATA.days) {
    document.getElementById("main").innerHTML =
      '<p class="empty">교육 자료(js/data.js)를 불러오지 못했어요.</p>';
    return;
  }

  /* ---------- 아이콘 ---------- */
  var ICONS = {
    manners:
      '<svg viewBox="0 0 48 48"><path d="M24 40s-14-8.4-14-18a8 8 0 0 1 14-5.3A8 8 0 0 1 38 22c0 9.6-14 18-14 18z" fill="#c9b8f2" stroke="#7d63c9" stroke-width="2.4" stroke-linejoin="round"/><path d="M17 23c2 1.6 4 2.4 7 2.4s5-.8 7-2.4" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><circle cx="18.5" cy="19" r="1.8" fill="#fff"/><circle cx="29.5" cy="19" r="1.8" fill="#fff"/></svg>',
    winter:
      '<svg viewBox="0 0 48 48"><path d="M13 20a11 11 0 0 1 22 0v6H13z" fill="#ffb3bb"/><rect x="11" y="24" width="26" height="6" rx="3" fill="#fff" stroke="#e7889a" stroke-width="2"/><circle cx="24" cy="9" r="4" fill="#fff" stroke="#e7889a" stroke-width="2"/><path d="M15 32h18l-2 8H17z" fill="#8cc8ef"/><path d="M24 31v10M19 36h10" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></svg>',
    traffic:
      '<svg viewBox="0 0 48 48"><rect x="15" y="5" width="18" height="34" rx="7" fill="#6e86b0"/><circle cx="24" cy="13" r="4.2" fill="#ff8d8d"/><circle cx="24" cy="22" r="4.2" fill="#ffd36b"/><circle cx="24" cy="31" r="4.2" fill="#7fd6b8"/><rect x="22" y="39" width="4" height="5" fill="#6e86b0"/></svg>',
    shield:
      '<svg viewBox="0 0 48 48"><path d="M24 5l15 6v10c0 10-6.5 17.5-15 21-8.5-3.5-15-11-15-21V11z" fill="#ffc2cf" stroke="#d9667f" stroke-width="2.4" stroke-linejoin="round"/><path d="M24 31s-7-4.2-7-9a3.8 3.8 0 0 1 7-2 3.8 3.8 0 0 1 7 2c0 4.8-7 9-7 9z" fill="#fff"/></svg>',
    plan:
      '<svg viewBox="0 0 48 48"><rect x="8" y="10" width="32" height="30" rx="6" fill="#fff" stroke="#d6a245" stroke-width="2.4"/><path d="M8 18h32" stroke="#d6a245" stroke-width="2.4"/><path d="M16 6v8M32 6v8" stroke="#d6a245" stroke-width="2.6" stroke-linecap="round"/><path d="M24 35v-8" stroke="#5fbea2" stroke-width="2.6" stroke-linecap="round"/><path d="M24 28c0-4 3-6 7-6 0 4-3 6-7 6zM24 30c0-3-2.4-5-6-5 0 3 2.4 5 6 5z" fill="#7cc9b3"/></svg>',
    all:
      '<svg viewBox="0 0 48 48"><rect x="7" y="9" width="15" height="13" rx="4" fill="#9fc6ec"/><rect x="26" y="9" width="15" height="13" rx="4" fill="#c9b8f2"/><rect x="7" y="26" width="15" height="13" rx="4" fill="#9fdcc9"/><rect x="26" y="26" width="15" height="13" rx="4" fill="#ffc2cf"/><path d="M13 13.5v4l3.4-2z M32 13.5v4l3.4-2z M13 30.5v4l3.4-2z M32 30.5v4l3.4-2z" fill="#fff"/></svg>'
  };
  ICONS.quiz = '<svg viewBox="0 0 48 48"><path d="M10 9h28a5 5 0 0 1 5 5v15a5 5 0 0 1-5 5H22l-8 7v-7h-4a5 5 0 0 1-5-5V14a5 5 0 0 1 5-5z" fill="#ffd36b" stroke="#d69a3d" stroke-width="2.4" stroke-linejoin="round"/><path d="M20 18.5a4 4 0 1 1 5.6 3.7c-1.2.5-1.6 1.2-1.6 2.3v.6" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle cx="24" cy="29" r="1.9" fill="#fff"/></svg>';
  var CHECK = '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var PLAY = '<svg viewBox="0 0 24 24"><path d="M7 4.5v15l13-7.5z"/></svg>';
  var YT = '<svg viewBox="0 0 24 24"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  var GRADE_LABEL = { low: "저학년", mid: "중학년", high: "고학년", midhigh: "중·고학년", all: "전 학년", none: "대상 미지정" };
  var FILTERS = [
    { key: "all", label: "전체" },
    { key: "low", label: "저학년(1~2학년)" },
    { key: "mid", label: "중학년(3~4학년)" },
    { key: "high", label: "고학년(5~6학년)" }
  ];

  /* ---------- 저장소 (localStorage, 실패 시 메모리) ---------- */
  var KEY = DATA.meta.storageKey || "winter-edu";
  var memory = null;
  function load() {
    try {
      var raw = window.localStorage.getItem(KEY);
      var obj = raw ? JSON.parse(raw) : null;
      if (obj && typeof obj === "object") return { days: obj.days || {}, videos: obj.videos || {} };
    } catch (e) { /* 무시 */ }
    return memory || { days: {}, videos: {} };
  }
  function save() {
    memory = progress;
    try { window.localStorage.setItem(KEY, JSON.stringify(progress)); } catch (e) { /* 무시 */ }
  }
  var progress = load();

  /* ---------- 상태 ---------- */
  var state = { view: pickInitialDay(), grade: "all", expanded: false, board: false };

  function pickInitialDay() {
    var d = new Date();
    var today = d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
    for (var i = 0; i < DATA.days.length; i++) if (DATA.days[i].date === today) return DATA.days[i].id;
    return DATA.days[0].id;
  }
  function pad(n) { return (n < 10 ? "0" : "") + n; }

  /* ---------- 유틸 ---------- */
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function validId(id) { return /^[A-Za-z0-9_-]{11}$/.test(id); }
  function ytUrl(id) { return "https://www.youtube.com/watch?v=" + encodeURIComponent(id); }
  function vKey(dayId, gi, vi, id) { return dayId + ":" + gi + ":" + vi + ":" + id; }
  function dayById(id) { for (var i = 0; i < DATA.days.length; i++) if (DATA.days[i].id === id) return DATA.days[i]; return null; }
  function gradeMatch(g) {
    if (state.grade === "all" || g === state.grade || g === "all" || g === "none" || !g) return true;
    return g === "midhigh" && (state.grade === "mid" || state.grade === "high");
  }

  /* ---------- 상단 진행률 ---------- */
  function renderProgress() {
    var total = DATA.days.length, done = 0;
    DATA.days.forEach(function (d) { if (progress.days[d.id]) done++; });
    document.getElementById("progressText").textContent = done + " / " + total + "일";
    document.getElementById("progressBar").style.width = (total ? (done / total) * 100 : 0) + "%";
  }

  /* ---------- 날짜 메뉴 ---------- */
  function renderNav() {
    var html = DATA.days.map(function (d) {
      var sel = state.view === d.id;
      return '<button type="button" role="tab" class="day-tab' + (progress.days[d.id] ? " is-done" : "") +
        '" data-tone="' + esc(d.id) + '" data-view="' + esc(d.id) + '" aria-selected="' + sel + '">' +
        '<span class="ico">' + (ICONS[d.icon] || ICONS.all) + "</span>" +
        '<span class="txt"><span class="date">' + esc(d.label) + "<small>(" + esc(d.weekday) + ")</small></span>" +
        '<span class="topic">' + esc(d.short) + "</span></span>" +
        '<span class="done-mark" aria-label="교육 완료">' + CHECK + "</span></button>";
    }).join("");
    html += '<button type="button" role="tab" class="day-tab all-tab" data-tone="all" data-view="all" aria-selected="' +
      (state.view === "all") + '"><span class="ico">' + ICONS.all + '</span><span class="txt"><span class="date">전체 영상</span>' +
      '<span class="topic">5일 영상 모아 보기</span></span></button>';
    if (DATA.quiz && DATA.quiz.url) {
      html += '<button type="button" role="tab" class="day-tab quiz-tab" data-tone="quiz" data-view="quiz" aria-selected="' +
        (state.view === "quiz") + '"><span class="ico">' + ICONS.quiz + '</span><span class="txt"><span class="date">확인퀴즈</span>' +
        '<span class="topic">배운 내용 확인</span></span></button>';
    }
    var nav = document.getElementById("dayNav");
    nav.innerHTML = html;
  }

  /* ---------- 영상 카드 ---------- */
  function cardHtml(day, gi, vi, v) {
    var key = vKey(day.id, gi, vi, v.id);
    var watched = !!progress.videos[key];
    var ok = validId(v.id);
    var url = ok ? ytUrl(v.id) : "#";
    var grade = GRADE_LABEL[v.grade] ? v.grade : "none";
    var linkAttr = ok ? ' href="' + url + '" target="_blank" rel="noopener noreferrer"' : ' aria-disabled="true"';
    var title = esc(v.title);

    var badges = '<span class="badge g-' + grade + '">' + GRADE_LABEL[grade] + "</span>";
    if (v.note) badges += '<span class="badge note">' + esc(v.note) + "</span>";

    var media = ok
      ? '<img alt="" loading="lazy" decoding="async" data-id="' + esc(v.id) + '" src="https://i.ytimg.com/vi/' + esc(v.id) + '/maxresdefault.jpg">'
      : "";
    var fallback = '<div class="thumb-fallback"' + (ok ? " hidden" : "") + '><span class="ico">' + (ICONS[day.icon] || ICONS.all) +
      "</span><p>" + title + "</p><small>섬네일을 불러올 수 없어요</small></div>";

    return '<article class="vcard' + (watched ? " is-watched" : "") + '" data-tone="' + esc(day.id) + '">' +
      '<a class="thumb' + (ok ? "" : " is-fallback") + '"' + linkAttr + ' aria-label="' + title + ' 유튜브에서 보기">' + media + fallback +
      '<span class="play" aria-hidden="true">' + PLAY + '</span><span class="badges">' + badges + "</span>" +
      '<span class="watched-flag">시청 완료</span></a>' +
      '<div class="vbody"><h3 class="vtitle"><a' + linkAttr + ">" + title + "</a></h3>" +
      (v.desc ? '<p class="vdesc">' + esc(v.desc) + "</p>" : "") +
      '<div class="vactions"><a class="vbtn vbtn-yt"' + linkAttr + ">" + YT + "유튜브에서 보기</a>" +
      '<button type="button" class="vbtn vbtn-check' + (watched ? " is-on" : "") + '" data-vkey="' + esc(key) + '" aria-pressed="' + watched + '">' +
      CHECK + (watched ? "시청 완료" : "시청 체크") + "</button></div></div></article>";
  }

  function groupsHtml(day, numbered) {
    var out = "", shownGroups = 0;
    day.groups.forEach(function (g, gi) {
      var cards = "", n = 0;
      g.videos.forEach(function (v, vi) { if (gradeMatch(v.grade)) { cards += cardHtml(day, gi, vi, v); n++; } });
      if (!cards) return;
      shownGroups++;
      var head = g.name
        ? '<h3 class="group-title" data-tone="' + esc(day.id) + '">' + (numbered ? '<span class="num">' + (gi + 1) + "</span>" : "") + esc(g.name) + "</h3>"
        : "";
      out += '<section class="group" data-n="' + n + '">' + head + '<div class="grid">' + cards + "</div></section>";
    });
    return { html: out ? '<div class="grid-wrap"><div class="groups">' + out + "</div></div>" : "", count: shownGroups };
  }

  function filtersHtml() {
    return '<div class="filters" role="group" aria-label="대상 학년">' + FILTERS.map(function (f) {
      return '<button type="button" class="filter-btn" data-grade="' + f.key + '" aria-pressed="' + (state.grade === f.key) + '">' + f.label + "</button>";
    }).join("") + "</div>";
  }

  function countVideos(day) {
    var n = 0;
    day.groups.forEach(function (g) { g.videos.forEach(function (v) { if (gradeMatch(v.grade)) n++; }); });
    return n;
  }

  /* ---------- 날짜별 화면 ---------- */
  function renderDay(day) {
    var limit = DATA.meta.summaryCount || 4;
    var pts = state.expanded ? day.points : day.points.slice(0, limit);
    var hasMore = day.points.length > limit;
    var done = !!progress.days[day.id];
    var multi = day.groups.length > 1;
    var g = groupsHtml(day, multi);
    var n = countVideos(day);

    var hot = (day.hotlines || []).map(function (k) {
      var h = DATA.hotlines && DATA.hotlines[k];
      return h ? "<span><b>" + esc(h.num) + "</b>" + esc(h.label) + "</span>" : "";
    }).join("");

    return '<div class="layout" data-tone="' + esc(day.id) + '">' +
      '<aside class="side">' +
        '<section class="panel topic-card"><div class="topic-head"><span class="ico">' + (ICONS[day.icon] || "") + "</span><div>" +
          '<div class="topic-date">' + esc(day.label) + " " + esc(day.weekday) + "요일</div>" +
          '<h2 class="topic-title">' + esc(day.title) + "</h2></div></div>" +
          '<button type="button" class="complete-btn' + (done ? " is-done" : "") + '" id="completeBtn" aria-pressed="' + done + '">' +
          CHECK + (done ? "이 날 생활교육 완료!" : "생활교육 완료 체크") + "</button></section>" +
        '<section class="panel points-panel"><h3 class="sec-title"><span class="dot"></span>핵심 지도 내용</h3>' +
          '<ul class="points">' + pts.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul>" +
          (hasMore ? '<button type="button" class="more-btn" id="moreBtn" aria-expanded="' + state.expanded + '">' +
            (state.expanded ? "간단히 보기 ▲" : "자세히 보기 (" + (day.points.length - limit) + "개 더) ▼") + "</button>" : "") +
        "</section>" +
        '<section class="panel q-panel"><h3 class="sec-title"><span class="dot"></span>이야기 나누기</h3>' +
          '<ol class="questions">' + day.questions.map(function (q) { return "<li>" + esc(q) + "</li>"; }).join("") + "</ol></section>" +
        (hot ? '<section class="panel hotline-panel"><h3 class="sec-title"><span class="dot"></span>도움이 필요할 때</h3><div class="hotline">' + hot + "</div></section>" : "") +
      "</aside>" +
      '<section class="videos"><div class="video-toolbar"><h2>교육 영상<small>' + n + "개</small></h2>" + filtersHtml() + "</div>" +
        (g.count ? g.html : '<p class="empty">선택한 학년에 해당하는 영상이 없어요. 다른 학년을 선택해 보세요.</p>') +
      "</section></div>";
  }

  /* ---------- 전체 영상 화면 ---------- */
  function renderAll() {
    var total = 0, body = "";
    DATA.days.forEach(function (day) {
      var g = groupsHtml(day, day.groups.length > 1);
      total += countVideos(day);
      if (!g.count) return;
      body += '<section class="day-block" data-tone="' + esc(day.id) + '"><h2 class="day-block-title">' + esc(day.label) +
        " (" + esc(day.weekday) + ") <small>" + esc(day.title) + "</small></h2>" + g.html + "</section>";
    });
    return '<section class="videos"><div class="video-toolbar"><h2>전체 영상<small>' + total + "개</small></h2>" + filtersHtml() + "</div>" +
      (body || '<p class="empty">선택한 학년에 해당하는 영상이 없어요.</p>') + "</section>";
  }

  /* ---------- QR 코드 (js/qrcode.js, 인터넷 연결 없이 생성) ---------- */
  function qrSvg(text) {
    try {
      if (typeof window.qrcode !== "function") return "";
      var qr = window.qrcode(0, "M");
      qr.addData(text);
      qr.make();
      var n = qr.getModuleCount(), q = 4, size = n + q * 2, d = "";
      for (var r = 0; r < n; r++) for (var c = 0; c < n; c++)
        if (qr.isDark(r, c)) d += "M" + (c + q) + " " + (r + q) + "h1v1h-1z";
      return '<svg viewBox="0 0 ' + size + " " + size + '" shape-rendering="crispEdges" role="img" aria-label="학생 입장용 퀴즈 QR 코드">' +
        '<rect width="' + size + '" height="' + size + '" fill="#fff"/><path d="' + d + '" fill="#1f2a44"/></svg>';
    } catch (e) { return ""; }
  }

  /* ---------- 확인퀴즈 화면 ---------- */
  function renderQuiz() {
    var q = DATA.quiz || {};
    var ok = /^https:\/\//.test(q.url || "");
    var link = ok ? ' href="' + esc(q.url) + '" target="_blank" rel="noopener noreferrer"' : "";
    var stu = q.studentUrl || q.url || "";
    var qr = /^https:\/\//.test(stu) ? qrSvg(stu) : "";
    var qrBlock = qr ? '<figure class="quiz-qr"><button type="button" class="qr-box" id="qrOpen" aria-label="QR 코드 크게 보기">' + qr +
      '<span class="qr-zoom" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M15 15l5 5M10.5 8v5M8 10.5h5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></span></button>' +
      "<figcaption><b>학생 입장용 QR</b>태블릿·휴대폰 카메라로 찍으면<br>퀴즈 화면이 열려요 · 누르면 크게 보여요</figcaption></figure>" : "";
    var topics = DATA.days.map(function (d) {
      return '<li data-tone="' + esc(d.id) + '"><span class="ico">' + (ICONS[d.icon] || "") + "</span><span><b>" +
        esc(d.label) + "</b>" + esc(d.short) + "</span></li>";
    }).join("");
    return '<section class="quiz-view" data-tone="quiz"><div class="quiz-card">' +
      '<div class="quiz-art">' + ICONS.quiz + "</div>" +
      '<div class="quiz-text"><p class="quiz-kicker">' + esc(q.service || "퀴즈") + "</p>" +
      "<h2>" + esc(q.title || "확인퀴즈") + "</h2><p>" + esc(q.desc || "") + "</p>" +
      (ok ? '<a class="quiz-go"' + link + ">" + YT.replace("<svg", '<svg aria-hidden="true"') + "퀴즈 시작하기</a>" +
        '<p class="quiz-url">' + esc(q.url) + "</p>" : '<p class="empty">퀴즈 주소가 없어요.</p>') +
      "</div>" + qrBlock + "</div>" +
      '<div class="quiz-scope"><h3 class="sec-title">퀴즈 범위</h3><ul>' + topics + "</ul></div></section>";
  }

  /* ---------- 섬네일: maxres → hq → 대체 카드 ---------- */
  function wireThumbs(root) {
    var imgs = root.querySelectorAll(".thumb img[data-id]");
    Array.prototype.forEach.call(imgs, function (img) {
      var id = img.getAttribute("data-id");
      function showFallback() {
        img.style.display = "none";
        var fb = img.parentNode.querySelector(".thumb-fallback");
        if (fb) fb.hidden = false;
        img.parentNode.classList.add("is-fallback");
      }
      function toHq() {
        if (img.getAttribute("data-step") === "hq") return showFallback();
        img.setAttribute("data-step", "hq");
        img.src = "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg";
      }
      function check() {
        // 유튜브는 없는 섬네일 대신 120×90 회색 이미지를 돌려줌
        if (img.naturalWidth && img.naturalWidth <= 120) toHq();
      }
      img.addEventListener("load", check);
      img.addEventListener("error", toHq);
      if (img.complete) { if (img.naturalWidth === 0) toHq(); else check(); }
    });
  }

  /* ---------- 분류 배치: 영상 수만큼 칸을 차지해 작은 분류끼리 옆에 놓이게 ---------- */
  function layoutGroups() {
    var outers = document.querySelectorAll(".groups");
    Array.prototype.forEach.call(outers, function (o) {
      var cols = getComputedStyle(o).gridTemplateColumns.split(" ").filter(Boolean).length || 1;
      Array.prototype.forEach.call(o.children, function (g) {
        var n = parseInt(g.getAttribute("data-n"), 10) || 1;
        g.style.setProperty("--span", Math.min(n, cols));
      });
    });
  }
  var layoutTimer = null;
  function scheduleLayout() { clearTimeout(layoutTimer); layoutTimer = setTimeout(layoutGroups, 60); }
  window.addEventListener("resize", scheduleLayout);
  if (window.ResizeObserver) { try { new ResizeObserver(scheduleLayout).observe(document.getElementById("main")); } catch (e) {} }

  /* ---------- 전체 렌더 ---------- */
  function render() {
    renderNav();
    renderProgress();
    var main = document.getElementById("main");
    var day = dayById(state.view);
    main.innerHTML = day ? renderDay(day) : (state.view === "quiz" ? renderQuiz() : renderAll());
    layoutGroups();
    wireThumbs(main);
  }

  function rerenderKeepScroll() {
    var y = window.pageYOffset;
    render();
    window.scrollTo(0, y);
  }

  /* ---------- 이벤트 ---------- */
  document.getElementById("dayNav").addEventListener("click", function (e) {
    var b = e.target.closest("[data-view]");
    if (!b) return;
    state.view = b.getAttribute("data-view");
    state.expanded = false;
    render();
    b = document.querySelector('.day-tab[data-view="' + state.view + '"]');
    if (b && b.scrollIntoView) { try { b.scrollIntoView({ block: "nearest", inline: "nearest" }); } catch (err) {} }
    var nav = document.getElementById("dayNav");
    var navTop = nav.getBoundingClientRect().top + window.pageYOffset;
    if (window.pageYOffset > navTop) window.scrollTo(0, navTop);
  });

  document.getElementById("main").addEventListener("click", function (e) {
    var t = e.target.closest("button");
    if (!t) {
      var dead = e.target.closest('a[aria-disabled="true"]');
      if (dead) e.preventDefault();
      return;
    }
    if (t.id === "moreBtn") { state.expanded = !state.expanded; return rerenderKeepScroll(); }
    if (t.id === "completeBtn") {
      if (progress.days[state.view]) delete progress.days[state.view]; else progress.days[state.view] = true;
      save(); return rerenderKeepScroll();
    }
    if (t.hasAttribute("data-grade")) { state.grade = t.getAttribute("data-grade"); return rerenderKeepScroll(); }
    if (t.hasAttribute("data-vkey")) {
      var k = t.getAttribute("data-vkey");
      if (progress.videos[k]) delete progress.videos[k]; else progress.videos[k] = true;
      save();
      var on = !!progress.videos[k];
      t.classList.toggle("is-on", on);
      t.setAttribute("aria-pressed", on);
      t.innerHTML = CHECK + (on ? "시청 완료" : "시청 체크");
      var card = t.closest(".vcard");
      if (card) card.classList.toggle("is-watched", on);
    }
  });

  /* QR 확대 팝업 */
  var qrModal = document.getElementById("qrModal");
  function openQr() {
    var q = DATA.quiz || {};
    var stu = q.studentUrl || q.url || "";
    document.getElementById("qrBig").innerHTML = qrSvg(stu);
    document.getElementById("qrBigUrl").textContent = stu;
    qrModal.hidden = false;
    document.getElementById("qrClose").focus();
  }
  function closeQr() {
    qrModal.hidden = true;
    var b = document.getElementById("qrOpen");
    if (b) b.focus();
  }
  document.getElementById("main").addEventListener("click", function (e) {
    if (e.target.closest("#qrOpen")) openQr();
  });
  document.getElementById("qrClose").addEventListener("click", closeQr);
  qrModal.addEventListener("click", function (e) { if (e.target === qrModal) closeQr(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !qrModal.hidden) closeQr(); });

  /* 초기화 확인 창 (confirm 대신 화면 안 대화상자) */
  var modal = document.getElementById("resetModal");
  function closeModal() { modal.hidden = true; document.getElementById("resetBtn").focus(); }
  document.getElementById("resetBtn").addEventListener("click", function () {
    modal.hidden = false;
    document.getElementById("resetCancel").focus();
  });
  document.getElementById("resetCancel").addEventListener("click", closeModal);
  modal.addEventListener("click", function (e) { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !modal.hidden) closeModal(); });
  document.getElementById("resetOk").addEventListener("click", function () {
    progress = { days: {}, videos: {} };
    memory = null;
    try { window.localStorage.removeItem(KEY); } catch (e) {}
    modal.hidden = true;
    rerenderKeepScroll();
  });

  /* ---------- 전자칠판 모드 ---------- */
  function fsElement() { return document.fullscreenElement || document.webkitFullscreenElement || null; }
  function setBoard(on) {
    state.board = on;
    document.body.classList.toggle("board", on);
    layoutGroups();
    if (on && state.view === "all") { state.view = DATA.days[0].id; render(); }
  }
  document.getElementById("boardBtn").addEventListener("click", function () {
    setBoard(true);
    var el = document.documentElement;
    try {
      var p = el.requestFullscreen ? el.requestFullscreen() : (el.webkitRequestFullscreen ? el.webkitRequestFullscreen() : null);
      if (p && p.catch) p.catch(function () {});
    } catch (e) {}
  });
  document.getElementById("boardExit").addEventListener("click", function () {
    setBoard(false);
    try {
      if (fsElement()) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
    } catch (e) {}
  });
  function onFsChange() { if (!fsElement() && state.board) setBoard(false); }
  document.addEventListener("fullscreenchange", onFsChange);
  document.addEventListener("webkitfullscreenchange", onFsChange);

  /* ---------- 제목 ---------- */
  if (DATA.meta) {
    document.getElementById("mainTitle").textContent = DATA.meta.title;
    document.getElementById("subtitle").textContent = DATA.meta.subtitle;
    document.getElementById("guideText").textContent = DATA.meta.guide;
    document.title = DATA.meta.title + " | " + DATA.meta.subtitle;
  }

  render();
})();
