/* ============================================================================
   CONTINUOUS HORIZONTAL KEYNOTE DECK ENGINE (28 UNIFIED SLIDES)
   - Slide 01 shows Institute + Title + All 5 Team Members together
   - Then all topic slides flow smoothly one after another (no separate solo mode,
     no individual intro slides, no interrupting handoff overlays)
   - Supports Arrow keys, Spacebar, Mouse clicks, Chapter Tabs, Overview Grid,
     Fullscreen (F), and Smart Board touch swipe
   ============================================================================ */

(function () {
  const APP = window.DECK_APP;
  if (!APP) return;

  const CFG = APP.GROUP_CONFIG;
  const TECH_SLIDES = APP.TECHNICAL_SLIDES;
  const PROJ = APP.PROJECT_SLIDES;
  const CHAPTERS = APP.CHAPTERS;

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function getMemberById(id) {
    return CFG.members.find((m) => m.id === id) || CFG.members[0];
  }

  /* ---------- Build Continuous 28-Slide Deck ---------- */
  const deckSlides = [];

  // Slide 01: Cover showing all 5 team members together
  deckSlides.push({
    uid: 'cover',
    kind: 'cover',
    chapterId: 'cover',
    navTitle: 'Cover & 5-Member Team',
    navSub: CFG.programTitle
  });

  // For each of the 5 topics: 1 Hardware Intro + 4 Simple Technical Slides
  CFG.members.forEach((member) => {
    deckSlides.push({
      uid: `m${member.id}-hw`,
      kind: 'topic-hw',
      chapterId: member.chapterId,
      memberId: member.id,
      navTitle: `${member.chapterShort}: Hardware Overview`,
      navSub: member.topic
    });

    TECH_SLIDES.filter((s) => s.memberId === member.id).forEach((ts) => {
      deckSlides.push({
        uid: `tech-${pad2(ts.techNum)}`,
        kind: 'technical',
        chapterId: ts.chapterId,
        memberId: ts.memberId,
        techSlide: ts,
        navTitle: ts.title,
        navSub: `Slide ${pad2(ts.techNum)} · ${member.chapterShort}`
      });
    });
  });

  // Final 2 Slides: Future Project
  deckSlides.push({
    uid: 'project-1',
    kind: 'project-1',
    chapterId: 'ch-6',
    navTitle: 'Future Project: Concept & Parts',
    navSub: 'Hybrid Solar-Grid ATS + PLC & VFD'
  });
  deckSlides.push({
    uid: 'project-2',
    kind: 'project-2',
    chapterId: 'ch-6',
    navTitle: 'Live Process Overview & Q&A',
    navSub: 'Solar → Grid → Generator + Thank You'
  });

  /* ---------- Slide Templates ---------- */
  function renderPresenterStrip(member, slideIdx, rightLabel) {
    return `
      <div class="presenter-strip stagger-1">
        <div class="strip-person">
          <div class="strip-avatar">
            <img src="${escapeHtml(member.photo)}" alt="${escapeHtml(member.name)}" data-fallback-parent="1" />
            <div class="avatar-fallback-badge">${escapeHtml(member.code)}</div>
          </div>
          <span class="strip-name">${escapeHtml(member.name)}</span>
          <span class="strip-roll">Roll: ${escapeHtml(member.roll)}</span>
        </div>
        <div class="strip-right">
          <span class="strip-chapter-label">${escapeHtml(rightLabel)}</span>
          <span class="strip-slide-pill">${pad2(slideIdx + 1)} / ${pad2(deckSlides.length)}</span>
        </div>
      </div>
    `;
  }

  function renderCoverSlide() {
    const memberCards = CFG.members
      .map((m) => {
        const targetIdx = deckSlides.findIndex((s) => s.uid === `m${m.id}-hw`);
        return `
          <button type="button" class="cover-member-card" data-jump-slide="${targetIdx}">
            <div class="member-avatar-circle">
              <img src="${escapeHtml(m.photo)}" alt="${escapeHtml(m.name)}" data-fallback-parent="1" />
              <div class="avatar-fallback-badge">${escapeHtml(m.code)}</div>
            </div>
            <div class="cover-member-meta">
              <div class="cover-member-top">
                <span class="cover-member-name">${escapeHtml(m.name)}</span>
                <span class="cover-member-roll">Roll: ${escapeHtml(m.roll)}</span>
              </div>
              <p class="cover-member-topic">${escapeHtml(m.topic)}</p>
            </div>
            <span class="cover-member-num">0${m.id}</span>
          </button>
        `;
      })
      .join('');

    return `
      <div class="slide-frame">
        <div class="cover-grid">
          <div class="cover-editorial stagger-1">
            <div class="cover-inst-row">
              <div class="cover-crest-box">
                <img src="${escapeHtml(CFG.logoPath)}" alt="Institute Crest" />
              </div>
              <div>
                <h2 class="cover-inst-name">${escapeHtml(CFG.instituteName)}</h2>
                <p class="cover-inst-dept">${escapeHtml(CFG.department)}</p>
              </div>
            </div>

            <div class="cover-headline-block">
              <span class="eyebrow-tag"><span class="dot"></span>${escapeHtml(CFG.sessionBadge)}</span>
              <h1 class="cover-title">
                Electrical &amp; <span class="accent-word">Industrial Automation</span>
              </h1>
              <p class="cover-subtitle">${escapeHtml(CFG.programSubtitle)}</p>

              <div class="cover-stats-row">
                <div class="cover-stat-pill"><strong>05</strong> Team Members</div>
                <div class="cover-stat-pill"><strong>05</strong> Core Topics</div>
                <div class="cover-stat-pill"><strong>22</strong> Animated Diagrams</div>
                <div class="cover-stat-pill"><strong>01</strong> Future Project</div>
              </div>
            </div>

            <div class="cover-cta-row">
              <button type="button" class="btn-primary" data-action="next">
                Start Presentation <span aria-hidden="true">→</span>
              </button>
              <span class="cover-key-hint">Use <kbd>←</kbd> <kbd>→</kbd> or <kbd>Space</kbd> · <kbd>F</kbd> Fullscreen</span>
            </div>
          </div>

          <div class="cover-team-panel stagger-2">
            <div class="cover-team-header">
              <h3 class="cover-team-title">Presenting Group · 5 Members</h3>
              <span class="cover-team-hint">Click any topic to jump, or press Next →</span>
            </div>
            <div class="cover-member-list">
              ${memberCards}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderTopicHardwareSlide(slideObj, slideIdx) {
    const m = getMemberById(slideObj.memberId);
    const stepsHtml = m.hardwareSteps
      .map(
        (step, i) => `
          <li>
            <span class="hw-step-num">0${i + 1}</span>
            <span>${escapeHtml(step)}</span>
          </li>
        `
      )
      .join('');

    const badgesHtml = m.hardwareBadges
      .map((b) => `<span class="mono-chip teal">${escapeHtml(b)}</span>`)
      .join('');

    return `
      <div class="slide-frame">
        ${renderPresenterStrip(m, slideIdx, `TOPIC 0${m.id} · ${m.chapterShort.toUpperCase()}`)}

        <div class="tech-title-block stagger-2">
          <div>
            <h1 class="tech-title">${escapeHtml(m.topic)}</h1>
            <p class="tech-subtitle">Hardware Overview &amp; Simple Working Principle</p>
          </div>
          <span class="mono-chip copper">${escapeHtml(m.hardwareTag)}</span>
        </div>

        <div class="hw-grid">
          <div class="hw-photo-card stagger-3">
            <div class="hw-photo-stage">
              <span class="hw-photo-badge">TOPIC 0${m.id} HARDWARE</span>
              <img src="${escapeHtml(m.hardwarePhoto)}" alt="${escapeHtml(m.hardwareCaption)}" />
            </div>
            <div class="hw-caption-bar">
              <span class="hw-caption-text">${escapeHtml(m.hardwareCaption)}</span>
              <span class="hw-caption-tag">LAB PANEL</span>
            </div>
          </div>

          <div class="hw-info-col stagger-4">
            <div class="hw-block hw-block-what">
              <div class="hw-block-title">01 · What Is It?</div>
              <p class="hw-what-text">${escapeHtml(m.hardwareWhat)}</p>
            </div>

            <div class="hw-block hw-block-how">
              <div class="hw-block-title teal">02 · How It Works</div>
              <ol class="hw-steps-list">${stepsHtml}</ol>
            </div>

            <div class="hw-industry-bar">
              <div class="hw-industry-left">
                <span class="hw-industry-label">03 · Where Used</span>
                <span class="hw-industry-text">${escapeHtml(m.hardwareIndustry)}</span>
              </div>
              <div class="hw-industry-badges">${badgesHtml}</div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderTechnicalSlide(slideObj, slideIdx) {
    const ts = slideObj.techSlide;
    const m = getMemberById(ts.memberId);

    const pointsHtml = ts.points
      .map(
        (pt, idx) => `
          <li class="theory-point">
            <span class="point-marker ${idx === 1 ? 'teal' : ''}">0${idx + 1}</span>
            <div class="point-text">${pt}</div>
          </li>
        `
      )
      .join('');

    const specsHtml = ts.specs
      .map(
        (sp) => `
          <div class="spec-cell">
            <span class="spec-cell-k">${escapeHtml(sp.k)}</span>
            <span class="spec-cell-v ${sp.tone || ''}">${escapeHtml(sp.v)}</span>
          </div>
        `
      )
      .join('');

    return `
      <div class="slide-frame">
        ${renderPresenterStrip(m, slideIdx, `${m.chapterShort.toUpperCase()} · PART ${pad2(ts.techNum)}`)}

        <div class="tech-title-block stagger-2">
          <div>
            <h1 class="tech-title">${escapeHtml(ts.title)}</h1>
            <p class="tech-subtitle">${escapeHtml(ts.subtitle)}</p>
          </div>
        </div>

        <div class="tech-body-grid is-diagram-wide">
          <div class="theory-card stagger-3">
            <div class="theory-card-head">
              <h2 class="theory-card-title">${escapeHtml(ts.cardTitle)}</h2>
              <span class="mono-chip">KEY POINTS</span>
            </div>
            <ul class="theory-points">${pointsHtml}</ul>
            <div class="spec-strip-grid">${specsHtml}</div>
          </div>

          <div class="blueprint-card stagger-4">
            <div class="blueprint-header">
              <span class="blueprint-title">
                <span class="blueprint-live-dot" aria-hidden="true"></span>
                ${escapeHtml(ts.diagramTitle)}
              </span>
              <span class="blueprint-badge">${escapeHtml(ts.diagramBadge)}</span>
            </div>
            <div class="blueprint-canvas">
              ${APP.renderDiagramSvg(ts.diagramId)}
            </div>
          </div>
        </div>

        <div class="example-banner stagger-5">
          <span class="example-pill">Real-World Example</span>
          <p class="example-text">${escapeHtml(ts.example)}</p>
        </div>
      </div>
    `;
  }

  function renderProjectSlide1(slideIdx) {
    const p = PROJ.slide21;
    const pointsHtml = p.conceptPoints
      .map(
        (pt, idx) => `
          <li class="theory-point">
            <span class="point-marker ${idx === 1 ? 'teal' : ''}">0${idx + 1}</span>
            <div class="point-text">${pt}</div>
          </li>
        `
      )
      .join('');

    const bomRows = p.bom
      .map(
        (row) => `
          <tr>
            <td>${escapeHtml(row.item)}</td>
            <td>${escapeHtml(row.spec)}</td>
          </tr>
        `
      )
      .join('');

    return `
      <div class="slide-frame">
        <div class="presenter-strip stagger-1">
          <div class="strip-person">
            <span class="mono-chip copper">FUTURE PROJECT</span>
            <span class="strip-name">5-Member Group Proposal</span>
          </div>
          <div class="strip-right">
            <span class="strip-chapter-label">PROJECT OVERVIEW</span>
            <span class="strip-slide-pill">${pad2(slideIdx + 1)} / ${pad2(deckSlides.length)}</span>
          </div>
        </div>

        <div class="tech-title-block stagger-2">
          <div>
            <h1 class="tech-title">${escapeHtml(p.title)}</h1>
            <p class="tech-subtitle">${escapeHtml(p.subtitle)}</p>
          </div>
        </div>

        <div class="project-grid-top">
          <div class="theory-card stagger-3">
            <div class="theory-card-head">
              <h2 class="theory-card-title">Concept &amp; Key Hardware</h2>
              <span class="mono-chip teal">SMART SYSTEM</span>
            </div>
            <ul class="theory-points">${pointsHtml}</ul>
            <table class="bom-table" aria-label="Main Hardware Parts">
              <thead>
                <tr>
                  <th>Main Component</th>
                  <th>Role</th>
                </tr>
              </thead>
              <tbody>${bomRows}</tbody>
            </table>
          </div>

          <div class="blueprint-card stagger-4">
            <div class="blueprint-header">
              <span class="blueprint-title">
                <span class="blueprint-live-dot" aria-hidden="true"></span>
                ${escapeHtml(p.diagramTitle)}
              </span>
              <span class="blueprint-badge">${escapeHtml(p.diagramBadge)}</span>
            </div>
            <div class="blueprint-canvas">
              ${APP.renderDiagramSvg(p.diagramId)}
            </div>
          </div>
        </div>

        <div class="example-banner stagger-5">
          <span class="example-pill">Real-World Example</span>
          <p class="example-text">${escapeHtml(p.example)}</p>
        </div>
      </div>
    `;
  }

  function renderProjectSlide2(slideIdx) {
    const p = PROJ.slide22;
    const kpiCards = p.kpis
      .map(
        (k) => `
          <div class="kpi-card">
            <div class="kpi-head">
              <span class="kpi-label">${escapeHtml(k.label)}</span>
              <span class="kpi-value ${k.tone}">${escapeHtml(k.value)}</span>
            </div>
            <div class="kpi-bar-track">
              <div class="kpi-bar-fill ${k.tone}" style="width: ${k.pct}%;"></div>
            </div>
          </div>
        `
      )
      .join('');

    return `
      <div class="slide-frame">
        <div class="presenter-strip stagger-1">
          <div class="strip-person">
            <span class="mono-chip teal">LIVE PROCESS</span>
            <span class="strip-name">${escapeHtml(CFG.instituteName)} · ${escapeHtml(CFG.department)}</span>
          </div>
          <div class="strip-right">
            <span class="strip-chapter-label">FINAL SLIDE</span>
            <span class="strip-slide-pill">${pad2(slideIdx + 1)} / ${pad2(deckSlides.length)}</span>
          </div>
        </div>

        <div class="tech-title-block stagger-2">
          <div>
            <h1 class="tech-title">${escapeHtml(p.title)}</h1>
            <p class="tech-subtitle">${escapeHtml(p.subtitle)}</p>
          </div>
        </div>

        <div class="project-final-grid">
          <div class="blueprint-card stagger-3">
            <div class="blueprint-header">
              <span class="blueprint-title">
                <span class="blueprint-live-dot" aria-hidden="true"></span>
                ${escapeHtml(p.diagramTitle)}
              </span>
              <span class="blueprint-badge">${escapeHtml(p.diagramBadge)}</span>
            </div>
            <div class="blueprint-canvas">
              ${APP.renderDiagramSvg(p.diagramId)}
            </div>
          </div>

          <div class="kpi-stack stagger-4">
            ${kpiCards}
          </div>
        </div>

        <div class="thankyou-footer stagger-5">
          <div>
            <h2 class="thankyou-title">${escapeHtml(p.thankYouTitle)}</h2>
            <p class="thankyou-sub">${escapeHtml(p.thankYouSub)}</p>
          </div>
          <span class="thankyou-qa-pill">${escapeHtml(p.qaBadge)}</span>
        </div>
      </div>
    `;
  }

  /* ---------- DOM References ---------- */
  const els = {
    ribbonBrand: document.getElementById('ribbonBrand'),
    ribbonLogoImg: document.getElementById('ribbonLogoImg'),
    ribbonInstituteName: document.getElementById('ribbonInstituteName'),
    ribbonDeptName: document.getElementById('ribbonDeptName'),
    chapterTabs: document.getElementById('chapterTabs'),
    chapterUnderline: document.getElementById('chapterUnderline'),
    modeBadge: document.getElementById('modeBadge'),
    ribbonProgressBar: document.getElementById('ribbonProgressBar'),
    stageViewport: document.getElementById('stageViewport'),
    slidesTrack: document.getElementById('slidesTrack'),
    slideCurrentNum: document.getElementById('slideCurrentNum'),
    slideTotalNum: document.getElementById('slideTotalNum'),
    btnPrev: document.getElementById('btnPrev'),
    btnNext: document.getElementById('btnNext'),
    btnOverview: document.getElementById('btnOverview'),
    btnCounterOverview: document.getElementById('btnCounterOverview'),
    btnFullscreen: document.getElementById('btnFullscreen'),
    iconFsEnter: document.getElementById('iconFsEnter'),
    iconFsExit: document.getElementById('iconFsExit'),
    overviewModal: document.getElementById('overviewModal'),
    overviewBody: document.getElementById('overviewBody'),
    btnCloseOverview: document.getElementById('btnCloseOverview')
  };

  let currentIndex = 0;
  let isOverviewOpen = false;
  let slideElements = [];

  /* ---------- Initialize Header ---------- */
  function initHeader() {
    els.ribbonInstituteName.textContent = CFG.instituteName;
    els.ribbonDeptName.textContent = CFG.department;
    els.ribbonLogoImg.src = CFG.logoPath;
    els.ribbonLogoImg.addEventListener('error', () => {
      els.ribbonLogoImg.parentElement.classList.add('is-fallback');
    });
    els.modeBadge.textContent = CFG.sessionBadge;

    const fragment = document.createDocumentFragment();
    CHAPTERS.forEach((ch) => {
      const targetIdx = Math.max(0, deckSlides.findIndex((s) => s.chapterId === ch.id));
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'chapter-tab';
      btn.dataset.chapterTab = ch.id;
      btn.innerHTML = ch.num
        ? `<span class="tab-num">${escapeHtml(ch.num)}</span><span>${escapeHtml(ch.label)}</span>`
        : `<span>${escapeHtml(ch.label)}</span>`;
      btn.addEventListener('click', () => {
        closeOverview();
        goToSlide(targetIdx);
      });
      fragment.appendChild(btn);
    });

    els.chapterTabs.insertBefore(fragment, els.chapterUnderline);
    els.ribbonBrand.addEventListener('click', () => {
      closeOverview();
      goToSlide(0);
    });
  }

  /* ---------- Render Slides ---------- */
  function renderSlides() {
    const frag = document.createDocumentFragment();

    deckSlides.forEach((slideObj, idx) => {
      const section = document.createElement('section');
      section.className = 'slide is-next';
      section.dataset.slideIndex = String(idx);
      section.dataset.chapterId = slideObj.chapterId;

      if (slideObj.kind === 'cover') section.innerHTML = renderCoverSlide();
      else if (slideObj.kind === 'topic-hw') section.innerHTML = renderTopicHardwareSlide(slideObj, idx);
      else if (slideObj.kind === 'technical') section.innerHTML = renderTechnicalSlide(slideObj, idx);
      else if (slideObj.kind === 'project-1') section.innerHTML = renderProjectSlide1(idx);
      else if (slideObj.kind === 'project-2') section.innerHTML = renderProjectSlide2(idx);

      frag.appendChild(section);
    });

    els.slidesTrack.innerHTML = '';
    els.slidesTrack.appendChild(frag);
    slideElements = Array.from(els.slidesTrack.querySelectorAll('.slide'));
    els.slideTotalNum.textContent = pad2(deckSlides.length);

    els.slidesTrack.querySelectorAll('img[data-fallback-parent]').forEach((img) => {
      img.addEventListener('error', () => img.parentElement.classList.add('is-img-fallback'));
    });

    els.slidesTrack.addEventListener('click', (e) => {
      if (e.target.closest('[data-action="next"]')) {
        handleNext();
        return;
      }
      const jumpBtn = e.target.closest('[data-jump-slide]');
      if (jumpBtn) {
        const target = parseInt(jumpBtn.dataset.jumpSlide, 10);
        if (!Number.isNaN(target)) goToSlide(target);
      }
    });
  }

  /* ---------- Overview Grid ---------- */
  function renderOverviewGrid() {
    const groups = [];
    const groupMap = new Map();

    deckSlides.forEach((s, idx) => {
      const key = s.chapterId;
      if (!groupMap.has(key)) {
        let heading = 'Cover · Team Directory';
        if (key === 'ch-6') heading = 'Chapter 06 · Future Project';
        else if (key !== 'cover') {
          const m = CFG.members.find((mem) => mem.chapterId === key);
          heading = m ? `Chapter 0${m.id} · ${m.topic}` : key;
        }
        const entry = { heading, items: [] };
        groupMap.set(key, entry);
        groups.push(entry);
      }
      groupMap.get(key).items.push({ slide: s, idx });
    });

    els.overviewBody.innerHTML = groups
      .map((g) => {
        const cards = g.items
          .map(({ slide, idx }) => {
            const kindBadge =
              slide.kind === 'cover'
                ? 'COVER'
                : slide.kind === 'topic-hw'
                ? 'HARDWARE'
                : slide.kind === 'technical'
                ? 'SLIDE'
                : 'PROJECT';
            return `
              <button type="button" class="overview-thumb" data-overview-idx="${idx}">
                <div class="thumb-top">
                  <span class="thumb-num">${pad2(idx + 1)}</span>
                  <span class="thumb-kind">${kindBadge}</span>
                </div>
                <div class="thumb-title">${escapeHtml(slide.navTitle)}</div>
                <div class="thumb-sub">${escapeHtml(slide.navSub)}</div>
              </button>
            `;
          })
          .join('');
        return `
          <div class="overview-chapter-group">
            <h3 class="overview-chapter-head">${escapeHtml(g.heading)}</h3>
            <div class="overview-grid">${cards}</div>
          </div>
        `;
      })
      .join('');

    els.overviewBody.addEventListener('click', (e) => {
      const card = e.target.closest('[data-overview-idx]');
      if (!card) return;
      const idx = parseInt(card.dataset.overviewIdx, 10);
      if (!Number.isNaN(idx)) {
        closeOverview();
        goToSlide(idx);
      }
    });
  }

  /* ---------- Navigation & Ribbon Sync ---------- */
  function updateChapterUnderline() {
    const activeCh = deckSlides[currentIndex].chapterId;
    const tabs = Array.from(els.chapterTabs.querySelectorAll('.chapter-tab'));
    let activeEl = null;

    tabs.forEach((t) => {
      const match = t.dataset.chapterTab === activeCh;
      t.classList.toggle('is-active', match);
      if (match) activeEl = t;
    });

    if (activeEl) {
      els.chapterUnderline.style.width = `${activeEl.offsetWidth}px`;
      els.chapterUnderline.style.transform = `translateX(${activeEl.offsetLeft}px)`;
    }
  }

  function goToSlide(index) {
    currentIndex = Math.max(0, Math.min(deckSlides.length - 1, index));

    slideElements.forEach((el, idx) => {
      el.classList.remove('is-active', 'is-prev', 'is-next');
      if (idx < currentIndex) el.classList.add('is-prev');
      else if (idx > currentIndex) el.classList.add('is-next');
      else el.classList.add('is-active');
    });

    els.slideCurrentNum.textContent = pad2(currentIndex + 1);
    els.btnPrev.disabled = currentIndex === 0;
    els.btnNext.disabled = currentIndex === deckSlides.length - 1;
    els.ribbonProgressBar.style.width = `${(((currentIndex + 1) / deckSlides.length) * 100).toFixed(2)}%`;

    els.overviewBody.querySelectorAll('.overview-thumb').forEach((thumb) => {
      thumb.classList.toggle('is-current', parseInt(thumb.dataset.overviewIdx, 10) === currentIndex);
    });

    updateChapterUnderline();
  }

  function handleNext() {
    if (!isOverviewOpen && currentIndex < deckSlides.length - 1) goToSlide(currentIndex + 1);
  }

  function handlePrev() {
    if (!isOverviewOpen && currentIndex > 0) goToSlide(currentIndex - 1);
  }

  function openOverview() {
    isOverviewOpen = true;
    els.overviewModal.classList.add('is-open');
    els.overviewModal.setAttribute('aria-hidden', 'false');
    els.btnOverview.setAttribute('aria-expanded', 'true');
  }

  function closeOverview() {
    isOverviewOpen = false;
    els.overviewModal.classList.remove('is-open');
    els.overviewModal.setAttribute('aria-hidden', 'true');
    els.btnOverview.setAttribute('aria-expanded', 'false');
  }

  function toggleOverview() {
    if (isOverviewOpen) closeOverview();
    else openOverview();
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {});
    else document.exitFullscreen?.().catch(() => {});
  }

  function bindEvents() {
    els.btnPrev.addEventListener('click', handlePrev);
    els.btnNext.addEventListener('click', handleNext);
    els.btnOverview.addEventListener('click', toggleOverview);
    els.btnCounterOverview.addEventListener('click', toggleOverview);
    els.btnCloseOverview.addEventListener('click', closeOverview);
    els.btnFullscreen.addEventListener('click', toggleFullscreen);

    document.addEventListener('fullscreenchange', () => {
      const active = Boolean(document.fullscreenElement);
      els.iconFsEnter.classList.toggle('is-hidden', active);
      els.iconFsExit.classList.toggle('is-hidden', !active);
    });
    window.addEventListener('resize', updateChapterUnderline);

    document.addEventListener('keydown', (e) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === 'Escape' && isOverviewOpen) {
        closeOverview();
        e.preventDefault();
        return;
      }
      if (e.key === 'g' || e.key === 'G') {
        toggleOverview();
        e.preventDefault();
        return;
      }
      if (e.key === 'f' || e.key === 'F') {
        toggleFullscreen();
        e.preventDefault();
        return;
      }
      if (isOverviewOpen) return;

      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === 'Home') {
        e.preventDefault();
        goToSlide(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        goToSlide(deckSlides.length - 1);
      }
    });

    let touchStartX = 0;
    let touchStartY = 0;
    els.stageViewport.addEventListener(
      'touchstart',
      (e) => {
        if (e.touches.length !== 1) return;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      },
      { passive: true }
    );
    els.stageViewport.addEventListener(
      'touchend',
      (e) => {
        if (!e.changedTouches || e.changedTouches.length !== 1) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.25) {
          if (dx < 0) handleNext();
          else handlePrev();
        }
      },
      { passive: true }
    );
  }

  initHeader();
  renderSlides();
  renderOverviewGrid();
  bindEvents();
  goToSlide(0);
})();
