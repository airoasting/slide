/**
 * <deck-stage>, reusable web component for HTML decks.
 *
 * Handles:
 *  (a) speaker notes, reads <script type="application/json" id="speaker-notes">
 *      and posts {slideIndexChanged: N} to the parent window on nav.
 *  (b) keyboard navigation, ←/→, PgUp/PgDn, Space, Home/End, number keys.
 *  (c) Reset button returns to slide 0; F or the fullscreen button toggles fullscreen.
 *  (d) bottom-right overlay (prev, count, next, fullscreen), fades out on idle.
 *  (e) auto-scaling, inner canvas is a fixed design size (default 1920×1080)
 *      scaled with `transform: scale()` to fit the viewport, letterboxed.
 *      Set the `noscale` attribute to render at authored size (1:1), the
 *      PPTX exporter sets this so its DOM capture sees unscaled geometry.
 *  (f) print, `@media print` lays every slide out as its own page at the
 *      design size, so the browser's Print → Save as PDF produces a clean
 *      one-page-per-slide PDF with no extra setup.
 *
 * Slides are HIDDEN, not unmounted. Non-active slides stay in the DOM with
 * `visibility: hidden` + `opacity: 0`, so their state (videos, iframes,
 * form inputs, React trees) is preserved across navigation.
 *
 * Lifecycle event, the component dispatches a `slidechange` CustomEvent on
 * itself whenever the active slide changes (including the initial mount).
 * The event bubbles and composes out of shadow DOM, so you can listen on
 * the <deck-stage> element or on document:
 *
 *   document.querySelector('deck-stage').addEventListener('slidechange', (e) => {
 *     e.detail.index         // new 0-based index
 *     e.detail.previousIndex // previous index, or -1 on init
 *     e.detail.total         // total slide count
 *     e.detail.slide         // the new active slide element
 *     e.detail.previousSlide // the prior slide element, or null on init
 *     e.detail.reason        // 'init' | 'keyboard' | 'click' | 'tap' | 'api'
 *   });
 *
 * Persistence: none at the deck level. The host app keeps the current slide
 * in its own URL (?slide=) and re-delivers it via location.hash on load, so a
 * bare load with no hash always starts at slide 1.
 *
 * Usage:
 *   <deck-stage width="1920" height="1080">
 *     <section data-label="Title">...</section>
 *     <section data-label="Agenda">...</section>
 *   </deck-stage>
 *
 * Slides are the direct element children of <deck-stage>. Each slide is
 * automatically tagged with:
 *   - data-screen-label="NN Label"   (1-indexed, for comment flow)
 *   - data-om-validate="no_overflowing_text,no_overlapping_text,slide_sized_text"
 */

(() => {
  const DESIGN_W_DEFAULT = 1920;
  const DESIGN_H_DEFAULT = 1080;
  const OVERLAY_HIDE_MS = 1800;
  const VALIDATE_ATTR = 'no_overflowing_text,no_overlapping_text,slide_sized_text';

  const pad2 = (n) => String(n).padStart(2, '0');

  const stylesheet = `
    :host([data-fullscreen]) { background: #000 !important; }
    :host {
      position: fixed;
      inset: 0;
      display: block;
      background: #000;
      color: #F2E2C4;
      font-family: -apple-system, BlinkMacSystemFont, "Helvetica Neue", Helvetica, Arial, sans-serif;
      overflow: hidden;
      transition: background 360ms cubic-bezier(0.4, 0, 0.2, 1);
    }

    .stage {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .canvas {
      position: relative;
      transform-origin: center center;
      flex-shrink: 0;
      background: #fff;
      will-change: transform;
    }

    /* Slides live in light DOM (via <slot>) so authored CSS still applies.
       We absolutely position each slotted child to stack them. */
    ::slotted(*) {
      position: absolute !important;
      inset: 0 !important;
      width: 100% !important;
      height: 100% !important;
      box-sizing: border-box !important;
      overflow: hidden;
      opacity: 0;
      pointer-events: none;
      visibility: hidden;
      transition: opacity 360ms cubic-bezier(0.4, 0, 0.2, 1),
                  visibility 0s linear 360ms;
    }
    ::slotted([data-deck-active]) {
      opacity: 1;
      pointer-events: auto;
      visibility: visible;
      transition: opacity 360ms cubic-bezier(0.4, 0, 0.2, 1),
                  visibility 0s linear 0s;
    }

    /* Tap zones for mobile, back/forward thirds like Stories.
       Transparent, no visible UI, don't block the overlay. */
    .tapzones {
      position: fixed;
      inset: 0;
      display: flex;
      z-index: 2147482000;
      pointer-events: none;
    }
    .tapzone {
      flex: 1;
      pointer-events: auto;
      -webkit-tap-highlight-color: transparent;
    }
    /* Only activate tap zones on coarse pointers (touch devices). */
    @media (hover: hover) and (pointer: fine) {
      .tapzones { display: none; }
    }

    .overlay {
      position: fixed;
      right: 22px;
      bottom: 22px;
      transform: translateY(6px) scale(0.96);
      display: flex;
      align-items: center;
      gap: 2px;
      padding: 4px;
      background: rgba(20, 20, 20, 0.5);
      -webkit-backdrop-filter: blur(10px);
      backdrop-filter: blur(10px);
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.16);
      color: #fff;
      border-radius: 13px;
      font: 500 13px/1 -apple-system, BlinkMacSystemFont, "Pretendard Variable", "Helvetica Neue", Arial, sans-serif;
      opacity: 0;
      pointer-events: none;
      transition: opacity 240ms ease, transform 240ms cubic-bezier(.2,.8,.2,1);
      z-index: 2147483000;
      user-select: none;
    }
    .overlay[data-visible] {
      opacity: 1;
      pointer-events: auto;
      transform: none;
    }

    .btn {
      appearance: none;
      -webkit-appearance: none;
      background: transparent;
      border: 0;
      margin: 0;
      padding: 0;
      font: inherit;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 30px;
      height: 30px;
      border-radius: 9px;
      color: rgba(255,255,255,0.82);
      transition: background 140ms ease, color 140ms ease;
      -webkit-tap-highlight-color: transparent;
    }
    .btn:hover { background: rgba(255,255,255,0.14); color: #fff; }
    .btn:disabled { opacity: 0.3; cursor: default; background: transparent; }
    .btn:focus { outline: none; }
    .btn:focus-visible { outline: 2px solid rgba(255,255,255,0.7); outline-offset: 1px; }
    .btn::-moz-focus-inner { border: 0; }
    .btn svg { width: 14px; height: 14px; display: block; }
    .btn.fs .fs-off, .overlay[data-fullscreen] .btn.fs .fs-on { display: none; }
    .overlay[data-fullscreen] .btn.fs .fs-off { display: block; }

    .count {
      font-variant-numeric: tabular-nums;
      color: #fff;
      padding: 0 4px;
      min-width: 50px;
      text-align: center;
      letter-spacing: 0.02em;
      white-space: nowrap;
    }
    .count .sep { margin: 0 4px; }

    .divider {
      width: 1px;
      height: 16px;
      background: rgba(255,255,255,0.2);
      margin: 0 3px;
    }

    /* ── 스크롤 모드 (slide-library 공통) ─────────────────────────────────
       화면에서는 모든 장을 세로로 쌓는다. 장마다 디자인 크기(1920x1080)를 그대로 두고
       scale만 줄이며, 줄어든 만큼 아래 여백을 음수로 당겨 장 사이 간격(--sl-gap)을 맞춘다.
       --sl-w, --sl-s, --sl-pad, --sl-gap은 스크립트(_fitScroll)가 정한다. */
    @media screen {
      :host([data-scroll]) { position: relative; inset: auto; display: block; background: transparent !important; overflow: visible; color: inherit; }
      :host([data-scroll]) .stage { position: relative; inset: auto; display: block; padding: var(--sl-pad) 0 calc(var(--sl-pad) + 48px); }
      :host([data-scroll]) .canvas { transform: none !important; width: var(--sl-w) !important; height: auto !important; margin: 0 auto; background: none; will-change: auto; display: flex; flex-direction: column; align-items: flex-start; gap: var(--sl-gap); }
      :host([data-scroll]) ::slotted(*) {
        position: relative !important; inset: auto !important; flex: none !important;
        width: var(--deck-design-w) !important; height: var(--deck-design-h) !important;
        margin: 0 0 calc(var(--deck-design-h) * (var(--sl-s) - 1)) 0 !important;
        transform: scale(var(--sl-s)) !important; transform-origin: 0 0 !important;
        opacity: 1 !important; visibility: visible !important; pointer-events: auto;
        box-shadow: 0 0 0 calc(1px / var(--sl-s)) rgba(255, 255, 255, 0.07), 0 calc(10px / var(--sl-s)) calc(32px / var(--sl-s)) rgba(0, 0, 0, 0.45);
      }
      :host([data-scroll]) .tapzones { display: none; }
    }
    .svh { position: fixed; top: 0; left: 0; width: 0; height: 100vh; height: 100svh; visibility: hidden; pointer-events: none; }

    /* ── Print: one page per slide, no chrome ────────────────────────────
       The screen layout stacks every slide at inset:0 inside a scaled
       canvas; for print we want them in document flow at the authored
       design size so the browser paginates one slide per sheet. The
       @page size is set from the width/height attributes via the inline
       <style id="deck-stage-print-page"> that connectedCallback injects
       into <head> (the @page at-rule has no effect inside shadow DOM). */
    @media print {
      :host {
        position: static;
        inset: auto;
        background: none;
        overflow: visible;
        color: inherit;
      }
      .stage { position: static; display: block; }
      .canvas {
        transform: none !important;
        width: auto !important;
        height: auto !important;
        background: none;
        will-change: auto;
      }
      ::slotted(*) {
        position: relative !important;
        inset: auto !important;
        width: var(--deck-design-w) !important;
        height: var(--deck-design-h) !important;
        box-sizing: border-box !important;
        opacity: 1 !important;
        visibility: visible !important;
        pointer-events: auto;
        break-after: page;
        page-break-after: always;
        break-inside: avoid;
        overflow: hidden;
      }
      ::slotted(*:last-child) {
        break-after: auto;
        page-break-after: auto;
      }
      .overlay, .tapzones { display: none !important; }
    }
  `;

  class DeckStage extends HTMLElement {
    static get observedAttributes() { return ['width', 'height', 'noscale']; }

    constructor() {
      super();
      this._root = this.attachShadow({ mode: 'open' });
      this._index = 0;
      this._slides = [];
      this._notes = [];
      this._hideTimer = null;
      this._mouseIdleTimer = null;

      this._onKey = this._onKey.bind(this);
      this._onResize = this._onResize.bind(this);
      this._onSlotChange = this._onSlotChange.bind(this);
      this._onMouseMove = this._onMouseMove.bind(this);
      this._onTapBack = this._onTapBack.bind(this);
      this._onTapForward = this._onTapForward.bind(this);
      this._scroll = false;
      this._fake = false;
      this._seen = [];
      this._aim = -1;
      this._aimAt = 0;
      this._ticking = 0;
      this._onScroll = this._onScroll.bind(this);
      this._onIO = this._onIO.bind(this);
    }

    get designWidth() {
      return parseInt(this.getAttribute('width'), 10) || DESIGN_W_DEFAULT;
    }
    get designHeight() {
      return parseInt(this.getAttribute('height'), 10) || DESIGN_H_DEFAULT;
    }

    connectedCallback() {
      this._render();
      this._loadNotes();
      this._syncPrintPageRule();
      window.addEventListener('keydown', this._onKey);
      window.addEventListener('resize', this._onResize);
      window.addEventListener('mousemove', this._onMouseMove, { passive: true });
      window.addEventListener('scroll', this._onScroll, { passive: true });
      this._syncScrollPageRule();
      this._canvasBg = getComputedStyle(this._canvas).backgroundColor;
      if (this._scrollAllowed() && !this._isFs()) {
        this._setScroll(true);
        const toStart = () => { if (this._scroll) this._scrollToSlide(this._index, false); };
        if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', toStart, { once: true });
        else requestAnimationFrame(toStart);
      }
      // Initial collection + layout happens via slotchange, which fires on mount.
    }

    disconnectedCallback() {
      window.removeEventListener('keydown', this._onKey);
      window.removeEventListener('resize', this._onResize);
      window.removeEventListener('mousemove', this._onMouseMove);
      if (this._hideTimer) clearTimeout(this._hideTimer);
      if (this._mouseIdleTimer) clearTimeout(this._mouseIdleTimer);
    }

    attributeChangedCallback() {
      if (this._canvas) {
        this._canvas.style.width = this.designWidth + 'px';
        this._canvas.style.height = this.designHeight + 'px';
        this._canvas.style.setProperty('--deck-design-w', this.designWidth + 'px');
        this._canvas.style.setProperty('--deck-design-h', this.designHeight + 'px');
        this._fit();
        this._syncPrintPageRule();
      }
    }

    _render() {
      const style = document.createElement('style');
      style.textContent = stylesheet;

      const stage = document.createElement('div');
      stage.className = 'stage';

      const canvas = document.createElement('div');
      canvas.className = 'canvas';
      canvas.style.width = this.designWidth + 'px';
      canvas.style.height = this.designHeight + 'px';
      canvas.style.setProperty('--deck-design-w', this.designWidth + 'px');
      canvas.style.setProperty('--deck-design-h', this.designHeight + 'px');

      const slot = document.createElement('slot');
      slot.addEventListener('slotchange', this._onSlotChange);
      canvas.appendChild(slot);
      stage.appendChild(canvas);

      // Tap zones (mobile): left third = back, right third = forward.
      const tapzones = document.createElement('div');
      tapzones.className = 'tapzones export-hidden';
      tapzones.setAttribute('aria-hidden', 'true');
      tapzones.setAttribute('data-noncommentable', '');
      const tzBack = document.createElement('div');
      tzBack.className = 'tapzone tapzone--back';
      const tzMid = document.createElement('div');
      tzMid.className = 'tapzone tapzone--mid';
      tzMid.style.pointerEvents = 'none';
      const tzFwd = document.createElement('div');
      tzFwd.className = 'tapzone tapzone--fwd';
      tzBack.addEventListener('click', this._onTapBack);
      tzFwd.addEventListener('click', this._onTapForward);
      tapzones.append(tzBack, tzMid, tzFwd);

      // Overlay: compact, solid black, with clickable controls.
      const overlay = document.createElement('div');
      overlay.className = 'overlay export-hidden';
      overlay.setAttribute('role', 'toolbar');
      overlay.setAttribute('aria-label', 'Deck controls');
      overlay.setAttribute('data-noncommentable', '');
      overlay.innerHTML = `
        <button class="btn prev" type="button" aria-label="이전 슬라이드" title="이전 (←)">
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 3L5 8l5 5"/></svg>
        </button>
        <span class="count" aria-live="polite"><span class="current">1</span><span class="sep">/</span><span class="total">1</span></span>
        <button class="btn next" type="button" aria-label="다음 슬라이드" title="다음 (→)">
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3l5 5-5 5"/></svg>
        </button>
        <span class="divider"></span>
        <button class="btn fs" type="button" aria-label="전체화면" title="전체화면 (F)">
          <svg class="fs-on" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 6V2.5H6M10 2.5h3.5V6M13.5 10v3.5H10M6 13.5H2.5V10"/></svg>
          <svg class="fs-off" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 2.5V6H2.5M13.5 6H10V2.5M10 13.5V10h3.5M2.5 10H6v3.5"/></svg>
        </button>
      `;

      overlay.querySelector('.prev').addEventListener('click', () => { if (this._scroll) this._scrollStep(-1); else this._go(this._index - 1, 'click'); });
      overlay.querySelector('.next').addEventListener('click', () => { if (this._scroll) this._scrollStep(1); else this._go(this._index + 1, 'click'); });
      overlay.querySelector('.fs').addEventListener('click', (e) => { e.currentTarget.blur(); this._toggleFullscreen(); });
      const syncFs = () => { const on = !!(document.fullscreenElement || document.webkitFullscreenElement); overlay.toggleAttribute('data-fullscreen', on); this.toggleAttribute('data-fullscreen', on); if (on) this._leaveScroll(); else if (!this._fake) this._enterScroll(); };
      document.addEventListener('fullscreenchange', syncFs);
      document.addEventListener('webkitfullscreenchange', syncFs);

      const svh = document.createElement('div');
      svh.className = 'svh';
      this._root.append(style, stage, tapzones, overlay, svh);
      this._svh = svh;
      this._canvas = canvas;
      this._slot = slot;
      this._overlay = overlay;
      this._countEl = overlay.querySelector('.current');
      this._totalEl = overlay.querySelector('.total');
    }

    /** @page must live in the document stylesheet, it's a no-op inside
     *  shadow DOM. Inject/update a single <head> style tag so the print
     *  sheet matches the design size and Save-as-PDF yields one slide per
     *  page with no margins. */
    _syncPrintPageRule() {
      const id = 'deck-stage-print-page';
      let tag = document.getElementById(id);
      if (!tag) {
        tag = document.createElement('style');
        tag.id = id;
        document.head.appendChild(tag);
      }
      tag.textContent =
        '@page { size: ' + this.designWidth + 'px ' + this.designHeight + 'px; margin: 0; } ' +
        '@media print { html, body { margin: 0 !important; padding: 0 !important; background: none !important; overflow: visible !important; height: auto !important; } ' +
        '* { -webkit-print-color-adjust: exact; print-color-adjust: exact; } }';
    }

    _onSlotChange() {
      this._collectSlides();
      this._restoreIndex();
      this._applyIndex({ showOverlay: false, broadcast: true, reason: 'init' });
      this._observe();
      this._fit();
    }

    _collectSlides() {
      const assigned = this._slot.assignedElements({ flatten: true });
      this._slides = assigned.filter((el) => {
        // Skip template/style/script nodes even if someone slots them.
        const tag = el.tagName;
        return tag !== 'TEMPLATE' && tag !== 'SCRIPT' && tag !== 'STYLE';
      });

      this._slides.forEach((slide, i) => {
        const n = i + 1;
        // Determine a label for comment flow: prefer explicit data-label,
        // then an existing data-screen-label, then first heading, else "Slide".
        let label = slide.getAttribute('data-label');
        if (!label) {
          const existing = slide.getAttribute('data-screen-label');
          if (existing) {
            // Strip any leading number the author may have included.
            label = existing.replace(/^\s*\d+\s*/, '').trim() || existing;
          }
        }
        if (!label) {
          const h = slide.querySelector('h1, h2, h3, [data-title]');
          if (h) label = (h.textContent || '').trim().slice(0, 40);
        }
        if (!label) label = 'Slide';
        slide.setAttribute('data-screen-label', `${pad2(n)} ${label}`);

        // Validation attribute for comment flow / auto-checks.
        if (!slide.hasAttribute('data-om-validate')) {
          slide.setAttribute('data-om-validate', VALIDATE_ATTR);
        }

        slide.setAttribute('data-deck-slide', String(i));
      });

      if (this._totalEl) this._totalEl.textContent = String(this._slides.length || 1);
      if (this._index >= this._slides.length) this._index = Math.max(0, this._slides.length - 1);
    }

    _loadNotes() {
      const tag = document.getElementById('speaker-notes');
      if (!tag) { this._notes = []; return; }
      try {
        const parsed = JSON.parse(tag.textContent || '[]');
        if (Array.isArray(parsed)) this._notes = parsed;
      } catch (e) {
        console.warn('[deck-stage] Failed to parse #speaker-notes JSON:', e);
        this._notes = [];
      }
    }

    _restoreIndex() {
      // The host's ?slide= param is delivered as a #<int> hash (1-indexed) on
      // the iframe src. No hash → slide 1; the deck itself keeps no position
      // state across loads.
      const h = (location.hash || '').match(/^#(\d+)$/);
      if (h) {
        const n = parseInt(h[1], 10) - 1;
        if (n >= 0 && n < this._slides.length) this._index = n;
      }
    }

    _applyIndex({ showOverlay = true, broadcast = true, reason = 'init' } = {}) {
      if (!this._slides.length) return;
      const prev = this._prevIndex == null ? -1 : this._prevIndex;
      const curr = this._index;
      // Keep the iframe's own hash in sync so an in-iframe location.reload()
      // (reload banner path in viewer-handle.ts) lands on the current slide,
      // not the stale deep-link hash from initial load.
      try { history.replaceState(null, '', '#' + (curr + 1)); } catch (e) {}
      this._slides.forEach((s, i) => {
        if (i === curr || (this._scroll && this._seen[i])) s.setAttribute('data-deck-active', '');
        else s.removeAttribute('data-deck-active');
      });
      if (this._countEl) this._countEl.textContent = String(curr + 1);
      if (this._overlay) { this._overlay.querySelector('.prev').disabled = curr <= 0; this._overlay.querySelector('.next').disabled = curr >= this._slides.length - 1; }

      // Sync the host background to the active slide's background color so the
      // surrounding frame extends the slide's color world rather than sitting
      // on a contrasting wine bezel.
      const activeSlide = this._slides[curr];
      if (activeSlide) {
        const bg = getComputedStyle(activeSlide).backgroundColor;
        if (bg && bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent') {
          /* 무대 바깥은 언제나 검정으로 둔다 (slide-library 공통). */
        }
      }

      if (broadcast) {
        // (1) Legacy: host-window postMessage for speaker-notes renderers.
        try { window.postMessage({ slideIndexChanged: curr }, '*'); } catch (e) {}

        // (2) In-page CustomEvent on the <deck-stage> element itself.
        //     Bubbles and composes out of shadow DOM so slide code can listen:
        //       document.querySelector('deck-stage').addEventListener('slidechange', e => {
        //         e.detail.index, e.detail.previousIndex, e.detail.total, e.detail.slide, e.detail.reason
        //       });
        const detail = {
          index: curr,
          previousIndex: prev,
          total: this._slides.length,
          slide: this._slides[curr] || null,
          previousSlide: prev >= 0 ? (this._slides[prev] || null) : null,
          reason: reason, // 'init' | 'keyboard' | 'click' | 'tap' | 'api'
        };
        this.dispatchEvent(new CustomEvent('slidechange', {
          detail,
          bubbles: true,
          composed: true,
        }));
      }

      this._prevIndex = curr;
      if (showOverlay) this._flashOverlay();
    }

    _flashOverlay() {
      if (!this._overlay) return;
      this._overlay.setAttribute('data-visible', '');
      if (this._hideTimer) clearTimeout(this._hideTimer);
      this._hideTimer = setTimeout(() => {
        this._overlay.removeAttribute('data-visible');
      }, OVERLAY_HIDE_MS);
    }

    _fit() {
      if (this._scroll) { this._fitScroll(); return; }
      if (!this._canvas) return;
      // PPTX export sets noscale so the DOM capture sees authored-size
      // geometry, the scaled canvas is in shadow DOM, so the exporter's
      // resetTransformSelector can't reach .canvas.style.transform directly.
      if (this.hasAttribute('noscale')) {
        this._canvas.style.transform = 'none';
        return;
      }
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      // Contain scaling with breathing margin: fit entire slide and leave
      // ~6% padding on all sides so the slide reads like a magazine page
      // placed on a desk, never cropped, never flush against viewport edges.
      const MARGIN = 0.94;
      const s = Math.min(vw / this.designWidth, vh / this.designHeight) * MARGIN;
      this._canvas.style.transform = `scale(${s})`;
    }

    _onResize() { this._fit(); }

    _onMouseMove() {
      // Keep overlay visible while mouse moves; hide after idle.
      this._flashOverlay();
    }

    _onTapBack(e) {
      e.preventDefault();
      this._go(this._index - 1, 'tap');
    }

    _onTapForward(e) {
      e.preventDefault();
      this._go(this._index + 1, 'tap');
    }

    _toggleFullscreen() {
      const r = document.documentElement;
      if (!(r.requestFullscreen || r.webkitRequestFullscreen)) {
        if (this._scroll) { this._fake = true; this._leaveScroll(); }
        else if (this._fake) { this._fake = false; this._enterScroll(); }
        this._overlay.toggleAttribute('data-fullscreen', this._fake);
        return;
      }
      const d = document;
      if (d.fullscreenElement || d.webkitFullscreenElement) {
        (d.exitFullscreen || d.webkitExitFullscreen).call(d);
      } else {
        const el = d.documentElement;
        (el.requestFullscreen || el.webkitRequestFullscreen).call(el);
      }
    }

    _onKey(e) {
      // Ignore when the user is typing.
      const t = e.target;
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      const key = e.key;
      let handled = true;

      if (this._scroll) {
        if (key === 'ArrowRight' || key === 'ArrowDown' || key === 'PageDown') this._scrollStep(1);
        else if (key === 'ArrowLeft' || key === 'ArrowUp' || key === 'PageUp') this._scrollStep(-1);
        else if (key === 'f' || key === 'F') this._toggleFullscreen();
        else if (/^[0-9]$/.test(key)) { const n = key === '0' ? 9 : parseInt(key, 10) - 1; if (n < this._slides.length) this._scrollToSlide(n, true); }
        else return;
        e.preventDefault();
        this._flashOverlay();
        return;
      }
      if (key === 'Escape' && this._fake) { this._toggleFullscreen(); return; }

      if (key === 'ArrowRight' || key === 'PageDown' || key === ' ' || key === 'Spacebar') {
        this._go(this._index + 1, 'keyboard');
      } else if (key === 'ArrowLeft' || key === 'PageUp') {
        this._go(this._index - 1, 'keyboard');
      } else if (key === 'Home') {
        this._go(0, 'keyboard');
      } else if (key === 'End') {
        this._go(this._slides.length - 1, 'keyboard');
      } else if (key === 'f' || key === 'F') {
        this._toggleFullscreen();
      } else if (/^[0-9]$/.test(key)) {
        // 1..9 jump to that slide; 0 jumps to 10.
        const n = key === '0' ? 9 : parseInt(key, 10) - 1;
        if (n < this._slides.length) this._go(n, 'keyboard');
      } else {
        handled = false;
      }

      if (handled) {
        e.preventDefault();
        this._flashOverlay();
      }
    }

    _go(i, reason = 'api') {
      if (!this._slides.length) return;
      const clamped = Math.max(0, Math.min(this._slides.length - 1, i));
      if (clamped === this._index) {
        this._flashOverlay();
        return;
      }
      this._index = clamped;
      this._applyIndex({ showOverlay: true, broadcast: true, reason });
    }

    // 스크롤 모드 (slide-library 공통) -------------------------------------

    _isFs() { return !!(document.fullscreenElement || document.webkitFullscreenElement); }

    /** ?mode=slide, data-mode="slide", noscale, 자동화 브라우저(navigator.webdriver)에서는 발표 모드로 시작한다. ?mode=scroll은 강제로 켠다. */
    _scrollAllowed() {
      const q = (location.search.match(/[?&]mode=(scroll|slide)\b/) || [])[1];
      if (!window.IntersectionObserver || q === 'slide' || this.getAttribute('data-mode') === 'slide' || this.hasAttribute('noscale')) return false;
      return q === 'scroll' || !navigator.webdriver;
    }

    /** html, body의 스크롤과 바깥 배경은 문서 스타일이라 <head>에 한 번 넣는다. */
    _syncScrollPageRule() {
      if (document.getElementById('deck-stage-scroll-page')) return;
      const tag = document.createElement('style');
      tag.id = 'deck-stage-scroll-page';
      tag.textContent = '@media screen { html.sl-scroll { overflow-x: hidden !important; overflow-y: auto !important; height: auto !important; } ' +
        'html.sl-scroll, html.sl-scroll body { background: #121212 !important; background-image: none !important; } ' +
        'html.sl-scroll body { overflow: visible !important; height: auto !important; margin: 0 !important; } ' +
        'html.sl-scroll body::before, html.sl-scroll body::after { display: none !important; } }';
      document.head.appendChild(tag);
    }

    _setScroll(on) {
      const root = document.documentElement;
      if (on) {
        this._scroll = true;
        this.setAttribute('data-scroll', '');
        root.classList.add('sl-scroll');
        this._fitScroll();
        this._observe();
      } else {
        this._scroll = false;
        this.removeAttribute('data-scroll');
        root.classList.remove('sl-scroll');
        if (this._io) this._io.disconnect();
        this._slides.forEach((sl) => { if (sl.hasAttribute('data-sl-bg')) { sl.style.backgroundColor = ''; sl.removeAttribute('data-sl-bg'); } });
        window.scrollTo(0, 0);
        this._fit();
      }
    }

    _enterScroll() {
      if (this._scroll || !this._scrollAllowed()) return;
      const i = this._index;
      this._setScroll(true);
      this._applyIndex({ showOverlay: false, broadcast: false });
      requestAnimationFrame(() => this._scrollToSlide(i, false));
    }

    _leaveScroll() {
      if (!this._scroll) return;
      const i = this._scrollCur();
      this._setScroll(false);
      this._index = i;
      this._applyIndex({ showOverlay: true, broadcast: true, reason: 'api' });
    }

    _fitScroll() {
      const vw = document.documentElement.clientWidth || window.innerWidth;
      const vh = (this._svh && this._svh.offsetHeight) || window.innerHeight;
      const k = (lo, v, hi) => Math.max(lo, Math.min(hi, v));
      const side = k(12, window.innerWidth * 0.04, 56), pad = k(16, window.innerWidth * 0.04, 56), gap = k(16, window.innerWidth * 0.03, 44);
      const w = Math.max(120, Math.min(vw - 2 * side, 1600, (vh - 2 * pad) * 16 / 9));
      this._padPx = pad;
      this.style.setProperty('--sl-w', w + 'px');
      this.style.setProperty('--sl-s', String(w / this.designWidth));
      this.style.setProperty('--sl-pad', pad + 'px');
      this.style.setProperty('--sl-gap', gap + 'px');
    }

    _observe() {
      if (!this._scroll || !window.IntersectionObserver) return;
      if (!this._io) this._io = new IntersectionObserver(this._onIO, { threshold: [0, 0.2, 0.5] });
      this._io.disconnect();
      /* 배경이 투명한 장은 발표 모드의 캔버스 색(보통 흰색)을 깔아 준다. 스크롤 모드에서는 캔버스가 투명하기 때문이다. */
      const bg = this._canvasBg || '#fff';
      this._slides.forEach((sl) => {
        this._io.observe(sl);
        if (sl.hasAttribute('data-sl-bg') || sl.style.backgroundColor) return;
        const cs = getComputedStyle(sl);
        if ((cs.backgroundColor === 'rgba(0, 0, 0, 0)' || cs.backgroundColor === 'transparent') && cs.backgroundImage === 'none') { sl.style.backgroundColor = bg; sl.setAttribute('data-sl-bg', ''); }
      });
    }

    /** 장이 처음 화면에 들어오면 data-deck-active를 붙이고 slidechange(reason: 'scroll')를 보낸다. 한 번 붙인 표시는 지우지 않는다. */
    _onIO(entries) {
      entries.forEach((en) => {
        if (!en.isIntersecting || en.intersectionRatio < 0.2) return;
        const i = this._slides.indexOf(en.target);
        if (i < 0 || this._seen[i]) return;
        this._seen[i] = true;
        en.target.setAttribute('data-deck-active', '');
        this.dispatchEvent(new CustomEvent('slidechange', { detail: { index: i, previousIndex: -1, total: this._slides.length, slide: en.target, previousSlide: null, reason: 'scroll' }, bubbles: true, composed: true }));
      });
    }

    _scrollCur() {
      const n = this._slides.length;
      if (!n) return 0;
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) return n - 1;
      const h = this._slides[0].getBoundingClientRect().height;
      const line = Math.min(window.innerHeight * 0.3, h * 0.5);
      let c = 0;
      for (let i = 0; i < n; i++) { if (this._slides[i].getBoundingClientRect().top <= line) c = i; else break; }
      return c;
    }

    _scrollToSlide(i, smooth) {
      const sl = this._slides[Math.max(0, Math.min(this._slides.length - 1, i))];
      if (!sl) return;
      const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const top = sl.getBoundingClientRect().top + window.scrollY - (this._padPx || 0);
      window.scrollTo({ top: Math.max(0, top), behavior: smooth && !reduce ? 'smooth' : 'auto' });
    }

    _scrollStep(dir) {
      const base = this._aim >= 0 && Date.now() - this._aimAt < 700 ? this._aim : this._scrollCur();
      this._aim = Math.max(0, Math.min(this._slides.length - 1, base + dir));
      this._aimAt = Date.now();
      this._scrollToSlide(this._aim, true);
    }

    _onScroll() {
      if (!this._scroll || this._ticking) return;
      this._ticking = requestAnimationFrame(() => {
        this._ticking = 0;
        const c = this._scrollCur();
        if (c !== this._index) {
          this._index = c;
          this._prevIndex = c;
          if (this._countEl) this._countEl.textContent = String(c + 1);
          if (this._overlay) { this._overlay.querySelector('.prev').disabled = c <= 0; this._overlay.querySelector('.next').disabled = c >= this._slides.length - 1; }
          try { history.replaceState(null, '', '#' + (c + 1)); } catch (e) {}
        }
        this._flashOverlay();
      });
    }

    // Public API ------------------------------------------------------------

    /** Current slide index (0-based). */
    get index() { return this._index; }
    /** Total slide count. */
    get length() { return this._slides.length; }
    /** Programmatically navigate. */
    goTo(i) { if (this._scroll) this._scrollToSlide(i, true); else this._go(i, 'api'); }
    next() { this._go(this._index + 1, 'api'); }
    prev() { this._go(this._index - 1, 'api'); }
    reset() { this._go(0, 'api'); }
  }

  if (!customElements.get('deck-stage')) {
    customElements.define('deck-stage', DeckStage);
  }
})();
