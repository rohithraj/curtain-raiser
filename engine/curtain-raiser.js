/* Curtain Raiser 2026 Engine - client-side renderer with read-only public poster resolution (zero user PII sent) */
(function () {
  'use strict';
  const SHELL_HTML = "<!-- TOP NAVIGATION (Compact mobile-first + desktop clean) -->\n  <header class=\"sticky top-0 z-40 h-14 border-b\" style=\"background: var(--bg); border-color: var(--border);\">\n    <div class=\"max-w-[1200px] mx-auto px-4 h-full flex items-center justify-between gap-2\">\n      <button id=\"navLogo\" class=\"wordmark text-base sm:text-lg cursor-pointer shrink-0\">CURTAIN RAISER</button>\n\n      <!-- Desktop Tabs (Reel -> Share -> Catalogue -> Seats) -->\n      <nav class=\"hidden sm:flex items-center gap-5\">\n        <button data-view=\"reel\" class=\"nav-tab text-sm py-1 cursor-pointer\">Reel</button>\n        <button data-view=\"studio\" class=\"nav-tab nav-tab-share text-sm px-3 py-1.5 rounded-[4px] font-bold cursor-pointer flex items-center gap-1.5\">\n          <svg class=\"w-3.5 h-3.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" viewBox=\"0 0 24 24\"><path d=\"M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8\"/><polyline points=\"16 6 12 2 8 6\"/><line x1=\"12\" y1=\"2\" x2=\"12\" y2=\"15\"/></svg>\n          Share\n        </button>\n        <button data-view=\"catalogue\" class=\"nav-tab text-sm py-1 cursor-pointer\">Catalogue</button>\n        <button data-view=\"seats\" class=\"nav-tab text-sm py-1 cursor-pointer\">Seats</button>\n      </nav>\n\n      <div class=\"flex items-center gap-2 shrink-0\">\n        <button id=\"jumpCutBtn\" class=\"btn-muted px-2.5 py-1.5 text-xs cursor-pointer hidden md:inline-flex items-center gap-1.5\">\n          <span id=\"navOrderCount\">13 / 13 orders</span>\n        </button>\n      </div>\n    </div>\n  </header>\n\n  <!-- MAIN WORKSPACE -->\n  <main class=\"pb-20 sm:pb-10\">\n\n    <!-- ================================================================\n         VIEW 1: 9:16 VERTICAL MOVIE REEL (DEFAULT, MOBILE-FIRST)\n    ================================================================= -->\n    <section id=\"view-reel\" class=\"px-3 sm:px-6 pt-4 sm:pt-6 pb-8\">\n      <div class=\"flex items-stretch justify-center gap-4\">\n        <!-- Subtle 35mm Sprocket Side Rail (Desktop Only) -->\n        <div class=\"hidden md:block w-5 rounded-[4px] sprocket-rail opacity-50\"></div>\n\n        <!-- 9:16 Movie Reel Stage -->\n        <div id=\"reelStage\" class=\"reel-shell flex flex-col justify-between\">\n          <!-- Full-Bleed Dynamic Background Media Layer (Posters / Living Clips / Art) -->\n          <div id=\"reelMediaLayer\" class=\"absolute inset-0 overflow-hidden bg-black\"></div>\n\n          <!-- Top Scrubber + Reel Counter -->\n          <div class=\"relative z-20 px-4 pt-3.5 pb-2 bg-gradient-to-b from-black/80 via-black/40 to-transparent\">\n            <div id=\"reelProgress\" class=\"grid grid-cols-11 gap-1 mb-2.5\"></div>\n            <div class=\"flex items-center justify-between text-xs\">\n              <div class=\"flex items-center gap-2\">\n                <svg class=\"w-3 h-4 shrink-0\" viewBox=\"0 0 44 56\" fill=\"none\"><path d=\"M34 8H14C9.58 8 6 11.58 6 16V40C6 44.42 9.58 48 14 48H34V39H15.5C14.67 39 14 38.33 14 37.5V18.5C14 17.67 14.67 17 15.5 17H34V8Z\" fill=\"#B20710\"/><path d=\"M6 16C6 11.58 9.58 8 14 8H34V17H15.5C14.67 17 14 17.67 14 18.5V48C9.58 48 6 44.42 6 40V16Z\" fill=\"#E50914\"/></svg>\n                <span id=\"reelCounter\" class=\"font-medium tracking-[0.14em] text-white/80 uppercase\">Reel 01 / 11</span>\n              </div>\n              <div class=\"flex items-center gap-2\">\n                <button id=\"reelAutoBtn\" class=\"px-2.5 py-1 rounded-[4px] bg-black/55 border border-white/20 text-xs text-white cursor-pointer\">Auto: Off</button>\n                <button id=\"reelShareBtn\" class=\"px-2.5 py-1 rounded-[4px] bg-black/55 border border-white/20 text-xs text-white cursor-pointer\">Share</button>\n              </div>\n            </div>\n          </div>\n\n          <!-- Reel Body Content -->\n          <div id=\"reelBody\" class=\"relative z-20 flex-1 flex flex-col px-5 pb-3 pt-2 overflow-y-auto\"></div>\n\n          <!-- Bottom Reel Controls -->\n          <div class=\"relative z-20 px-4 py-3.5 bg-gradient-to-t from-black via-black/85 to-transparent flex items-center justify-between gap-3\">\n            <button id=\"reelPrevBtn\" class=\"btn-glass px-3.5 py-2 text-xs cursor-pointer disabled:opacity-30\">Back</button>\n            <span id=\"reelHintText\" class=\"text-xs text-white/60 text-center truncate\">Swipe, arrows, or Next</span>\n            <button id=\"reelNextBtn\" class=\"btn-white px-4 py-2 text-xs cursor-pointer\">Next reel</button>\n          </div>\n        </div>\n\n        <!-- Subtle 35mm Sprocket Side Rail (Desktop Only) -->\n        <div class=\"hidden md:block w-5 rounded-[4px] sprocket-rail opacity-50\"></div>\n      </div>\n\n      <!-- Make Your Own / Copy Prompt Box (Shown automatically when RAW.meta.isPublicDemo is true) -->\n      <div id=\"demoBanner\" class=\"hidden max-w-xl mx-auto mt-6 panel p-5 sm:p-6 space-y-4\" style=\"border-top: 3px solid var(--accent);\">\n        <div class=\"space-y-1.5\">\n          <h2 class=\"text-lg sm:text-xl font-bold\" style=\"line-height: 1.25;\">Make your own 2026 Curtain Raiser</h2>\n          <p id=\"demoBannerText\" class=\"text-xs sm:text-sm leading-relaxed\" style=\"color: var(--ink-muted);\">\n            Copy this prompt and paste it into Gemini, ChatGPT, or Claude to turn your 2026 Gmail movie tickets (US &amp; India — AMC, Fandango, Regal, Cinemark, Alamo, BookMyShow, District, PVR INOX &amp; more) into your own interactive Cinema Wrapped.\n          </p>\n        </div>\n        <div id=\"promptPreviewBox\" class=\"w-full rounded-[8px] p-3.5 text-xs sm:text-sm leading-relaxed\" style=\"background: var(--bg-deep); color: var(--ink-secondary); border: 1px solid var(--border); font-family: ui-monospace, SFMono-Regular, Menlo, monospace; white-space: pre-wrap; word-break: break-word; overflow-wrap: anywhere;\"></div>\n        <button id=\"copyPromptBtn\" class=\"btn-primary w-full py-3 px-5 text-sm cursor-pointer\">Copy prompt</button>\n      </div>\n    </section>\n\n    <!-- ================================================================\n         VIEW 2: CATALOGUE & ANALYTICS (NETFLIX TV FULL-BLEED + RESPONSIVE)\n    ================================================================= -->\n    <section id=\"view-catalogue\" class=\"hidden\">\n      <!-- Mobile Explore Sub-Switcher -->\n      <div class=\"sm:hidden border-b px-4 py-2.5 flex items-center gap-2\" style=\"background: var(--bg); border-color: var(--border);\">\n        <button data-action=\"set-view\" data-view=\"catalogue\" class=\"pill-btn active flex-1 text-center\">Catalogue</button>\n        <button data-action=\"set-view\" data-view=\"seats\" class=\"pill-btn flex-1 text-center\">Seat Map</button>\n      </div>\n      <!-- Full-Bleed Netflix TV Billboard Hero -->\n      <div class=\"relative w-full overflow-hidden bg-black text-white\" style=\"min-height: 380px;\">\n        <div id=\"heroImg\" class=\"absolute inset-0 bg-cover bg-center living-poster opacity-65\"></div>\n        <div class=\"absolute inset-0\" style=\"background: linear-gradient(90deg, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.52) 55%, rgba(0,0,0,0.18) 100%);\"></div>\n        <div class=\"absolute inset-0\" style=\"background: linear-gradient(180deg, rgba(0,0,0,0.2) 35%, rgba(0,0,0,0.92) 100%);\"></div>\n\n        <div class=\"relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 pt-20 pb-10 flex flex-col justify-end\">\n          <p id=\"heroKicker\" class=\"text-xs font-bold tracking-[0.18em] text-[#E50914] uppercase mb-2\">2026 Director's Cut</p>\n          <h1 id=\"heroTitle\" class=\"text-3xl sm:text-5xl font-bold tracking-tight text-white mb-2\" style=\"line-height: 1.08;\">2026 Box Office</h1>\n          <p id=\"heroStats\" class=\"text-xs sm:text-sm text-white/85 font-medium mb-3\"></p>\n          <p id=\"heroDesc\" class=\"text-sm text-white/75 max-w-xl leading-relaxed mb-5\"></p>\n          <div class=\"flex flex-wrap gap-2.5\">\n            <button data-action=\"set-view\" data-view=\"reel\" class=\"btn-white px-5 py-2.5 text-sm cursor-pointer\">Play 9:16 reel</button>\n            <button data-action=\"set-view\" data-view=\"studio\" class=\"btn-glass px-5 py-2.5 text-sm cursor-pointer\">2026 poster wall</button>\n          </div>\n        </div>\n      </div>\n\n      <div class=\"max-w-[1200px] mx-auto px-4 sm:px-6 pt-6 space-y-8\">\n        <!-- Filters + Spend Toggle -->\n        <div class=\"flex flex-wrap items-center justify-between gap-2.5 pb-4 border-b\" style=\"border-color: var(--border);\">\n          <div class=\"flex flex-wrap items-center gap-2\">\n            <select id=\"fApp\" class=\"btn-muted px-2.5 py-2 text-xs\">\n              <option value=\"ALL\">All apps</option>\n            </select>\n            <select id=\"fLang\" class=\"btn-muted px-2.5 py-2 text-xs\">\n              <option value=\"ALL\">All languages</option>\n            </select>\n            <select id=\"fDay\" class=\"btn-muted px-2.5 py-2 text-xs\">\n              <option value=\"ALL\">All days</option>\n              <option value=\"WEEKDAY\">Weekdays</option>\n              <option value=\"WEEKEND\">Weekends</option>\n            </select>\n            <select id=\"fCinema\" class=\"btn-muted px-2.5 py-2 text-xs\">\n              <option value=\"ALL\">All theatres</option>\n            </select>\n            <input id=\"fSearch\" type=\"text\" placeholder=\"Search film or genre\" class=\"btn-muted px-3 py-2 text-xs w-40 sm:w-48\" />\n          </div>\n          <div class=\"flex items-center gap-1 p-1 rounded-[4px]\" style=\"background: var(--surface); border: 1px solid var(--border);\">\n            <button id=\"modeTotal\" class=\"px-2.5 py-1 rounded-[4px] text-xs font-bold cursor-pointer\">Total paid</button>\n            <button id=\"modeShare\" class=\"px-2.5 py-1 rounded-[4px] text-xs font-medium cursor-pointer\">My share</button>\n          </div>\n        </div>\n\n        <!-- KPI Strip -->\n        <div id=\"kpiGrid\" class=\"grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3\"></div>\n\n        <!-- Top Releases Horizontal Slider -->\n        <div>\n          <div class=\"flex items-baseline justify-between mb-3\">\n            <h2 class=\"text-lg font-bold\">Top releases in your 2026</h2>\n            <span id=\"catFilmCount\" class=\"text-xs\" style=\"color: var(--ink-muted);\"></span>\n          </div>\n          <div id=\"posterSlider\" class=\"flex gap-4 overflow-x-auto pb-3 pt-1\"></div>\n        </div>\n\n        <!-- Premiere Standing Priority Strip -->\n        <div class=\"panel p-5\">\n          <div class=\"flex flex-wrap items-baseline justify-between gap-2 mb-4\">\n            <div>\n              <h3 class=\"text-base font-bold\">Premiere standing</h3>\n              <p class=\"text-xs mt-0.5\" style=\"color: var(--ink-muted);\">Ranked by release priority: Premiere Show, First Day First Show, First Day, then First Weekend.</p>\n            </div>\n          </div>\n          <div id=\"catPremiereGrid\" class=\"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3\"></div>\n        </div>\n\n        <!-- Analytics Grid -->\n        <div class=\"grid grid-cols-1 lg:grid-cols-12 gap-5\">\n          <!-- Monthly Bars -->\n          <div class=\"panel p-5 lg:col-span-7\">\n            <div class=\"flex items-center justify-between mb-4\">\n              <div>\n                <h3 class=\"text-base font-bold\">Release calendar</h3>\n                <p class=\"text-xs\" style=\"color: var(--ink-muted);\">Screenings by month in 2026</p>\n              </div>\n              <span id=\"catPeakLabel\" class=\"text-xs font-bold px-2.5 py-1 rounded-[4px]\" style=\"background: var(--surface);\"></span>\n            </div>\n            <div id=\"catMonthBars\" class=\"h-44 flex items-end justify-between gap-1 sm:gap-2 pt-4\"></div>\n          </div>\n\n          <!-- Weekday vs Weekend + Slots -->\n          <div class=\"panel p-5 lg:col-span-5 flex flex-col justify-between gap-4\">\n            <div>\n              <h3 class=\"text-base font-bold\">Showtime call sheet</h3>\n              <p class=\"text-xs mt-0.5 mb-3\" style=\"color: var(--ink-muted);\">Weekdays against weekends</p>\n              <div id=\"catWeekBar\" class=\"space-y-2\"></div>\n            </div>\n            <div id=\"catDayGrid\" class=\"grid grid-cols-7 gap-1\"></div>\n            <div id=\"catSlotGrid\" class=\"grid grid-cols-2 sm:grid-cols-4 gap-2\"></div>\n          </div>\n\n          <!-- Genres & Languages -->\n          <div class=\"panel p-5 lg:col-span-6\">\n            <h3 class=\"text-base font-bold mb-1\">Genre and audio track</h3>\n            <p class=\"text-xs mb-4\" style=\"color: var(--ink-muted);\">Your top categories across the year</p>\n            <div id=\"catGenreBars\" class=\"space-y-2.5 mb-4\"></div>\n            <div id=\"catLangSplit\" class=\"grid grid-cols-2 gap-2.5 pt-3 border-t\" style=\"border-color: var(--border);\"></div>\n          </div>\n\n          <!-- Box Office Ledger -->\n          <div class=\"panel p-5 lg:col-span-6 flex flex-col justify-between\">\n            <div>\n              <div class=\"flex items-center justify-between mb-1\">\n                <h3 class=\"text-base font-bold\">Box office ledger</h3>\n                <span id=\"catFeeBadge\" class=\"text-xs font-bold\" style=\"color: var(--success);\"></span>\n              </div>\n              <p class=\"text-xs mb-4\" style=\"color: var(--ink-muted);\">Face value, booking fees, and pass discounts</p>\n              <div id=\"catLedger\" class=\"space-y-2.5\"></div>\n            </div>\n            <div id=\"catLedgerApps\" class=\"mt-4 pt-3 border-t text-xs\" style=\"border-color: var(--border); color: var(--ink-muted);\"></div>\n          </div>\n\n          <!-- Hyderabad Cinema Geo-Map -->\n          <div class=\"panel p-5 lg:col-span-12\">\n            <div class=\"flex flex-wrap items-baseline justify-between gap-2 mb-4\">\n              <div>\n                <h3 class=\"text-base font-bold\">Theatre map</h3>\n                <p id=\"catMapSub\" class=\"text-xs mt-0.5\" style=\"color: var(--ink-muted);\"></p>\n              </div>\n              <span class=\"text-xs\" style=\"color: var(--ink-muted);\">Tap any pin or venue to filter</span>\n            </div>\n            <div class=\"grid grid-cols-1 lg:grid-cols-12 gap-4 items-start\">\n              <div id=\"catHydMap\" class=\"lg:col-span-7 rounded-[8px] overflow-hidden border\" style=\"border-color: var(--border);\"></div>\n              <div id=\"catCinemaList\" class=\"lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2 max-h-[340px] overflow-y-auto\"></div>\n            </div>\n          </div>\n\n          <!-- End Credits Visual Persona Card -->\n          <div id=\"catPersonaPanel\" class=\"lg:col-span-12 rounded-[12px] overflow-hidden relative bg-black text-white border\" style=\"border-color: var(--border);\"></div>\n        </div>\n\n        <!-- Chronological Screening Log -->\n        <div>\n          <h2 class=\"text-lg font-bold mb-3\">Screening log</h2>\n          <div class=\"panel overflow-hidden\">\n            <div class=\"overflow-x-auto\">\n              <table class=\"w-full text-left text-xs sm:text-sm\">\n                <thead class=\"border-b text-xs\" style=\"background: var(--surface); border-color: var(--border); color: var(--ink-muted);\">\n                  <tr>\n                    <th class=\"py-3 px-3.5 font-medium\">Film</th>\n                    <th class=\"py-3 px-3.5 font-medium\">Showtime</th>\n                    <th class=\"py-3 px-3.5 font-medium\">Theatre</th>\n                    <th class=\"py-3 px-3.5 font-medium\">Seats</th>\n                    <th class=\"py-3 px-3.5 font-medium\">App</th>\n                    <th class=\"py-3 px-3.5 font-medium text-right\">Amount</th>\n                  </tr>\n                </thead>\n                <tbody id=\"catLogBody\" class=\"divide-y\" style=\"border-color: var(--border);\"></tbody>\n              </table>\n            </div>\n          </div>\n        </div>\n      </div>\n    </section>\n\n    <!-- ================================================================\n         VIEW 3: BOOKMYSHOW-STYLE CINEMA SEATING & SEAT PERSONA\n    ================================================================= -->\n    <section id=\"view-seats\" class=\"max-w-[1100px] mx-auto px-4 sm:px-6 pt-4 sm:pt-6 pb-10 space-y-5 hidden\">\n      <!-- Mobile Explore Sub-Switcher -->\n      <div class=\"sm:hidden flex items-center gap-2 pb-1\">\n        <button data-action=\"set-view\" data-view=\"catalogue\" class=\"pill-btn flex-1 text-center\">Catalogue</button>\n        <button data-action=\"set-view\" data-view=\"seats\" class=\"pill-btn active flex-1 text-center\">Seat Map</button>\n      </div>\n      <div class=\"flex flex-col sm:flex-row sm:items-end justify-between gap-3\">\n        <div>\n          <p class=\"text-xs font-bold tracking-[0.14em] uppercase\" style=\"color: var(--accent);\">Auditorium Layout</p>\n          <h2 class=\"text-2xl sm:text-3xl font-bold mt-0.5\">Your cinema seating</h2>\n          <p class=\"text-xs sm:text-sm mt-1\" style=\"color: var(--ink-muted);\">Blocked seats show every chair you booked across 2026. Tap any red seat to inspect the ticket stub.</p>\n        </div>\n        <select id=\"seatFilterSel\" class=\"btn-muted px-3 py-2 text-xs max-w-full\"></select>\n      </div>\n\n      <!-- Seating Archetype Card -->\n      <div id=\"seatPersonaBanner\" class=\"panel p-5\"></div>\n\n      <div class=\"grid grid-cols-1 lg:grid-cols-12 gap-5\">\n        <!-- BookMyShow Seat Map (Screen at bottom, exact BMS convention!) -->\n        <div class=\"panel p-4 sm:p-6 lg:col-span-8\">\n          <div id=\"bmsSeatGrid\" class=\"overflow-x-auto pb-3\"></div>\n\n          <!-- Curved Screen at bottom (BookMyShow Style) -->\n          <div class=\"max-w-sm mx-auto mt-5 text-center\">\n            <div class=\"bms-screen-arc w-full mb-1.5\"></div>\n            <span class=\"text-xs\" style=\"color: var(--ink-muted);\">All eyes this way please</span>\n          </div>\n\n          <!-- Legend -->\n          <div class=\"mt-5 pt-4 border-t flex flex-wrap items-center justify-center gap-4 text-xs\" style=\"border-color: var(--border); color: var(--ink-muted);\">\n            <span class=\"flex items-center gap-1.5\"><span class=\"bms-seat bms-seat-booked w-4 h-4\"></span> Your booked seat</span>\n            <span class=\"flex items-center gap-1.5\"><span class=\"bms-seat bms-seat-booked bms-seat-multi w-4 h-4\"></span> Booked 2x</span>\n            <span class=\"flex items-center gap-1.5\"><span class=\"bms-seat bms-seat-empty w-4 h-4\"></span> Available</span>\n          </div>\n        </div>\n\n        <!-- Inspector & Stats -->\n        <div class=\"lg:col-span-4 space-y-4\">\n          <div class=\"panel p-4\">\n            <p class=\"text-xs font-bold uppercase tracking-wider mb-3\" style=\"color: var(--ink-muted);\">Ticket stub</p>\n            <div id=\"seatStubBox\" class=\"text-xs sm:text-sm\" style=\"color: var(--ink-muted);\">\n              Tap any blocked seat in the theatre layout to see which film and cinema it belongs to.\n            </div>\n          </div>\n\n          <div class=\"panel p-4 space-y-3\">\n            <p class=\"text-xs font-bold uppercase tracking-wider\" style=\"color: var(--ink-muted);\">Row depth and position</p>\n            <div id=\"seatZoneBars\" class=\"space-y-2.5\"></div>\n          </div>\n\n          <div class=\"panel p-4 space-y-2\">\n            <p class=\"text-xs font-bold uppercase tracking-wider\" style=\"color: var(--ink-muted);\">Seat class</p>\n            <div id=\"seatClassList\" class=\"text-xs space-y-1.5\"></div>\n          </div>\n        </div>\n      </div>\n    </section>\n\n    <!-- ================================================================\n         VIEW 4: SHARE POSTER STUDIO (POSTER -> 4 STYLE PILLS -> SINGLE SHARE CTA)\n    ================================================================= -->\n    <section id=\"view-studio\" class=\"max-w-[900px] mx-auto px-4 sm:px-6 pt-6 pb-10 hidden\">\n      <div class=\"text-center\" style=\"margin-bottom: 20px;\">\n        <p class=\"text-xs font-bold tracking-[0.14em] uppercase\" style=\"color: var(--accent);\">9:16 HD Poster</p>\n        <h2 class=\"text-2xl font-bold\" style=\"margin-top: 4px;\">Share your 2026 wrap</h2>\n        <p class=\"text-xs sm:text-sm max-w-xl mx-auto\" style=\"color: var(--ink-muted); margin-top: 4px;\">Pick a poster style below and share your card with your stats preview and link.</p>\n      </div>\n\n      <!-- Live 9:16 Preview + 4 Options Directly Under Poster + Prominent Single Share CTA -->\n      <div class=\"flex flex-col items-center gap-4\">\n        <div class=\"panel\" style=\"padding: 10px;\">\n          <canvas id=\"shareCanvas\" width=\"1080\" height=\"1920\" class=\"w-[290px] sm:w-[340px] h-auto rounded-[8px] block bg-black\"></canvas>\n        </div>\n\n        <!-- All 4 Poster Style Options Directly Under Poster -->\n        <div class=\"flex flex-wrap items-center justify-center gap-2 max-w-xl\">\n          <button data-tpl=\"wall\" class=\"pill-btn active\">2026 Poster Wall</button>\n          <button data-tpl=\"credits\" class=\"pill-btn\">End Credits</button>\n          <button data-tpl=\"seats\" class=\"pill-btn\">Seat &amp; Map</button>\n          <button data-tpl=\"ledger\" class=\"pill-btn\">Box Office Stub</button>\n        </div>\n\n        <!-- Single Very Prominent Share Button -->\n        <div class=\"w-full flex flex-col items-center\" style=\"max-width: 380px; margin-top: 4px;\">\n          <button id=\"sharePosterBtn\" class=\"btn-primary w-full text-base cursor-pointer flex items-center justify-center gap-2\" style=\"padding: 14px 24px; border-radius: 10px; box-shadow: 0 10px 26px rgba(212, 8, 19, 0.30); font-size: 16px; letter-spacing: 0.01em;\">\n            <svg width=\"20\" height=\"20\" class=\"shrink-0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" viewBox=\"0 0 24 24\"><path d=\"M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8\"/><polyline points=\"16 6 12 2 8 6\"/><line x1=\"12\" y1=\"2\" x2=\"12\" y2=\"15\"/></svg>\n            <span>Share poster</span>\n          </button>\n          <p id=\"studioStatus\" class=\"text-xs text-center\" style=\"color: var(--ink-muted); margin-top: 10px;\">Shares your 2026 Poster Wall image, wrap text, link, and copy prompt</p>\n        </div>\n      </div>\n    </section>\n\n    <!-- ================================================================\n         CATALOGUE FOOTER: THE CUTTING ROOM FLOOR (SHOWN ONLY IN CATALOGUE)\n    ================================================================= -->\n    <footer id=\"cuttingRoom\" class=\"hidden border-t mt-6\" style=\"background: var(--bg-deep); border-color: var(--border);\">\n      <div class=\"max-w-[1200px] mx-auto px-4 sm:px-6 py-10 space-y-5\">\n        <div class=\"flex flex-col md:flex-row md:items-end justify-between gap-4\">\n          <div>\n            <p class=\"text-xs font-bold tracking-[0.14em] uppercase\" style=\"color: var(--accent);\">The Cutting Room Floor</p>\n            <h2 class=\"text-xl sm:text-2xl font-bold mt-1\">Select your 2026 ticket orders</h2>\n            <p class=\"text-xs sm:text-sm mt-1 max-w-xl\" style=\"color: var(--ink-muted);\">\n              Uncheck tickets booked for family or friends that you did not attend, then select Reload wrap. Every reel, chart, seat character, and poster updates immediately.\n            </p>\n          </div>\n\n          <div class=\"flex flex-wrap items-center gap-2 shrink-0\">\n            <button id=\"cutAllBtn\" class=\"btn-muted px-3 py-2 text-xs cursor-pointer\">Select all</button>\n            <div id=\"cutSourceBtns\" class=\"flex flex-wrap items-center gap-2\"></div>\n            <button id=\"reloadWrapBtn\" class=\"btn-primary px-4 py-2 text-xs sm:text-sm cursor-pointer\">Reload wrap</button>\n          </div>\n        </div>\n\n        <div class=\"panel px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs\">\n          <span id=\"cutStatusText\"></span>\n          <div id=\"cutAppsText\" class=\"flex flex-wrap gap-2\"></div>\n        </div>\n\n        <div id=\"cutOrdersGrid\" class=\"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5\"></div>\n\n        <div class=\"pt-4 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs\" style=\"border-color: var(--border); color: var(--ink-dim);\">\n          <span id=\"cutFooterSummary\">Scanned 2026 Gmail cinema tickets. Non-movie events excluded.</span>\n          <span>Curtain Raiser 2026</span>\n        </div>\n      </div>\n    </footer>\n  </main>\n\n  <!-- MOBILE 3-TAB BOTTOM BAR (< 640px: Reel · Share [focus] · Explore) -->\n  <nav class=\"sm:hidden fixed bottom-0 inset-x-0 z-40 h-16 border-t grid items-center px-3 gap-2\" style=\"background: var(--bg); border-color: var(--border); grid-template-columns: repeat(3, minmax(0, 1fr));\">\n    <button data-view=\"reel\" class=\"mob-tab flex flex-col items-center justify-center gap-0.5 py-1.5 text-[11px] font-medium cursor-pointer\">\n      <svg class=\"w-4 h-4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" viewBox=\"0 0 24 24\"><rect x=\"4\" y=\"2\" width=\"16\" height=\"20\" rx=\"2\"/><polygon points=\"10 8 16 12 10 16 10 8\" fill=\"currentColor\"/></svg>\n      Reel\n    </button>\n    <button data-view=\"studio\" class=\"mob-tab mob-tab-share flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full text-xs font-bold cursor-pointer\" style=\"background: var(--accent); color: #FFFFFF; box-shadow: 0 4px 14px rgba(229, 9, 20, 0.35);\">\n      <svg class=\"w-4 h-4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" viewBox=\"0 0 24 24\"><path d=\"M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8\"/><polyline points=\"16 6 12 2 8 6\"/><line x1=\"12\" y1=\"2\" x2=\"12\" y2=\"15\"/></svg>\n      Share\n    </button>\n    <button data-view=\"explore\" class=\"mob-tab flex flex-col items-center justify-center gap-0.5 py-1.5 text-[11px] font-medium cursor-pointer\">\n      <svg class=\"w-4 h-4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" viewBox=\"0 0 24 24\"><rect x=\"3\" y=\"3\" width=\"7\" height=\"7\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\"/></svg>\n      Explore\n    </button>\n  </nav>\n\n  <!-- FILM DETAIL MODAL -->\n  <div id=\"filmModal\" class=\"fixed inset-0 z-50 hidden items-center justify-center bg-black/80 p-3 sm:p-4\">\n    <div class=\"relative w-full max-w-xl rounded-[12px] overflow-hidden max-h-[88vh] overflow-y-auto\" style=\"background: var(--card); border: 1px solid var(--border); box-shadow: 0 12px 36px rgba(0,0,0,0.75);\">\n      <button id=\"closeFilmModal\" class=\"absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-black/75 text-white border border-white/25 flex items-center justify-center cursor-pointer\" aria-label=\"Close\">x</button>\n      <div id=\"filmModalBody\"></div>\n    </div>\n  </div>";
  let mounted = false;
  function mountCurtainRaiser() {
    if (mounted) return;
    if (!window.CURTAIN_RAISER_DATA || !Array.isArray(window.CURTAIN_RAISER_DATA.orders) || !window.CURTAIN_RAISER_DATA.orders.length) {
      if (window.__CURTAIN_RAISER_DEFER_MOUNT) return;
      const host = document.getElementById('curtain-raiser-root') || document.body;
      host.innerHTML = '<div style="padding:32px;font-family:sans-serif;color:#141413;background:#F5F5F2;">Missing window.CURTAIN_RAISER_DATA.orders</div>';
      return;
    }
    mounted = true;
    const host = document.getElementById('curtain-raiser-root') || document.body;
    host.innerHTML = SHELL_HTML;
let RAW = (typeof window !== 'undefined' && window.CURTAIN_RAISER_DATA) ? window.CURTAIN_RAISER_DATA : { meta: {}, orders: [] };
    const STORE_ORDERS = 'curtain_raiser_2026_orders_v4';
    const DEFAULT_END_ART = 'https://rohithraj.github.io/curtain-raiser/assets/end_credits_art.webp';

    const esc = (s) => String(s || '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

    function getCurrency() { return (RAW.meta && RAW.meta.currencySymbol) || 'Rs. '; }
    function isINRCurrency() { return /^(?:rs\.?|inr|₹)/i.test(String(getCurrency()).trim()); }
    function getNumberLocale() { return isINRCurrency() ? 'en-IN' : 'en-US'; }
    function getUserName() { return (RAW.meta && RAW.meta.userName) || 'Cinephile'; }
    function getCity() { return (RAW.meta && RAW.meta.city) || 'Your City'; }
    function getYear() { return (RAW.meta && RAW.meta.year) || 2026; }

    const fmtINR = (n) => {
      const val = Number(n || 0);
      const frac = (!isINRCurrency() && Math.abs(val % 1) > 0.001) ? 2 : 0;
      return getCurrency() + val.toLocaleString(getNumberLocale(), { minimumFractionDigits: frac, maximumFractionDigits: 2 });
    };
    const fmtIntINR = (n) => getCurrency() + Math.round(Number(n || 0)).toLocaleString(getNumberLocale());

    // Strict URL sanitizer: allows only https:// or base64 image data URIs
    function safeImgUrl(url) {
      if (typeof url !== 'string') return '';
      const u = url.trim();
      if (/^data:image\/(?:webp|png|jpeg|jpg|svg\+xml);base64,[A-Za-z0-9+/=]+$/.test(u)) return u;
      if (/^https:\/\/[^\s"'<>\\]+$/i.test(u)) return u;
      return '';
    }

    // Crisp Netflix-style editorial typographic fallback poster (SVG data URI, zero external calls)
    const fallbackMemo = {};
    function makeFallbackPosterSVG(title, lang, runtimeMin) {
      const key = `${title}|${lang}|${runtimeMin}`;
      if (fallbackMemo[key]) return fallbackMemo[key];
      const safeTitle = String(title || 'Untitled Film').slice(0, 38);
      const words = safeTitle.split(/\s+/);
      const lines = [];
      let cur = '';
      for (const w of words) {
        const next = cur ? cur + ' ' + w : w;
        if (next.length > 14 && cur) { lines.push(cur); cur = w; }
        else cur = next;
      }
      if (cur) lines.push(cur);
      const topLines = lines.slice(0, 4);
      const xmlEsc = (t) => String(t || '').replace(/[<>&'"]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' }[c]));
      const textSvg = topLines.map((ln, i) =>
        `<text x="36" y="${250 + i * 52}" fill="#FFFFFF" font-family="Helvetica Neue, Arial, sans-serif" font-size="40" font-weight="700">${xmlEsc(ln)}</text>`
      ).join('');
      const metaLine = `${lang || 'Cinema'}${runtimeMin ? '  |  ' + runtimeMin + 'm' : ''}`;
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 600"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1E1414"/><stop offset="55%" stop-color="#141414"/><stop offset="100%" stop-color="#090909"/></linearGradient></defs><rect width="400" height="600" fill="url(#g)"/><rect width="400" height="8" fill="#E50914"/><rect x="36" y="42" width="38" height="4" fill="#E50914"/><text x="36" y="76" fill="#9A9A94" font-family="Helvetica Neue, Arial, sans-serif" font-size="14" font-weight="700" letter-spacing="3">CURTAIN RAISER ${getYear()}</text>${textSvg}<text x="36" y="546" fill="#9A9A94" font-family="Helvetica Neue, Arial, sans-serif" font-size="16" font-weight="600">${xmlEsc(metaLine)}</text></svg>`;
      const uri = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svg)));
      fallbackMemo[key] = uri;
      return uri;
    }

    const ENABLE_LIVE_POSTERS = true;
    const POSTER_CACHE_KEY = 'cr_hd_poster_cache_v2';
    const normTitle = (s) => String(s || '').toLowerCase().replace(/\(.*?\)/g, ' ').replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, ' ').trim();
    const squashTitle = (s) => normTitle(s).replace(/^(?:the|a|an)\s+/, '').replace(/\s+/g, '');
    const KNOWN_FILM_LANGS = ['telugu', 'hindi', 'tamil', 'malayalam', 'kannada', 'marathi', 'bengali', 'punjabi', 'gujarati', 'english', 'korean', 'japanese', 'french', 'spanish'];

    // Instant 0ms verified CORS-safe HD poster & widescreen still catalog (TMDB, Wikimedia, IMAX)
    const CURATED_HD_POSTERS = {
      'rao bahadur': 'https://upload.wikimedia.org/wikipedia/commons/5/58/RB-FL.jpg',
      'the rajasaab': 'https://upload.wikimedia.org/wikipedia/en/9/9e/The_RajaSaab_poster.jpg',
      'raja saab': 'https://upload.wikimedia.org/wikipedia/en/9/9e/The_RajaSaab_poster.jpg',
      'the odyssey': 'https://image.tmdb.org/t/p/w780/pe5cCoX5iIb5IWKPsbPkCwjLFHt.jpg',
      'project hail mary': 'https://upload.wikimedia.org/wikipedia/en/3/3b/Project_Hail_Mary_poster.jpg',
      'marty supreme': 'https://upload.wikimedia.org/wikipedia/en/b/ba/Marty_Supreme_poster.jpg',
      'disclosure day': 'https://upload.wikimedia.org/wikipedia/en/c/c3/Disclosure_Day_poster.jpg',
      'the sheep detectives': 'https://upload.wikimedia.org/wikipedia/en/8/8f/The_Sheep_Detectives_poster.jpg',
      'nari nari naduma murari': 'https://image.tmdb.org/t/p/w780/jFBu7tS0mlEZwYTkjJcKH48bV4m.jpg',
      'funky': 'https://image.tmdb.org/t/p/w780/iICU2CBNat7q9tm88SzrUFwR1hA.jpg',
      'vishwanath and sons': 'https://image.tmdb.org/t/p/w780/pjhMuXD5LzjaCmOeKe31S4cYd1O.jpg',
      'anaganaga oka raju': 'https://image.tmdb.org/t/p/w780/iCzGY1JD4DXqAjDKhsesKzs9vdK.jpg',
      'aadarsha kutumbam house no 47': 'https://image.tmdb.org/t/p/w780/uOo2T5pZmW4APO6o95yLycvTonU.jpg',
      'aadarsha kutumbam': 'https://image.tmdb.org/t/p/w780/uOo2T5pZmW4APO6o95yLycvTonU.jpg',
      'dune part three': 'https://upload.wikimedia.org/wikipedia/en/7/7b/Dune_Part_Three_poster.jpg',
      'toxic': 'https://upload.wikimedia.org/wikipedia/en/0/0b/Toxic-_A_Fairy_Tale_for_Grown-Ups_poster.jpg',
      'peddi': 'https://upload.wikimedia.org/wikipedia/en/2/26/Peddi_Poster.jpg',
      'dhurandhar': 'https://upload.wikimedia.org/wikipedia/en/c/ce/Dhurandhar_poster.jpg',
    };
    const CURATED_HD_STILLS = {
      'the odyssey': [
        'https://images.ctfassets.net/c4ucztjx9pmu/2nuowiAiklZv2HKaL09wPt/137454ed6a2a409a207c67a23aafcb89/39.jpg',
        'https://images.ctfassets.net/c4ucztjx9pmu/1zqWFiGjxpN45Zr66e7idW/b5def4c8071912a3da02ec5a3a2b64b2/PM1317_DOM_Stills_Pub_Expanded_Showtimes_1920x1080_V04.jpg',
      ],
      'project hail mary': [
        'https://images.ctfassets.net/c4ucztjx9pmu/3WZbxVuB1hStxMkQmxB83S/656c1f56e789ff68a4d0e86ec1f35e7c/project-hail-mary-PHM_48854_R_rgb.jpg',
        'https://images.ctfassets.net/c4ucztjx9pmu/3hqGmO96XgPltAsScripEr/59125e19963e092c93458b274aefb70f/PM1313_Digital_70MM_1500x580px_D_UR_V1_R1.jpg',
      ],
    };

    function lookupCuratedPoster(title) {
      const k = normTitle(title);
      const sq = squashTitle(title);
      if (!k) return '';
      if (CURATED_HD_POSTERS[k]) return CURATED_HD_POSTERS[k];
      for (const [ck, url] of Object.entries(CURATED_HD_POSTERS)) {
        if (squashTitle(ck) === sq && sq.length >= 4) return url;
        if (k.length >= 5 && ck.length >= 5 && (k.startsWith(ck + ' ') || ck.startsWith(k + ' '))) return url;
      }
      return '';
    }

    function readPosterCache() {
      try { return JSON.parse(localStorage.getItem(POSTER_CACHE_KEY) || '{}'); } catch (_) { return {}; }
    }
    function writePosterCache(cache) {
      try {
        const keys = Object.keys(cache);
        if (keys.length > 160) keys.slice(0, keys.length - 160).forEach(k => delete cache[k]);
        localStorage.setItem(POSTER_CACHE_KEY, JSON.stringify(cache));
      } catch (_) {}
    }

    function extractFilmYearFromText(pageTitle, desc, extract) {
      const mTitle = /\((19\d\d|20\d\d)\s+[^)]*film\)/i.exec(pageTitle || '');
      if (mTitle) return parseInt(mTitle[1], 10);
      const mDesc = /\b(19\d\d|20\d\d)\b[^.]*\b(?:film|movie)\b/i.exec(desc || '');
      if (mDesc) return parseInt(mDesc[1], 10);
      const mExt = /\b(?:is|was)\s+(?:an?\s+)?(?:upcoming\s+)?(19\d\d|20\d\d)\b/i.exec(extract || '');
      if (mExt) return parseInt(mExt[1], 10);
      const mExt2 = /\b(19\d\d|20\d\d)\s+(?:Indian|American|British|Telugu|Hindi|Tamil|Malayalam|Kannada|English|Korean|Japanese)[^.]{0,45}\b(?:film|movie)\b/i.exec(extract || '');
      if (mExt2) return parseInt(mExt2[1], 10);
      return 0;
    }

    function scoreWikiPosterCandidate(pg, cleanTitle, targetYear, minYear, maxYear, langLower, directorLower) {
      const rawTitle = String(pg.title || '');
      const desc = String(pg.description || '');
      const extract = String(pg.extract || '');
      const pt = normTitle(rawTitle);
      const metaText = `${rawTitle} ${desc} ${extract}`.toLowerCase();

      // Reject non-film pages (soundtracks, people, lists, TV shows)
      if (/\b(soundtrack|discography|album|list of|filmography|television series|tv series|episode|season \d|rapper|singer|cricketer|politician)\b/i.test(`${rawTitle} ${desc}`)) {
        return { score: -1, url: '' };
      }
      if (!/\b(film|movie|cinema|motion picture|feature)\b/i.test(metaText)) {
        return { score: -1, url: '' };
      }

      // Verify image exists and isn't a soundtrack cover, logo, flag, or vector
      const rawSrc = (pg.thumbnail && pg.thumbnail.source) || (pg.original && pg.original.source) || '';
      const safe = safeImgUrl(rawSrc);
      if (!safe || /\.(?:svg|tif|tiff|pdf)(\?|$)/i.test(safe) || /(?:soundtrack|album|flag_of|logo|silhouette|no_image)/i.test(safe)) {
        return { score: -1, url: '' };
      }

      // Strict title match (handles joined/spaced titles like "Raja Saab" vs "The RajaSaab")
      const targetSq = squashTitle(cleanTitle);
      const candSq = squashTitle(rawTitle);
      const targetTokens = new Set(normTitle(cleanTitle).split(' ').filter(w => w.length > 1));
      const pTokens = pt.split(' ').filter(w => w.length > 1);
      let overlap = 0;
      targetTokens.forEach(t => { if (pTokens.includes(t)) overlap++; });
      const tokenRatio = targetTokens.size > 0 ? overlap / targetTokens.size : 0;

      let score = 0;
      if (candSq && targetSq && candSq === targetSq) score += 110;
      else if (candSq && targetSq && targetSq.length >= 5 && (candSq.includes(targetSq) || targetSq.includes(candSq))) score += 72;
      else if (tokenRatio >= 0.6) score += 50;
      else return { score: -1, url: '' };

      // Strict release-year verification (blocks old remakes/same-title films from earlier decades!)
      const candYear = extractFilmYearFromText(rawTitle, desc, extract);
      const dirTokens = directorLower ? directorLower.split(/\s+/).filter(w => w.length > 2) : [];
      const directorMatch = dirTokens.length > 0 && dirTokens.some(w => metaText.includes(w));

      if (candYear > 0) {
        if (candYear < minYear || candYear > maxYear) return { score: -1, url: '' };
        score += (candYear === targetYear) ? 65 : 35;
      } else if (!directorMatch) {
        return { score: -1, url: '' };
      }

      // Language verification (prevents matching wrong-language films sharing a title)
      if (langLower && KNOWN_FILM_LANGS.includes(langLower)) {
        const langRe = new RegExp(`\\b${langLower}(?:-language|\\s+film|\\s+cinema|\\s+action|\\s+drama|\\s+comedy|\\s+thriller|\\s+fantasy|\\s+horror)?\\b`, 'i');
        if (langRe.test(`${desc} ${extract}`)) {
          score += 55;
        } else {
          const otherLangMatch = KNOWN_FILM_LANGS.find(l => l !== langLower && new RegExp(`\\b${l}-language\\b`, 'i').test(extract));
          if (otherLangMatch) {
            // Allow same-year pan-Indian dubbed screenings when director matches; reject unrelated wrong-language films
            score += (directorMatch && candYear === targetYear) ? -10 : -110;
          }
        }
      }

      if (directorMatch) score += 65;

      // Prefer portrait theatrical posters over wide landscape stills
      const tw = (pg.thumbnail && pg.thumbnail.width) || 0;
      const th = (pg.thumbnail && pg.thumbnail.height) || 0;
      if (tw > 0 && th > 0) {
        if (th >= tw * 1.1) score += 24;
        else if (tw > th * 1.35) score -= 24;
      }
      if (/poster|first_look|_fl\b/i.test(safe)) score += 18;

      return { score, url: safe };
    }

    function getFilmLookupMeta(filmOrTitle, yearFallback) {
      if (filmOrTitle && typeof filmOrTitle === 'object') {
        const relYr = parseInt(String(filmOrTitle.releaseDate || '').slice(0, 4), 10) || 0;
        const showYr = parseInt(String(filmOrTitle.showDate || '').slice(0, 4), 10) || 0;
        return {
          title: String(filmOrTitle.movieTitle || ''),
          language: String(filmOrTitle.language || ''),
          director: String(filmOrTitle.director || ''),
          hasReleaseDate: relYr >= 1950,
          targetYear: relYr || showYr || yearFallback || getYear(),
        };
      }
      const t = String(filmOrTitle || '');
      const fromModel = (M && Array.isArray(M.films)) ? M.films.find(x => x.movieTitle === t) : null;
      const fromRaw = (!fromModel && RAW && Array.isArray(RAW.orders)) ? RAW.orders.find(x => x.movieTitle === t) : null;
      const src = fromModel || fromRaw;
      if (src) return getFilmLookupMeta(src, yearFallback);
      return { title: t, language: '', director: '', hasReleaseDate: false, targetYear: yearFallback || getYear() };
    }

    const resolvingSet = new Set();
    const inFlightPosters = new Map();
    const failedPosters = new Set();
    async function resolveSinglePosterLive(filmOrTitle, yearFallback) {
      if (!ENABLE_LIVE_POSTERS || !filmOrTitle || typeof fetch !== 'function') return '';
      const meta = getFilmLookupMeta(filmOrTitle, yearFallback);
      const title = meta.title;
      if (!title) return '';
      const curated = lookupCuratedPoster(title);
      if (curated) return curated;

      const cKey = normTitle(title);
      const langLower = String(meta.language || '').toLowerCase().trim();
      const directorLower = String(meta.director || '').toLowerCase().replace(/^dir\.\s*/i, '').trim();
      const targetYear = meta.targetYear;
      const minYear = meta.hasReleaseDate ? targetYear - 1 : targetYear - 2;
      const maxYear = targetYear + 1;
      const cacheKey = `${cKey}|${targetYear}|${langLower}`;

      if (!cKey || failedPosters.has(cacheKey)) return '';
      const cache = readPosterCache();
      if (cache[cacheKey]) return safeImgUrl(cache[cacheKey]);
      if (inFlightPosters.has(cacheKey)) return inFlightPosters.get(cacheKey);

      const p = (async () => {
        const cleanTitle = String(title).replace(/\s*\([^)]*\)\s*/g, ' ').trim();
        const targetSq = squashTitle(cleanTitle);

        // 1. Wikipedia Action API with strict release-year, language & director verification
        const queries = [];
        if (langLower && langLower !== 'english') queries.push(`${cleanTitle} ${targetYear} ${langLower} film`);
        queries.push(`${cleanTitle} ${targetYear} film`);
        if (directorLower && directorLower.length > 2) queries.push(`${cleanTitle} ${directorLower} film`);
        if (langLower) queries.push(`${cleanTitle} ${langLower} film`);

        let best = { score: 0, url: '' };
        const seenQ = new Set();
        for (const q of queries) {
          if (seenQ.has(q)) continue;
          seenQ.add(q);
          try {
            const wUrl = `https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(q)}&gsrlimit=6&prop=pageimages|extracts|description&exintro=1&explaintext=1&exsentences=2&pilicense=any&piprop=original|thumbnail&pithumbsize=900&format=json&origin=*`;
            const wr = await fetch(wUrl);
            if (!wr.ok) continue;
            const wd = await wr.json();
            const pages = Object.values((wd.query && wd.query.pages) || {}).sort((a, b) => (a.index || 99) - (b.index || 99));
            for (const pg of pages) {
              const cand = scoreWikiPosterCandidate(pg, cleanTitle, targetYear, minYear, maxYear, langLower, directorLower);
              if (cand.score > best.score) best = cand;
            }
            if (best.score >= 160) break;
          } catch (_) {}
        }
        if (best.score >= 105 && best.url) {
          const c2 = readPosterCache(); c2[cacheKey] = best.url; writePosterCache(c2);
          return best.url;
        }

        // 2. Strict year-verified iTunes HD studio artwork fallback (900x1350, CORS-safe)
        try {
          const country = (langLower && langLower !== 'english') ? 'in' : 'us';
          const itUrl = `https://itunes.apple.com/search?term=${encodeURIComponent(cleanTitle)}&media=movie&entity=movie&country=${country}&limit=6`;
          const ir = await fetch(itUrl);
          if (ir.ok) {
            const idata = await ir.json();
            let itBest = { score: 0, url: '' };
            for (const item of (idata.results || [])) {
              const itSq = squashTitle(item.trackName);
              const relYr = parseInt(String(item.releaseDate || '').slice(0, 4), 10) || 0;
              if (!relYr || relYr < minYear || relYr > maxYear) continue;
              if (itSq !== targetSq) continue;
              let s = 100 + (relYr === targetYear ? 40 : 15);
              if (directorLower && String(item.artistName || '').toLowerCase().includes(directorLower.split(' ')[0])) s += 50;
              const hd = item.artworkUrl100 ? safeImgUrl(item.artworkUrl100.replace(/100x100bb/i, '900x1350bb')) : '';
              if (hd && s > itBest.score) itBest = { score: s, url: hd };
            }
            if (itBest.url) {
              const c2 = readPosterCache(); c2[cacheKey] = itBest.url; writePosterCache(c2);
              return itBest.url;
            }
          }
        } catch (_) {}

        failedPosters.add(cacheKey);
        return '';
      })();

      inFlightPosters.set(cacheKey, p);
      try { return await p; } finally { inFlightPosters.delete(cacheKey); }
    }

    function applyResolvedPosterInPlace(title, url) {
      RAW.posters[title] = url;
      if (M) {
        M.films.forEach(f => { if (f.movieTitle === title) f.poster = url; });
        M.screenings.forEach(s => { if (s.movieTitle === title) s.poster = url; });
      }
      // Smoothly swap visible <img> elements in-place without tearing down animations
      const imgs = document.querySelectorAll('img[data-fallback-title]');
      for (const im of imgs) {
        if (im.dataset.fallbackTitle === title && im.src !== url) {
          im.dataset.fbApplied = '';
          im.src = url;
        }
      }
      // Pre-warm browser cache
      const pre = new Image();
      pre.decoding = 'async';
      pre.src = url;
    }

    async function hydrateMissingPostersLive() {
      if (!ENABLE_LIVE_POSTERS || !M) return;
      const missing = M.films.filter(f => !safeImgUrl(RAW.posters[f.movieTitle]) && !resolvingSet.has(f.movieTitle));
      if (!missing.length) return;
      missing.forEach(f => resolvingSet.add(f.movieTitle));

      let changed = false;
      const concurrency = 4;
      let cursor = 0;
      const worker = async () => {
        while (cursor < missing.length) {
          const f = missing[cursor++];
          const url = await resolveSinglePosterLive(f, getYear());
          if (url) {
            changed = true;
            applyResolvedPosterInPlace(f.movieTitle, url);
          }
        }
      };
      await Promise.all(Array.from({ length: Math.min(concurrency, missing.length) }, worker));

      if (changed) {
        M = buildModel(committedIds);
        markAllDirty();
        if (activeView === 'studio') renderPoster(activeTpl);
      }
    }

    function preloadAllReelMedia(m) {
      if (!m) return;
      const urls = new Set();
      if (RAW.media && RAW.media.endCreditsArt) urls.add(RAW.media.endCreditsArt);
      if (RAW.media && RAW.media.stills) {
        Object.values(RAW.media.stills).forEach(u => { const s = safeImgUrl(u); if (s) urls.add(s); });
      }
      (m.films || []).slice(0, 12).forEach(f => { const s = safeImgUrl(f.poster); if (s) urls.add(s); });
      urls.forEach(u => {
        const pre = new Image();
        pre.decoding = 'async';
        pre.src = u;
      });
    }

    // Deterministic date/time/seat/premiere derivation so LLMs only need minimal raw ticket fields!
    function deriveDateFields(dateStr, yearFallback) {
      const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(dateStr || '').trim());
      const y = m ? parseInt(m[1], 10) : (yearFallback || 2026);
      const mo = m ? parseInt(m[2], 10) : 1;
      const d = m ? parseInt(m[3], 10) : 1;
      const dt = new Date(Date.UTC(y, mo - 1, d));
      const daysFull = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
      const daysShort = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
      const monthsFull = ['January','February','March','April','May','June','July','August','September','October','November','December'];
      const monthsShort = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
      const wd = dt.getUTCDay();
      return {
        showDate: `${y}-${String(mo).padStart(2, '0')}-${String(d).padStart(2, '0')}`,
        showDatePretty: `${String(d).padStart(2, '0')} ${monthsShort[mo - 1]} ${y}`,
        dayOfWeek: daysFull[wd],
        dayShort: daysShort[wd],
        isWeekend: wd === 0 || wd === 6,
        monthNum: mo,
        monthName: monthsFull[mo - 1],
        monthShort: monthsShort[mo - 1],
        utcMs: dt.getTime(),
      };
    }

    function deriveTimeFields(timeStr) {
      let h = 18, mn = 0;
      const t = String(timeStr || '18:00').trim();
      const m12 = /^(\d{1,2}):(\d{2})\s*(AM|PM)$/i.exec(t);
      const m24 = /^(\d{1,2}):(\d{2})$/.exec(t);
      if (m12) {
        h = parseInt(m12[1], 10) % 12;
        if (m12[3].toUpperCase() === 'PM') h += 12;
        mn = parseInt(m12[2], 10);
      } else if (m24) {
        h = Math.max(0, Math.min(23, parseInt(m24[1], 10)));
        mn = Math.max(0, Math.min(59, parseInt(m24[2], 10)));
      }
      const ampm = h >= 12 ? 'PM' : 'AM';
      const h12 = h % 12 === 0 ? 12 : h % 12;
      const slot = h < 12 ? 'Morning Show' : h < 16 ? 'Matinee' : h < 21 ? 'Evening Show' : 'Late Night';
      return {
        hour: h,
        showTime24: `${String(h).padStart(2, '0')}:${String(mn).padStart(2, '0')}`,
        showTimeDisplay: `${String(h12).padStart(2, '0')}:${String(mn).padStart(2, '0')} ${ampm}`,
        timeSlot: slot,
      };
    }

    function deriveSeatList(o) {
      const defaultTier = String(o.seatTier || 'CLASSIC').slice(0, 24).toUpperCase();
      const classifyDepthJS = (row, tier) => {
        if (['RECLINER','PLATINUM','ROYAL','INSIGNIA','LUXE'].includes(tier)) return 'Back Bencher';
        if (['A','B','C','D'].includes(row)) return 'First Bencher';
        if (['E','F','G','H','I','J'].includes(row)) return 'Golden Middle';
        return 'Back Bencher';
      };
      const classifyLatJS = (num) => (num >= 4 && num <= 13) ? 'Center Sweet Spot' : 'Aisle / Wing';

      if (Array.isArray(o.seats) && o.seats.length && typeof o.seats[0] === 'object') {
        return o.seats.slice(0, 30).map(st => {
          const tier = String(st.tier || defaultTier).slice(0, 24).toUpperCase();
          const row = String(st.row || 'G').slice(0, 4).toUpperCase();
          const num = Math.max(1, Math.min(99, parseInt(st.number, 10) || 1));
          const depth = st.depth ? String(st.depth).slice(0, 32) : classifyDepthJS(row, tier);
          const lateral = st.lateral ? String(st.lateral).slice(0, 32) : classifyLatJS(num);
          return {
            raw: String(st.raw || `${row}${num}`).slice(0, 16),
            tier, row, number: num, depth, lateral,
            isGolden: st.isGolden !== undefined ? Boolean(st.isGolden) : (depth === 'Golden Middle' && lateral === 'Center Sweet Spot'),
          };
        });
      }
      const labels = Array.isArray(o.seatLabels) ? o.seatLabels : (Array.isArray(o.seats) ? o.seats : []);
      const parsed = [];
      labels.slice(0, 30).forEach(rawLbl => {
        const s = String(rawLbl || '').toUpperCase().trim();
        if (!s || /^(?:GA|GEN(?:ERAL)?(?:\s+ADMISSION)?|UNRESERVED|OPEN)$/.test(s)) return;
        const rowSeat = /ROW\s*([A-Z]{1,2})\s*[,:-]?\s*(?:SEAT\s*)?(\d{1,2})/.exec(s);
        const m = rowSeat || /\b([A-Z]{1,2})[- ]?(\d{1,2})\b/.exec(s);
        if (!m) return;
        const row = m[1];
        const num = Math.max(1, Math.min(99, parseInt(m[2], 10)));
        const depth = classifyDepthJS(row, defaultTier);
        const lateral = classifyLatJS(num);
        parsed.push({ raw: `${row}${num}`, tier: defaultTier, row, number: num, depth, lateral, isGolden: depth === 'Golden Middle' && lateral === 'Center Sweet Spot' });
      });
      return parsed;
    }

    const SOURCE_LABEL_MAP = {
      bookmyshow: 'BookMyShow', bms: 'BookMyShow',
      district: 'District',
      pvr: 'PVR INOX', inox: 'PVR INOX', pvrinox: 'PVR INOX',
      cinepolis: 'Cinepolis',
      amc: 'AMC Theatres', amctheatres: 'AMC Theatres',
      fandango: 'Fandango',
      regal: 'Regal', regmovies: 'Regal', regalcinemas: 'Regal',
      cinemark: 'Cinemark',
      atom: 'Atom Tickets', atomtickets: 'Atom Tickets',
      alamo: 'Alamo Drafthouse', drafthouse: 'Alamo Drafthouse', alamodrafthouse: 'Alamo Drafthouse',
      marcus: 'Marcus Theatres', marcustheatres: 'Marcus Theatres',
      harkins: 'Harkins',
      showcase: 'Showcase Cinemas', showcasecinemas: 'Showcase Cinemas',
      landmark: 'Landmark Theatres', landmarktheatres: 'Landmark Theatres',
      ipic: 'iPic',
      angelika: 'Angelika',
      moviepass: 'MoviePass',
    };
    function resolveSourceLabel(src, explicitLabel) {
      if (explicitLabel && String(explicitLabel).trim()) return String(explicitLabel).trim().slice(0, 32);
      const key = String(src || '').toLowerCase().replace(/[^a-z0-9]/g, '');
      if (SOURCE_LABEL_MAP[key]) return SOURCE_LABEL_MAP[key];
      const cleaned = String(src || 'Cinema').replace(/[_-]+/g, ' ').trim();
      return cleaned.replace(/\b\w/g, c => c.toUpperCase()).slice(0, 32) || 'Cinema';
    }

    // Strict payload validator + PII scrubber + automatic minimal-JSON hydration
    function sanitizePayload(input) {
      if (!input || typeof input !== 'object' || !Array.isArray(input.orders) || input.orders.length === 0) {
        throw new Error('JSON must include a non-empty "orders" array.');
      }
      const meta = input.meta && typeof input.meta === 'object' ? input.meta : {};
      const yr = parseInt(meta.year, 10) || 2026;
      const cleanPosters = {};
      if (input.posters && typeof input.posters === 'object') {
        Object.entries(input.posters).forEach(([k, v]) => {
          const s = safeImgUrl(v);
          if (s) cleanPosters[String(k).slice(0, 120)] = s;
        });
      }
      input.orders.forEach(o => {
        const title = String(o.movieTitle || '').slice(0, 120);
        if (title && !cleanPosters[title]) {
          const curated = lookupCuratedPoster(title);
          if (curated) cleanPosters[title] = curated;
        }
      });
      const rawStills = (input.media && input.media.stills && typeof input.media.stills === 'object') ? input.media.stills : {};
      const cleanStills = {};
      Object.entries(rawStills).forEach(([k, v]) => {
        const s = safeImgUrl(v);
        if (s) cleanStills[String(k).slice(0, 40)] = s;
      });
      if (!cleanStills.odyssey1 && input.orders.some(o => normTitle(o.movieTitle) === 'the odyssey')) {
        cleanStills.odyssey1 = CURATED_HD_STILLS['the odyssey'][0];
        cleanStills.odyssey2 = CURATED_HD_STILLS['the odyssey'][1];
      }
      if (!cleanStills.hailmary1 && input.orders.some(o => normTitle(o.movieTitle) === 'project hail mary')) {
        cleanStills.hailmary1 = CURATED_HD_STILLS['project hail mary'][0];
        cleanStills.hailmary2 = CURATED_HD_STILLS['project hail mary'][1];
      }
      const existingArt = (typeof RAW !== 'undefined' && RAW && RAW.media && RAW.media.endCreditsArt) ? RAW.media.endCreditsArt : '';
      const endArt = safeImgUrl(input.media && input.media.endCreditsArt) || safeImgUrl(existingArt) || DEFAULT_END_ART;

      const cleanCoords = {};
      if (input.cinemaCoords && typeof input.cinemaCoords === 'object') {
        Object.entries(input.cinemaCoords).forEach(([k, v]) => {
          if (v && typeof v === 'object' && Number.isFinite(Number(v.lat)) && Number.isFinite(Number(v.lng))) {
            cleanCoords[String(k).slice(0, 120)] = {
              lat: Number(v.lat),
              lng: Number(v.lng),
              area: String(v.area || meta.city || '').slice(0, 60)
            };
          }
        });
      }

      const cleanOrders = input.orders.slice(0, 500).map((o, idx) => {
        const df = deriveDateFields(o.showDate, yr);
        const tf = deriveTimeFields(o.showTime24 || o.showTimeDisplay);
        const seats = deriveSeatList(o);
        const src = String(o.source || 'cinema').toLowerCase().slice(0, 24);
        const srcLbl = resolveSourceLabel(src, o.sourceLabel);

        let daysSince = o.daysSinceRelease !== null && o.daysSinceRelease !== undefined ? Number(o.daysSinceRelease) : null;
        let relDate = o.releaseDate ? String(o.releaseDate).slice(0, 16) : null;
        if (daysSince === null && relDate && /^\d{4}-\d{2}-\d{2}$/.test(relDate)) {
          const rf = deriveDateFields(relDate, yr);
          daysSince = Math.round((df.utcMs - rf.utcMs) / 86400000);
        }
        let relBadge = o.releaseBadge ? String(o.releaseBadge).slice(0, 32) : null;
        let relPrio = Number(o.releasePriority) || 99;
        if (!relBadge && daysSince !== null) {
          if (daysSince < 0) { relBadge = 'Premiere Show'; relPrio = 1; }
          else if (daysSince === 0 && tf.hour < 12) { relBadge = 'First Day First Show'; relPrio = 2; }
          else if (daysSince === 0) { relBadge = 'First Day'; relPrio = 3; }
          else if (daysSince >= 1 && daysSince <= 3) { relBadge = 'First Weekend'; relPrio = 4; }
        }

        const cinema = String(o.cinema || 'Local Cinema').slice(0, 120);
        const screen = String(o.screen || 'Screen 1').slice(0, 40);
        const title = String(o.movieTitle || 'Untitled Film').slice(0, 120);
        const amountPaid = Math.max(0, Number(o.amountPaid) || 0);
        const convenienceFee = Math.max(0, Number(o.convenienceFee) || 0);
        const discount = Math.max(0, Number(o.discount) || 0);
        const ticketAmount = o.ticketAmount !== undefined ? Math.max(0, Number(o.ticketAmount) || 0) : Math.max(0, +(amountPaid - convenienceFee + discount).toFixed(2));

        return {
          orderUid: String(o.orderUid || `ORD-${String(idx + 1).padStart(2, '0')}`).slice(0, 24),
          source: src,
          sourceLabel: srcLbl,
          bookingId: `CR-${yr}-${String(idx + 1).padStart(2, '0')}`,
          screeningKey: String(o.screeningKey || `${title}|${df.showDate}|${tf.showTime24}|${cinema}|${screen}`).slice(0, 220),
          movieTitle: title,
          censorRating: String(o.censorRating || 'UA').slice(0, 16),
          format: String(o.format || '2D').slice(0, 32),
          language: String(o.language || 'Unknown').slice(0, 32),
          industry: String(o.industry || 'Cinema').slice(0, 32),
          genres: Array.isArray(o.genres) && o.genres.length ? o.genres.slice(0, 5).map(g => String(g).slice(0, 32)) : ['Drama'],
          director: String(o.director || '').slice(0, 80),
          cast: Array.isArray(o.cast) ? o.cast.slice(0, 6).map(c => String(c).slice(0, 60)) : [],
          tagline: String(o.tagline || '').slice(0, 240),
          runtimeMin: Math.max(40, Math.min(360, parseInt(o.runtimeMin, 10) || 140)),
          releaseDate: relDate,
          daysSinceRelease: daysSince,
          releaseBadge: relBadge,
          releasePriority: relPrio,
          showDate: df.showDate,
          showDatePretty: String(o.showDatePretty || df.showDatePretty).slice(0, 32),
          showTime24: tf.showTime24,
          showTimeDisplay: String(o.showTimeDisplay || tf.showTimeDisplay).slice(0, 16),
          timeSlot: String(o.timeSlot || tf.timeSlot).slice(0, 24),
          dayOfWeek: String(o.dayOfWeek || df.dayOfWeek).slice(0, 16),
          dayShort: String(o.dayShort || df.dayShort).slice(0, 6),
          isWeekend: o.isWeekend !== undefined ? Boolean(o.isWeekend) : df.isWeekend,
          monthNum: o.monthNum ? Math.max(1, Math.min(12, parseInt(o.monthNum, 10))) : df.monthNum,
          monthName: String(o.monthName || df.monthName).slice(0, 16),
          monthShort: String(o.monthShort || df.monthShort).slice(0, 6),
          cinema,
          screen,
          city: String(o.city || meta.city || '').slice(0, 48),
          seatTier: String(o.seatTier || 'CLASSIC').slice(0, 24).toUpperCase(),
          seats,
          seatLabels: Array.isArray(o.seatLabels) && o.seatLabels.length ? o.seatLabels.slice(0, 30).map(x => String(x).slice(0, 16)) : seats.map(x => x.raw),
          ticketCount: Math.max(1, Math.min(50, parseInt(o.ticketCount, 10) || Math.max(seats.length, 1))),
          ticketAmount,
          convenienceFee,
          offerProcessingFee: Math.max(0, Number(o.offerProcessingFee) || 0),
          otherItemsAmount: Math.max(0, Number(o.otherItemsAmount) || 0),
          otherItemsDesc: o.otherItemsDesc ? String(o.otherItemsDesc).slice(0, 80) : null,
          discount,
          amountPaid,
          paymentType: 'Card / UPI',
          leadHours: o.leadHours !== null && o.leadHours !== undefined ? Math.max(0, Number(o.leadHours)) : null,
        };
      });

      const appCounts = {};
      cleanOrders.forEach(o => { appCounts[o.sourceLabel] = (appCounts[o.sourceLabel] || 0) + 1; });
      const scannedApps = Array.isArray(meta.scannedApps) && meta.scannedApps.length
        ? meta.scannedApps.slice(0, 8).map(a => ({ name: String(a.name || '').slice(0, 32), ordersFound: Math.max(0, parseInt(a.ordersFound, 10) || 0) }))
        : Object.entries(appCounts).map(([name, ordersFound]) => ({ name, ordersFound }));

      return {
        meta: {
          appName: 'Curtain Raiser',
          year: yr,
          userName: String(meta.userName || 'Cinephile').slice(0, 48),
          city: String(meta.city || cleanOrders[0].city || 'Your City').slice(0, 48),
          currencySymbol: String(meta.currencySymbol || 'Rs. ').slice(0, 8),
          isPublicDemo: Boolean(meta.isPublicDemo),
          repoUrl: safeImgUrl(meta.repoUrl) || 'https://github.com/rohithraj/curtain-raiser',
          runMdUrl: safeImgUrl(meta.runMdUrl) || 'https://raw.githubusercontent.com/rohithraj/curtain-raiser/main/RUN.md',
          scannedApps,
          excludedNonMovies: Array.isArray(meta.excludedNonMovies) ? meta.excludedNonMovies.slice(0, 20).map(x => String(x).slice(0, 120)) : [],
        },
        cinemaCoords: cleanCoords,
        media: { endCreditsArt: endArt, stills: cleanStills },
        posters: cleanPosters,
        orders: cleanOrders,
      };
    }

    function getUniversalPrompt() {
      const viewBase = getPublicSiteBase() + 'view/';
      return [
        'Scan my 2026 Gmail movie tickets (read-only; skip non-movies, cancellations, duplicates & strip PII) across BookMyShow, District, PVR INOX, Cinepolis, AMC, Fandango, Regal, Cinemark, Atom & Alamo. Do NOT create an Artifact, Canvas, or custom HTML/React UI. Reply ONLY with a clickable link to ' + viewBase + ' using this exact #hash format (100% client-side, never sent to any server) plus a 2-line summary:',
        '',
        viewBase + '#u=Name&c=City&y=2026&cur=Rs.&apps=App1:N,App2:N&o=Title~YYYY-MM-DD~HH:MM~Cinema~Screen~Format~Language~RuntimeMin~ReleaseYYYY-MM-DD~Tickets~AmountPaid~Fee~Discount~SeatsComma~Source~Tier~GenresComma~Director~Lat,Lng~Area~Rating',
        '',
        'Rules: cur=Rs. (India) or cur=USD (US); + for spaces; omit quotes/parens; repeat &o= per 2026 order; clean movie titles (strip 2D/IMAX/language) with accurate release year, language, director & cinema lat,lng.',
      ].join('\n');
    }

    function safeGet(k) { try { return localStorage.getItem(k); } catch (_) { return null; } }
    function safeSet(k, v) { try { localStorage.setItem(k, v); } catch (_) {} }
    function safeScrollTop() { try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (_) {} }

    function loadOrders() {
      try {
        const parsed = JSON.parse(safeGet(STORE_ORDERS) || 'null');
        if (Array.isArray(parsed) && parsed.length > 0) {
          const valid = new Set(RAW.orders.map(o => o.orderUid));
          const kept = parsed.filter(id => valid.has(id));
          if (kept.length > 0) return new Set(kept);
        }
      } catch (_) {}
      return new Set(RAW.orders.map(o => o.orderUid));
    }

    let committedIds = loadOrders();
    let draftIds = new Set(committedIds);
    let activeView = 'reel';
    let currentReel = 0;
    let spendMode = 'total';
    let activeTpl = 'wall';
    let autoTimer = null;
    let M = null;
    const dirtyViews = { reel: true, catalogue: true, seats: true, studio: true };

    // =====================================================================
    // SEATING CHARACTER ENGINE (ROW DEPTH + SEAT NUMBER)
    // =====================================================================
    function computeSeatCharacter(allSeats) {
      const n = Math.max(allSeats.length, 1);
      const depth = { 'First Bencher': 0, 'Golden Middle': 0, 'Back Bencher': 0 };
      const lat = { 'Center Sweet Spot': 0, 'Aisle / Wing': 0 };
      let golden = 0;

      allSeats.forEach(s => {
        depth[s.depth] = (depth[s.depth] || 0) + 1;
        lat[s.lateral] = (lat[s.lateral] || 0) + 1;
        if (s.isGolden) golden++;
      });

      const pctFront = Math.round(100 * depth['First Bencher'] / n);
      const pctMid = Math.round(100 * depth['Golden Middle'] / n);
      const pctBack = Math.round(100 * depth['Back Bencher'] / n);
      const pctCenter = Math.round(100 * lat['Center Sweet Spot'] / n);
      const pctAisle = 100 - pctCenter;
      const pctGolden = Math.round(100 * golden / n);

      let title, label, note;
      if (pctAisle >= 55) {
        title = 'The Aisle Escapist';
        label = `${pctAisle}% aisle and wing seats`;
        note = 'You book the exit lane by design. First to the counter at intermission and first out of the parking lot before the end credits clear.';
      } else if (pctFront >= 45) {
        title = 'The First-Bencher Purist';
        label = `${pctFront}% front rows (A to D)`;
        note = 'You want the screen to fill your whole field of view. Subtlety belongs at home. In a hall, you sit where the bass hits your chest.';
      } else if (pctMid >= pctBack && pctCenter >= 65 && pctGolden >= 30) {
        title = 'The Golden-Ratio Sniper';
        label = `${pctCenter}% center, ${pctMid}% middle rows`;
        note = 'Eye-level horizon, balanced surround speakers, and zero neck tilt. You pick seats like a cinematographer framing a shot.';
      } else if (pctBack > pctMid && pctBack >= 42) {
        title = 'The Back-Row Auteur';
        label = `${pctBack}% back rows and royal balcony`;
        note = 'No silhouettes blocking subtitles, nobody kicking your backrest, and a clean full-hall perspective from top to bottom.';
      } else {
        title = 'The Sweet-Spot Strategist';
        label = `${pctCenter}% center across mid and rear rows`;
        note = 'You read every auditorium before booking. Middle sweet spot or rear balcony, you almost never get trapped in a corner chair.';
      }

      return { title, label, note, depth, lat, pctFront, pctMid, pctBack, pctCenter, pctAisle, pctGolden };
    }

    // =====================================================================
    // END CREDITS: 8 CINEPHILE ARCHETYPES SCORED ACROSS ALL SIGNALS
    // =====================================================================
    const ARCHETYPES = [
      {
        id: 'crowd_auteur',
        title: 'The Crowd-Pleasing Auteur',
        line: 'Sharp crowd comedies paired with big-director ambition.',
        bio: 'You love a packed hall laughing in sync, yet you walk right into a three-hour Nolan epic or a Spielberg thriller the same month. Friends rely on you to pick the movie, the showtime, and dinner after.',
        score: (s, m) => {
          const top = m.genres.slice(0, 3).map(g => g.genre);
          let pts = 0;
          if (top.includes('Drama')) pts += 22;
          if (top.includes('Comedy')) pts += 22;
          if (m.genres.some(g => g.genre === 'Sci-Fi' || g.genre === 'Epic')) pts += 18;
          if (m.languages.length >= 2) pts += 18;
          if (s.totalScreenings >= 6) pts += 10;
          return pts;
        }
      },
      {
        id: 'opening_hunter',
        title: 'The Opening-Night Hunter',
        line: 'First to the hall before spoilers reach the feed.',
        bio: 'Release day is a calendar event for you. You refuse to hear about a third-act twist from a review thread when you can see it projected live on opening weekend.',
        score: (s, m) => {
          const ratio = m.premiereTrips.length / Math.max(s.totalScreenings, 1);
          const hasFDay = m.premiereTrips.some(p => p.releasePriority <= 3);
          return Math.round(ratio * 95) + (hasFDay ? 22 : 0);
        }
      },
      {
        id: 'lone_projector',
        title: 'The Lone Projector',
        line: 'One ticket, zero chatter, full immersion.',
        bio: 'You do not wait for a group chat to agree on a showtime. When a big director drops a three-hour epic, you grab one good seat and walk in on your own terms.',
        score: (s, m) => {
          const soloRatio = m.soloTrips.length / Math.max(s.totalScreenings, 1);
          return Math.round(soloRatio * 120) + (m.longestFilm && m.longestFilm.runtimeMin >= 165 ? 10 : 0);
        }
      },
      {
        id: 'housefull_captain',
        title: 'The Housefull Captain',
        line: 'Booking half the row for every big outing.',
        bio: 'Cinema is a group sport when you hold the app. You coordinate four-seat blocks, add last-minute chairs the next morning, and turn ordinary evenings into a full outing.',
        score: (s, m) => (s.avgParty >= 3.2 ? 68 : Math.round(s.avgParty * 18)) + (m.genres.some(g => g.genre === 'Family' || g.genre === 'Comedy') ? 15 : 0)
      },
      {
        id: 'concept_theorist',
        title: 'The High-Concept Theorist',
        line: 'Sci-fi, mystery, and directors who test the room.',
        bio: 'You treat a screening like a puzzle box and a sound test. You leave the hall already dissecting the third act and checking the cinematographer credits.',
        score: (s, m) => {
          const hits = m.screenings.filter(x => x.genres.some(g => ['Sci-Fi','Mystery','Psychological','Thriller','Epic'].includes(g))).length;
          return Math.round((hits / Math.max(s.totalScreenings, 1)) * 115);
        }
      },
      {
        id: 'encore_devotee',
        title: 'The Second-Sitting Devotee',
        line: 'When a film earns a repeat ticket, you go back.',
        bio: 'Most people move on after one watch. When a film hooks you, you return to a better screen and a better seat tier to catch every layer you missed the first time.',
        score: (s, m) => (m.rewatches.length > 0 ? 74 + m.rewatches.length * 10 : 12) + (s.minGap !== null && s.minGap <= 2 ? 12 : 0)
      },
      {
        id: 'matinee_maverick',
        title: 'The Matinee Maverick',
        line: 'Dodging Saturday lines for quiet weekday shows.',
        bio: 'You skip peak-hour parking and overpriced weekend halls. Half-empty weekday matinees give you cleaner audio, better seat picks, and calmer crowds.',
        score: (s, m) => {
          const mat = m.screenings.filter(x => x.timeSlot === 'Matinee').length / Math.max(s.totalScreenings, 1);
          return Math.round((s.weekdayPct * 0.75) + (mat * 45));
        }
      },
      {
        id: 'smart_boxoffice',
        title: 'The Smart-Money Cinephile',
        line: 'Playing cinema passes and loyalty perks to beat every fee.',
        bio: 'You know where the pass discounts live and which card or membership waives the markup. You came out ahead of booking fees on the year.',
        score: (s, m) => {
          const multiApp = Object.keys(m.appCounts).length >= 2 ? 25 : 0;
          const bigBeat = isINRCurrency() ? 300 : 10;
          const beatFees = s.netFeeBeat > bigBeat ? 55 : (s.netFeeBeat > 0 ? 32 : 10);
          return multiApp + beatFees;
        }
      }
    ];

    function pickArchetype(s, m) {
      const scored = ARCHETYPES.map(a => ({ ...a, pts: a.score(s, m) })).sort((a, b) => b.pts - a.pts);
      return { winner: scored[0], all: scored };
    }

    // =====================================================================
    // CORE ANALYTICS COMPUTATION
    // =====================================================================
    function buildModel(idSet) {
      const activeOrders = RAW.orders.filter(o => idSet.has(o.orderUid));
      const grouped = new Map();
      activeOrders.forEach(o => {
        if (!grouped.has(o.screeningKey)) grouped.set(o.screeningKey, []);
        grouped.get(o.screeningKey).push(o);
      });

      const screenings = [];
      let idx = 1;
      Array.from(grouped.values()).forEach(grp => {
        const f = grp[0];
        const seats = grp.flatMap(g => g.seats);
        const ticketCount = grp.reduce((a, g) => a + g.ticketCount, 0);
        const ticketAmount = +(grp.reduce((a, g) => a + g.ticketAmount, 0)).toFixed(2);
        const feesTotal = +(grp.reduce((a, g) => a + g.convenienceFee + g.offerProcessingFee, 0)).toFixed(2);
        const otherAmt = +(grp.reduce((a, g) => a + g.otherItemsAmount, 0)).toFixed(2);
        const discount = +(grp.reduce((a, g) => a + g.discount, 0)).toFixed(2);
        const amountPaid = +(grp.reduce((a, g) => a + g.amountPaid, 0)).toFixed(2);
        const perSeat = +(amountPaid / Math.max(ticketCount, 1)).toFixed(2);

        screenings.push({
          screeningId: `SCR-${String(idx++).padStart(2, '0')}`,
          bookingIds: grp.map(g => g.bookingId),
          source: f.source,
          sourceLabel: f.sourceLabel,
          movieTitle: f.movieTitle,
          poster: safeImgUrl(RAW.posters[f.movieTitle]) || makeFallbackPosterSVG(f.movieTitle, f.language, f.runtimeMin),
          censorRating: f.censorRating,
          format: f.format,
          language: f.language,
          genres: f.genres,
          director: f.director,
          cast: f.cast,
          tagline: f.tagline,
          runtimeMin: f.runtimeMin,
          releaseDate: f.releaseDate,
          daysSinceRelease: f.daysSinceRelease,
          releaseBadge: f.releaseBadge,
          releasePriority: f.releasePriority || 99,
          showDate: f.showDate,
          showDatePretty: f.showDatePretty,
          showTime24: f.showTime24,
          showTimeDisplay: f.showTimeDisplay,
          timeSlot: f.timeSlot,
          dayOfWeek: f.dayOfWeek,
          dayShort: f.dayShort,
          isWeekend: f.isWeekend,
          monthNum: f.monthNum,
          monthName: f.monthName,
          monthShort: f.monthShort,
          cinema: f.cinema,
          screen: f.screen,
          seatTier: f.seatTier,
          seats,
          seatLabels: seats.map(x => x.raw),
          ticketCount,
          ticketAmount,
          feesTotal,
          otherAmt,
          discount,
          amountPaid,
          perSeat,
          leadHours: f.leadHours,
          notes: grp.length > 1 ? [`Merged ${grp.length} orders for this show (${grp.map(x => x.ticketCount).join(' + ')} tickets)`] : []
        });
      });

      screenings.sort((a, b) => (a.showDate + a.showTime24).localeCompare(b.showDate + b.showTime24));

      const filmMap = new Map();
      screenings.forEach(s => {
        if (!filmMap.has(s.movieTitle)) {
          filmMap.set(s.movieTitle, { ...s, watchCount: 1, visits: [s], totalPaidFilm: s.amountPaid, totalTicketsFilm: s.ticketCount });
        } else {
          const item = filmMap.get(s.movieTitle);
          item.watchCount += 1;
          item.visits.push(s);
          item.totalPaidFilm = +(item.totalPaidFilm + s.amountPaid).toFixed(2);
          item.totalTicketsFilm += s.ticketCount;
        }
      });
      const films = Array.from(filmMap.values()).sort((a, b) => b.watchCount - a.watchCount || b.runtimeMin - a.runtimeMin);

      const totalScreenings = screenings.length;
      const totalMins = screenings.reduce((a, s) => a + s.runtimeMin, 0);
      const totalTickets = screenings.reduce((a, s) => a + s.ticketCount, 0);
      const totalPaid = +(screenings.reduce((a, s) => a + s.amountPaid, 0)).toFixed(2);
      const myShare = +(screenings.reduce((a, s) => a + s.perSeat, 0)).toFixed(2);
      const totalTicketAmt = +(screenings.reduce((a, s) => a + s.ticketAmount, 0)).toFixed(2);
      const totalFees = +(screenings.reduce((a, s) => a + s.feesTotal, 0)).toFixed(2);
      const totalOther = +(screenings.reduce((a, s) => a + s.otherAmt, 0)).toFixed(2);
      const totalDiscounts = +(screenings.reduce((a, s) => a + s.discount, 0)).toFixed(2);

      const mLabels = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
      const monthly = mLabels.map((m, i) => {
        const ms = screenings.filter(s => s.monthNum === i + 1);
        return { monthNum: i + 1, month: m, screenings: ms.length, minutes: ms.reduce((a, x) => a + x.runtimeMin, 0), movies: ms.map(x => x.movieTitle) };
      });
      const maxM = Math.max(0, ...monthly.map(x => x.screenings));
      const peakMonths = monthly.filter(x => x.screenings === maxM && x.screenings > 0);

      const gMap = {};
      screenings.forEach(s => s.genres.forEach(g => gMap[g] = (gMap[g] || 0) + 1));
      const genres = Object.entries(gMap).map(([genre, count]) => ({ genre, count })).sort((a, b) => b.count - a.count);

      const lMap = {};
      screenings.forEach(s => lMap[s.language] = (lMap[s.language] || 0) + 1);
      const languages = Object.entries(lMap).map(([language, count]) => ({ language, count, pct: Math.round(100 * count / Math.max(totalScreenings, 1)) })).sort((a, b) => b.count - a.count);

      const appCounts = {};
      screenings.forEach(s => appCounts[s.sourceLabel] = (appCounts[s.sourceLabel] || 0) + 1);

      const cMap = new Map();
      screenings.forEach(s => {
        if (!cMap.has(s.cinema)) {
          const co = (RAW.cinemaCoords && RAW.cinemaCoords[s.cinema]) || { lat: null, lng: null, area: getCity() };
          cMap.set(s.cinema, { cinema: s.cinema, visits: 0, tickets: 0, spend: 0, screens: new Set(), movies: [], ...co });
        }
        const c = cMap.get(s.cinema);
        c.visits += 1; c.tickets += s.ticketCount; c.spend = +(c.spend + s.amountPaid).toFixed(2);
        c.screens.add(s.screen); c.movies.push(s.movieTitle);
      });
      const cinemas = Array.from(cMap.values()).map(c => ({ ...c, screens: Array.from(c.screens) })).sort((a, b) => b.visits - a.visits || b.spend - a.spend);

      const allSeats = [];
      const tierCounts = {};
      const rowCounts = {};
      screenings.forEach(s => s.seats.forEach(st => {
        allSeats.push({ ...st, screening: s });
        tierCounts[st.tier] = (tierCounts[st.tier] || 0) + 1;
        rowCounts[st.row] = (rowCounts[st.row] || 0) + 1;
      }));
      const seatTiers = Object.entries(tierCounts).map(([tier, count]) => ({ tier, count, pct: Math.round(100 * count / Math.max(allSeats.length, 1)) })).sort((a, b) => b.count - a.count);
      const hotRows = Object.entries(rowCounts).map(([row, count]) => ({ row, count })).sort((a, b) => b.count - a.count);
      const seatChar = computeSeatCharacter(allSeats);

      const weekdayTrips = screenings.filter(s => !s.isWeekend).length;
      const weekendTrips = screenings.filter(s => s.isWeekend).length;
      const rewatches = films.filter(f => f.watchCount > 1);
      const longestFilm = screenings.reduce((b, s) => (!b || s.runtimeMin > b.runtimeMin ? s : b), null);
      const shortestFilm = screenings.reduce((b, s) => (!b || s.runtimeMin < b.runtimeMin ? s : b), null);
      const premiereTrips = screenings
        .filter(s => s.releaseBadge)
        .sort((a, b) => a.releasePriority - b.releasePriority || a.daysSinceRelease - b.daysSinceRelease);
      const soloTrips = screenings.filter(s => s.ticketCount === 1);
      const fastestBook = screenings.filter(s => s.leadHours !== null).reduce((b, s) => (!b || s.leadHours < b.leadHours ? s : b), null);

      let minGap = null, maxGap = null;
      for (let i = 1; i < screenings.length; i++) {
        const d = Math.round((new Date(screenings[i].showDate + 'T00:00:00') - new Date(screenings[i - 1].showDate + 'T00:00:00')) / 86400000);
        if (minGap === null || d < minGap) minGap = d;
        if (maxGap === null || d > maxGap) maxGap = d;
      }

      const summary = {
        totalOrders: activeOrders.length,
        totalScreenings,
        uniqueFilms: films.length,
        totalTickets,
        avgParty: +(totalTickets / Math.max(totalScreenings, 1)).toFixed(2),
        totalMins,
        hours: Math.floor(totalMins / 60),
        remMins: totalMins % 60,
        celluloidMiles: Math.round((totalMins * 90) / 5280),
        totalPaid,
        myShare,
        totalTicketAmt,
        totalFees,
        totalOther,
        totalDiscounts,
        netFeeBeat: +(totalDiscounts - totalFees).toFixed(2),
        avgPerTicket: +(totalPaid / Math.max(totalTickets, 1)).toFixed(2),
        distinctCinemas: cinemas.length,
        distinctScreens: cinemas.reduce((a, c) => a + c.screens.length, 0),
        weekdayTrips,
        weekendTrips,
        weekdayPct: Math.round(100 * weekdayTrips / Math.max(totalScreenings, 1)),
        weekendPct: Math.round(100 * weekendTrips / Math.max(totalScreenings, 1)),
        minGap,
        maxGap
      };

      const partial = {
        activeOrders, screenings, films, summary, monthly, peakMonths,
        genres, languages, appCounts, cinemas, allSeats, seatTiers,
        hotRows, seatChar, rewatches, longestFilm, shortestFilm,
        premiereTrips, soloTrips, fastestBook
      };
      partial.archetypes = pickArchetype(summary, partial);
      return partial;
    }

    // =====================================================================
    // INTERACTIVE CITY-AGNOSTIC GEO-MAP SVG BUILDER
    // Renders Hyderabad landmarks when in Hyderabad, or auto-fits any city!
    // =====================================================================
    function buildCityMapSVG(cinemas, compact) {
      const W = 520, H = compact ? 270 : 320;
      const withCoords = cinemas.filter(c => Number.isFinite(c.lat) && Number.isFinite(c.lng));
      const cityLabel = getCity().toUpperCase();

      if (!withCoords.length) {
        return `
          <div class="p-4 text-xs" style="background: var(--map-land); color: var(--ink-muted);">
            ${cinemas.length} theatre${cinemas.length === 1 ? '' : 's'} visited in ${esc(getCity())}. Add GPS coordinates in cinemaCoords to plot pins.
          </div>
        `;
      }

      const isHyd = cityLabel.includes('HYDERABAD') && withCoords.every(c => c.lat > 17.2 && c.lat < 17.65 && c.lng > 78.2 && c.lng < 78.7);
      let minLat, maxLat, minLng, maxLng;
      if (isHyd) {
        minLat = 17.305; maxLat = 17.485; minLng = 78.295; maxLng = 78.605;
      } else {
        const lats = withCoords.map(c => c.lat);
        const lngs = withCoords.map(c => c.lng);
        const latSpan = Math.max(0.05, Math.max(...lats) - Math.min(...lats));
        const lngSpan = Math.max(0.06, Math.max(...lngs) - Math.min(...lngs));
        minLat = Math.min(...lats) - latSpan * 0.25;
        maxLat = Math.max(...lats) + latSpan * 0.25;
        minLng = Math.min(...lngs) - lngSpan * 0.25;
        maxLng = Math.max(...lngs) + lngSpan * 0.25;
      }

      const px = (lng) => Math.round(((lng - minLng) / (maxLng - minLng)) * (W - 60) + 30);
      const py = (lat) => Math.round((1 - (lat - minLat) / (maxLat - minLat)) * (H - 50) + 25);

      const used = [];
      const pins = withCoords.map(c => {
        let x = px(c.lng), y = py(c.lat);
        if (isHyd) {
          if (c.cinema.includes('Central Mall')) { x -= 11; y += 7; }
          if (c.cinema.includes('Next Galleria')) { x += 9; y -= 7; }
          if (c.cinema.includes('RK Cineplex')) { x -= 8; y += 11; }
        } else {
          for (const u of used) {
            if (Math.hypot(u.x - x, u.y - y) < 16) { x += 12; y -= 8; }
          }
        }
        used.push({ x, y });
        const r = c.visits > 1 ? 11 : 8;
        return { ...c, x, y, r };
      });

      const routePts = pins.map(p => `${p.x},${p.y}`).join(' ');
      let landmarkLayer = '';
      if (isHyd) {
        const lakeX = px(78.474), lakeY = py(17.424);
        const musiPath = `M ${px(78.31)} ${py(17.375)} Q ${px(78.46)} ${py(17.368)} ${px(78.59)} ${py(17.392)}`;
        const orrPath = `M ${px(78.35)} ${py(17.475)} Q ${px(78.305)} ${py(17.405)} ${px(78.355)} ${py(17.325)}`;
        landmarkLayer = `
          <path d="${orrPath}" fill="none" stroke="var(--map-road)" stroke-width="4" stroke-dasharray="6 4"/>
          <path d="${musiPath}" fill="none" stroke="var(--map-water)" stroke-width="7" stroke-linecap="round"/>
          <ellipse cx="${lakeX}" cy="${lakeY}" rx="20" ry="15" fill="var(--map-water)" opacity="0.9"/>
          <text x="${lakeX}" y="${lakeY + 26}" text-anchor="middle" fill="var(--ink-dim)" font-size="9" font-weight="500">Hussain Sagar</text>
          <text x="${px(78.355)}" y="${py(17.468)}" fill="var(--ink-dim)" font-size="9">Gachibowli</text>
          <text x="${px(78.322)}" y="${py(17.376)}" fill="var(--ink-dim)" font-size="9">Kokapet</text>
          <text x="${px(78.442)}" y="${py(17.452)}" fill="var(--ink-dim)" font-size="9">Ameerpet / Panjagutta</text>
          <text x="${px(78.515)}" y="${py(17.352)}" fill="var(--ink-dim)" font-size="9">Malakpet</text>
          <text x="${px(78.545)}" y="${py(17.316)}" fill="var(--ink-dim)" font-size="9">Vanasthalipuram</text>
        `;
      } else {
        landmarkLayer = `
          <circle cx="${Math.round(W/2)}" cy="${Math.round(H/2)}" r="${Math.round(H*0.36)}" fill="none" stroke="var(--map-road)" stroke-width="1.2" stroke-dasharray="4 4" opacity="0.7"/>
          ${pins.slice(0, 5).map(p => `<text x="${p.x}" y="${p.y + p.r + 11}" text-anchor="middle" fill="var(--ink-dim)" font-size="9">${esc(p.area || p.cinema.slice(0, 18))}</text>`).join('')}
        `;
      }

      return `
        <svg viewBox="0 0 ${W} ${H}" class="w-full h-auto block" style="background: var(--map-land);">
          <g stroke="var(--map-road)" stroke-width="1" opacity="0.45">
            <line x1="0" y1="${Math.round(H*0.25)}" x2="${W}" y2="${Math.round(H*0.25)}"/>
            <line x1="0" y1="${Math.round(H*0.5)}" x2="${W}" y2="${Math.round(H*0.5)}"/>
            <line x1="0" y1="${Math.round(H*0.75)}" x2="${W}" y2="${Math.round(H*0.75)}"/>
            <line x1="${Math.round(W*0.25)}" y1="0" x2="${Math.round(W*0.25)}" y2="${H}"/>
            <line x1="${Math.round(W*0.5)}" y1="0" x2="${Math.round(W*0.5)}" y2="${H}"/>
            <line x1="${Math.round(W*0.75)}" y1="0" x2="${Math.round(W*0.75)}" y2="${H}"/>
          </g>
          ${landmarkLayer}
          <polyline points="${routePts}" fill="none" stroke="var(--accent)" stroke-width="1.5" stroke-dasharray="4 4" opacity="0.45"/>
          ${pins.map(p => `
            <g class="cursor-pointer" data-action="map-pin" data-cinema="${esc(p.cinema)}">
              ${p.visits > 1 ? `<circle cx="${p.x}" cy="${p.y}" r="${p.r + 5}" fill="var(--accent)" opacity="0.22"/>` : ''}
              <circle cx="${p.x}" cy="${p.y}" r="${p.r}" fill="var(--accent)" stroke="#FFFFFF" stroke-width="1.8"/>
              <text x="${p.x}" y="${p.y + 3.5}" text-anchor="middle" fill="#FFFFFF" font-size="${p.visits > 1 ? 10 : 9}" font-weight="700">${p.visits}</text>
              <title>${esc(p.cinema)} (${p.visits}x, ${esc(p.area)})</title>
            </g>
          `).join('')}
          <text x="14" y="${H - 12}" fill="var(--ink-dim)" font-size="10" font-weight="700" letter-spacing="1.2">${esc(cityLabel)}</text>
        </svg>
      `;
    }

    // =====================================================================
    // DYNAMIC AUDITORIUM SEAT GRID BUILDER (Used in both Reel 8 & Seats tab)
    // =====================================================================
    function buildBmsSeatMapHTML(allSeats, filterScreeningId, compact) {
      if (!allSeats || !allSeats.length) {
        return `<div class="text-center py-6 text-xs" style="color: ${compact ? '#9A9A94' : 'var(--ink-muted)'};">General Admission / unreserved seating</div>`;
      }

      const rowRank = (r) => {
        const s = String(r || 'G').toUpperCase();
        if (s.length === 1) return s.charCodeAt(0) - 64;
        return 26 + (s.charCodeAt(0) - 64) * 26 + (s.charCodeAt(1) - 64);
      };

      const PREMIUM_TIERS = new Set(['PLATINUM', 'RECLINER', 'LUXE', 'INSIGNIA', 'ROYAL', 'DOLBY', 'IMAX', 'PREMIUM', 'VIP', 'BALCONY', '4DX', 'XD', 'RPX']);
      const MID_TIERS = new Set(['GOLD', 'PRIME', 'EXECUTIVE', 'RESERVED', 'CLUB', 'PREFERRED', 'STADIUM']);

      const bucketOf = (tier) => {
        const t = String(tier || 'CLASSIC').toUpperCase();
        if (PREMIUM_TIERS.has(t)) return 0;
        if (MID_TIERS.has(t)) return 1;
        return 2;
      };

      const buckets = [
        { tierNames: new Set(), rowsMap: new Map() },
        { tierNames: new Set(), rowsMap: new Map() },
        { tierNames: new Set(), rowsMap: new Map() },
      ];

      // Track max seat number per rowKey so wide auditoriums (e.g. 24-32 seats) map cleanly onto 14 columns
      const rowMaxNum = new Map();
      allSeats.forEach(st => {
        const bIdx = bucketOf(st.tier);
        const rKey = `${bIdx}_${st.row}`;
        rowMaxNum.set(rKey, Math.max(rowMaxNum.get(rKey) || 14, st.number || 1));
      });

      const lookup = new Map();
      allSeats.forEach(st => {
        const bIdx = bucketOf(st.tier);
        const b = buckets[bIdx];
        b.tierNames.add(String(st.tier || 'CLASSIC').toUpperCase());
        const rKey = `${bIdx}_${st.row}`;
        if (!b.rowsMap.has(rKey)) b.rowsMap.set(rKey, { key: rKey, label: st.row, rank: rowRank(st.row) });

        const maxN = rowMaxNum.get(rKey) || 14;
        const col = maxN > 14
          ? Math.min(14, Math.max(1, Math.round((st.number / maxN) * 14)))
          : Math.min(14, Math.max(1, st.number));

        const ck = `${rKey}-${col}`;
        if (!lookup.has(ck)) lookup.set(ck, []);
        lookup.get(ck).push(st);
      });
      window.__bmsLookup = lookup;

      const tiers = buckets
        .filter(b => b.rowsMap.size > 0)
        .map(b => ({
          label: Array.from(b.tierNames).slice(0, 3).join(' / '),
          rows: Array.from(b.rowsMap.values()).sort((a, c) => c.rank - a.rank),
        }));

      const sz = compact ? 'w-3 h-3 text-[6px]' : 'w-6 h-6 sm:w-7 sm:h-7 text-[10px]';
      const maxCols = 14;

      return tiers.map(tier => {
        const activeRows = compact
          ? tier.rows.filter(r => {
              for (let c = 1; c <= maxCols; c++) if (lookup.has(`${r.key}-${c}`)) return true;
              return false;
            })
          : tier.rows;

        if (!activeRows.length) return '';

        const rowsHtml = activeRows.map(r => {
          const seats = [];
          for (let col = 1; col <= maxCols; col++) {
            if (col === 5 || col === 11) seats.push(`<span class="${compact ? 'w-1' : 'w-3'} inline-block shrink-0"></span>`);
            const hits = lookup.get(`${r.key}-${col}`) || [];
            if (hits.length) {
              const match = !filterScreeningId || filterScreeningId === 'ALL' || hits.some(h => h.screening.screeningId === filterScreeningId);
              const first = hits.find(h => !filterScreeningId || filterScreeningId === 'ALL' || h.screening.screeningId === filterScreeningId) || hits[0];
              seats.push(`
                <button
                  data-action="inspect-seat"
                  data-seat="${esc(r.key)}-${col}"
                  class="bms-seat bms-seat-booked ${hits.length > 1 ? 'bms-seat-multi' : ''} ${match ? '' : 'bms-seat-dim'} ${sz} shrink-0"
                  title="${esc(first.raw)} (${esc(first.screening.movieTitle)})"
                >${compact ? '' : first.number}</button>
              `);
            } else {
              seats.push(`<span class="bms-seat bms-seat-empty ${sz} shrink-0">${compact ? '' : col}</span>`);
            }
          }
          return `
            <div class="flex items-center justify-center ${compact ? 'gap-0.5 mb-1' : 'gap-1 mb-1.5 min-w-[440px]'}">
              <span class="${compact ? 'w-3.5 text-[8px]' : 'w-6 text-xs'} font-bold text-right pr-1 shrink-0" style="color: ${compact ? '#A3A3A3' : 'var(--ink-muted)'};">${r.label}</span>
              <div class="flex items-center ${compact ? 'gap-[2px]' : 'gap-1'}">${seats.join('')}</div>
            </div>
          `;
        }).join('');

        return `
          <div class="${compact ? 'mb-1.5' : 'mb-4'}">
            <div class="${compact ? 'text-[9px] mb-1 pb-0.5' : 'text-[10px] mb-1.5 pb-1'} font-bold tracking-wider uppercase border-b" style="color: ${compact ? '#9A9A94' : 'var(--ink-muted)'}; border-color: ${compact ? 'rgba(255,255,255,0.1)' : 'var(--border)'};">${tier.label}</div>
            ${rowsHtml}
          </div>
        `;
      }).join('');
    }

    function buildPosterBackdropStrip(films, count, topOpacity, fadeStartPct, fadeEndPct) {
      const list = [];
      const seen = new Set();
      (films || []).forEach(f => {
        if (f && f.poster && !seen.has(f.movieTitle)) {
          seen.add(f.movieTitle);
          list.push(f);
        }
      });
      if (!list.length) {
        return `<img src="${RAW.media.endCreditsArt}" alt="" decoding="async" class="w-full h-full object-cover living-poster opacity-60" /><div class="absolute inset-0" style="background: linear-gradient(180deg, rgba(11,11,11,0.45) 0%, rgba(11,11,11,0.88) 58%, #0B0B0B 100%);"></div>`;
      }
      const picked = list.slice(0, count || 3);
      return `
        <div class="absolute inset-0 bg-[#0B0B0B]">
          <div class="living-poster" style="position:absolute;top:0;left:-2%;right:-2%;height:64%;display:flex;gap:3px;opacity:${topOpacity || 0.58};">
            ${picked.map(f => `
              <img src="${f.poster}" alt="" decoding="async" data-fallback-title="${esc(f.movieTitle)}" style="flex:1;min-width:0;height:100%;object-fit:cover;object-position:center top;" />
            `).join('')}
          </div>
          <div class="absolute inset-0" style="background: linear-gradient(180deg, rgba(11,11,11,0.52) 0%, rgba(11,11,11,0.22) ${fadeStartPct || 22}%, rgba(11,11,11,0.92) ${fadeEndPct || 56}%, #0B0B0B 100%);"></div>
        </div>
      `;
    }

    // =====================================================================
    // 11 VERTICAL 9:16 REELS (FULL-BLEED POSTERS + LIVING CLIPS + ZERO SLOP)
    // =====================================================================
    function getReels(m) {
      const s = m.summary;
      const topFilm = m.rewatches[0] || m.films[0] || {};
      const stills = RAW.media.stills || {};
      const appsLine = Object.entries(m.appCounts).map(([k, v]) => `${v} on ${k}`).join(' and ');
      const peakMonthNames = new Set((m.peakMonths || []).map(p => p.month));
      const peakFilms = m.screenings.filter(sc => peakMonthNames.has(sc.monthShort));
      const topCinemaNames = new Set((m.cinemas || []).slice(0, 3).map(c => c.cinema));
      const topCinemaFilms = m.screenings.filter(sc => topCinemaNames.has(sc.cinema));

      return [
        // REEL 1: Opening Credits (Full-Bleed Netflix TV Poster + Poster Row)
        {
          preloadUrl: stills.odyssey1 || topFilm.poster || '',
          media: `
            <img src="${topFilm.poster || ''}" alt="" decoding="async" data-fallback-title="${esc(topFilm.movieTitle || '')}" class="w-full h-full object-cover living-poster opacity-80" />
            <div class="absolute inset-0" style="background: linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.22) 38%, rgba(0,0,0,0.92) 78%, #000000 100%);"></div>
          `,
          body: `
            <div class="space-y-4">
              <p class="text-xs font-bold tracking-[0.18em] text-[#E50914] uppercase">Opening credits, ${getYear()}</p>
              <h2 class="text-3xl sm:text-4xl font-bold tracking-tight text-white" style="line-height: 1.08;">
                Lights down.<br/>${esc(getUserName())}'s ${getYear()} reel.
              </h2>
              <p class="text-sm text-white/80 leading-relaxed">
                You stepped into ${esc(getCity())} theatres <strong class="text-white">${s.totalScreenings} ${s.totalScreenings === 1 ? 'time' : 'times'}</strong> for <strong class="text-white">${s.uniqueFilms} ${s.uniqueFilms === 1 ? 'film' : 'films'}</strong>, booking <strong class="text-white">${s.totalTickets} ${s.totalTickets === 1 ? 'ticket' : 'tickets'}</strong>${appsLine ? ` (${esc(appsLine)})` : ''}.
              </p>
              <div class="flex gap-1.5 overflow-x-auto pb-1">
                ${m.films.slice(0, 6).map(f => `
                  <img src="${f.poster}" alt="${esc(f.movieTitle)}" decoding="async" data-fallback-title="${esc(f.movieTitle)}" class="w-12 h-[72px] object-cover rounded-[4px] border border-white/25 shrink-0" />
                `).join('')}
              </div>
            </div>
          `
        },

        // REEL 2: Living Film Clip #1 (Letterboxd-style Animated Stills Loop!)
        {
          preloadUrl: (m.rewatches[0] || m.longestFilm || topFilm).poster || '',
          media: `
            <div class="absolute inset-0 bg-black">
              <img src="${safeImgUrl(stills.odyssey1) || topFilm.poster}" alt="" decoding="async" data-fallback-title="${esc(topFilm.movieTitle || '')}" class="absolute inset-0 w-full h-full object-cover clip-layer-a" />
              <img src="${safeImgUrl(stills.hailmary1) || safeImgUrl(stills.odyssey2) || (m.films[1] ? m.films[1].poster : topFilm.poster)}" alt="" decoding="async" data-fallback-title="${esc((m.films[1] || topFilm).movieTitle || '')}" class="absolute inset-0 w-full h-full object-cover clip-layer-b" />
              <div class="absolute inset-0" style="background: linear-gradient(180deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.18) 38%, rgba(0,0,0,0.92) 76%, #000000 100%);"></div>
            </div>
          `,
          body: `
            <div class="space-y-4">
              <span class="inline-block px-2 py-0.5 rounded-[4px] bg-white/15 text-[11px] font-bold tracking-wider uppercase text-white">2.39:1 Runtime Roll</span>
              <div class="text-6xl font-bold tracking-tight text-white tabular-nums" style="line-height: 1;">${s.hours}h ${s.remMins}m</div>
              <p class="text-sm text-white/85 leading-relaxed">
                <strong class="text-white tabular-nums">${s.totalMins.toLocaleString()} minutes</strong> spent in front of a big screen. On 35mm film stock, that reel stretches <strong class="text-white">${s.celluloidMiles} miles</strong>.
              </p>
              <div class="grid grid-cols-2 gap-2.5 pt-1">
                ${m.longestFilm ? `
                  <div class="bg-black/65 border border-white/15 rounded-[8px] p-3">
                    <div class="text-[11px] text-white/60">Longest epic</div>
                    <div class="text-xs font-bold text-white mt-0.5 truncate">${esc(m.longestFilm.movieTitle)}</div>
                    <div class="text-xs text-[#2EA043] font-bold mt-0.5 tabular-nums">${m.longestFilm.runtimeMin} mins</div>
                  </div>` : ''}
                ${m.shortestFilm ? `
                  <div class="bg-black/65 border border-white/15 rounded-[8px] p-3">
                    <div class="text-[11px] text-white/60">Shortest cut</div>
                    <div class="text-xs font-bold text-white mt-0.5 truncate">${esc(m.shortestFilm.movieTitle)}</div>
                    <div class="text-xs text-white/75 mt-0.5 tabular-nums">${m.shortestFilm.runtimeMin} mins</div>
                  </div>` : ''}
              </div>
            </div>
          `
        },

        // REEL 3: Encore Screening (FULL-BLEED Netflix TV Poster Filling Entire Box!)
        (() => {
          const rw = m.rewatches[0];
          const featured = rw || m.longestFilm || m.films[0];
          return {
            preloadUrl: featured ? featured.poster : '',
            media: `
              <img src="${featured ? featured.poster : ''}" alt="" decoding="async" data-fallback-title="${esc(featured ? featured.movieTitle : '')}" class="w-full h-full object-cover living-poster" />
              <div class="absolute inset-0" style="background: linear-gradient(180deg, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.08) 38%, rgba(0,0,0,0.88) 72%, #000000 100%);"></div>
            `,
            body: rw ? `
              <div class="space-y-3">
                <span class="inline-block px-2.5 py-1 rounded-[4px] bg-[#E50914] text-xs font-bold text-white">Encore watch, ${rw.watchCount}x</span>
                <h2 class="text-3xl font-bold text-white" style="line-height: 1.08;">${esc(rw.movieTitle)}</h2>
                <p class="text-sm text-white/85 leading-relaxed">
                  The only title in this cut that brought you back for a second theatrical sitting. You logged <strong class="text-white">${Math.floor((rw.runtimeMin * rw.watchCount) / 60)}h ${(rw.runtimeMin * rw.watchCount) % 60}m</strong> and <strong class="text-white">${rw.totalTicketsFilm} tickets</strong> across two venues.
                </p>
                <div class="space-y-1.5">
                  ${rw.visits.map((v, i) => `
                    <div class="bg-black/70 border border-white/15 rounded-[8px] px-3 py-2 flex items-center justify-between text-xs">
                      <span class="text-white/90 truncate pr-2">Sitting ${i + 1}: ${v.showDatePretty}, ${esc(v.cinema)}</span>
                      <span class="font-bold text-white shrink-0">${v.seatTier}</span>
                    </div>
                  `).join('')}
                </div>
              </div>
            ` : `
              <div class="space-y-3">
                <span class="inline-block px-2.5 py-1 rounded-[4px] bg-white/20 text-xs font-bold text-white">Longest single sitting</span>
                <h2 class="text-3xl font-bold text-white">${featured ? esc(featured.movieTitle) : 'Fresh slate'}</h2>
                <p class="text-sm text-white/85">Every screening in your active cut was a new film, led by ${featured ? featured.runtimeMin + ' minutes' : 'your lineup'}.</p>
              </div>
            `
          };
        })(),

        // REEL 4: Release Calendar (Peak-Month Poster Marquee + 12-Month Strip)
        {
          preloadUrl: ((peakFilms[0] || m.films[0] || {}).poster) || '',
          media: buildPosterBackdropStrip(peakFilms.length ? peakFilms : m.films, 3, 0.52, 18, 52),
          body: `
            <div class="space-y-4">
              <p class="text-xs font-bold tracking-[0.16em] text-[#E50914] uppercase">Box office calendar</p>
              <h2 class="text-3xl font-bold text-white" style="line-height: 1.1;">
                Peak months: ${m.peakMonths.map(p => p.month).join(' and ')}
              </h2>
              <p class="text-sm text-white/80 leading-relaxed">
                ${m.peakMonths.length > 1
                  ? `You logged ${m.peakMonths[0].screenings} screenings in both ${m.peakMonths.map(p => p.month).join(' and ')}.`
                  : m.peakMonths[0]
                    ? `${m.peakMonths[0].month} topped your year with ${m.peakMonths[0].screenings} screenings.`
                    : 'Your screenings across all twelve months.'}
                ${s.minGap === 1 ? ' Your fastest turnaround was back-to-back days in January.' : s.minGap !== null ? ` Shortest gap between trips was ${s.minGap} days.` : ''}
              </p>
              <div class="grid grid-cols-12 gap-1 items-end h-40 bg-black/70 border border-white/15 rounded-[10px] p-3">
                ${m.monthly.map(mo => {
                  const mx = Math.max(1, ...m.monthly.map(x => x.screenings));
                  const h = mo.screenings === 0 ? 5 : Math.round((mo.screenings / mx) * 100);
                  const pk = mo.screenings === mx && mo.screenings > 0;
                  return `
                    <div class="flex flex-col items-center justify-end h-full gap-1">
                      <span class="text-[10px] font-bold tabular-nums ${pk ? 'text-white' : (mo.screenings ? 'text-white/70' : 'text-transparent')}">${mo.screenings}</span>
                      <div class="w-full rounded-t-[2px] ${pk ? 'bg-[#E50914]' : (mo.screenings ? 'bg-white/60' : 'bg-white/10')}" style="height:${h}%"></div>
                      <span class="text-[9px] ${pk ? 'text-white font-bold' : 'text-white/50'}">${mo.month[0]}</span>
                    </div>
                  `;
                }).join('')}
              </div>
              <p class="text-xs text-white/60">${s.maxGap !== null ? `Longest intermission between theatre visits: ${s.maxGap} days.` : ''}</p>
            </div>
          `
        },

        // REEL 5: Showtime Call Sheet (Crisp Featured Poster + Weekdays vs Weekends)
        {
          preloadUrl: (m.fastestBook || topFilm).poster || '',
          media: `
            <img src="${(m.fastestBook || topFilm).poster || ''}" alt="" decoding="async" data-fallback-title="${esc((m.fastestBook || topFilm).movieTitle || '')}" class="w-full h-full object-cover living-poster opacity-60" />
            <div class="absolute inset-0" style="background: linear-gradient(180deg, rgba(0,0,0,0.52) 0%, rgba(0,0,0,0.28) 30%, rgba(0,0,0,0.92) 64%, #000000 100%);"></div>
          `,
          body: `
            <div class="space-y-4">
              <p class="text-xs font-bold tracking-[0.16em] text-[#E50914] uppercase">Showtime call sheet</p>
              <h2 class="text-3xl font-bold text-white" style="line-height: 1.1;">
                ${s.weekdayTrips > s.weekendTrips ? `${s.weekdayPct}% weekday regular` : s.weekendTrips > s.weekdayTrips ? `${s.weekendPct}% weekend headliner` : 'Even 50 / 50 split'}
              </h2>
              <p class="text-sm text-white/80 leading-relaxed">
                ${s.weekdayTrips} weekday shows and ${s.weekendTrips} weekend shows.
                ${m.fastestBook ? `Closest dash to the hall: ${esc(m.fastestBook.movieTitle)}, booked ${m.fastestBook.leadHours < 1 ? Math.round(m.fastestBook.leadHours * 60) + ' minutes' : m.fastestBook.leadHours + ' hours'} before showtime.` : ''}
              </p>
              <div class="w-full h-3 rounded-full bg-white/15 overflow-hidden flex">
                <div class="bg-[#E50914] h-full" style="width:${s.weekdayPct}%"></div>
                <div class="bg-white/55 h-full" style="width:${s.weekendPct}%"></div>
              </div>
              <div class="grid grid-cols-2 gap-2">
                ${['Morning Show','Matinee','Evening Show','Late Night'].map(sl => {
                  const cnt = m.screenings.filter(x => x.timeSlot === sl).length;
                  return `
                    <div class="bg-black/65 border border-white/15 rounded-[8px] p-3 flex items-center justify-between">
                      <span class="text-xs text-white/75">${sl}</span>
                      <span class="text-base font-bold text-white tabular-nums">${cnt}</span>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          `
        },

        // REEL 6: Genre & Audio Track (Full-Bleed Dolby Cinema Still!)
        (() => {
          const premFmt = m.screenings.find(x => /DOLBY|IMAX|4DX|ICE/i.test(x.format || ''));
          return {
            preloadUrl: stills.hailmary2 || stills.hailmary1 || (premFmt ? premFmt.poster : topFilm.poster) || '',
            media: `
              <img src="${stills.hailmary2 || stills.hailmary1 || (premFmt ? premFmt.poster : topFilm.poster)}" alt="" decoding="async" data-fallback-title="${esc((premFmt || topFilm).movieTitle || '')}" class="w-full h-full object-cover living-poster opacity-70" />
              <div class="absolute inset-0" style="background: linear-gradient(180deg, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.3) 34%, rgba(0,0,0,0.92) 72%, #000000 100%);"></div>
            `,
            body: `
              <div class="space-y-4">
                <p class="text-xs font-bold tracking-[0.16em] text-[#E50914] uppercase">Genre and audio track</p>
                <h2 class="text-3xl font-bold text-white" style="line-height: 1.1;">
                  ${m.genres[0] ? m.genres[0].genre : 'Cinema'} led your reel
                </h2>
                <p class="text-sm text-white/80">
                  ${m.languages.map(l => `${l.language} (${l.pct}%)`).join(' and ')}.
                  ${premFmt ? `${esc(premFmt.movieTitle)} stood out in ${esc(premFmt.format)}.` : 'All caught in standard theatrical 2D.'}
                </p>
                <div class="space-y-2 bg-black/65 border border-white/15 rounded-[10px] p-3.5">
                  ${m.genres.slice(0, 5).map((g, i) => `
                  <div>
                    <div class="flex justify-between text-xs mb-1">
                      <span class="text-white font-medium">${g.genre}</span>
                      <span class="text-white/70 tabular-nums">${g.count}</span>
                    </div>
                    <div class="w-full h-1.5 bg-white/15 overflow-hidden rounded-full">
                      <div class="h-full ${i === 0 ? 'bg-[#E50914]' : 'bg-white/75'}" style="width:${Math.round((g.count / m.genres[0].count) * 100)}%"></div>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
          `
          };
        })(),

        // REEL 7: City Cinema Map (Top-Theatre Film Strip + Plotted Geo-Map!)
        {
          preloadUrl: ((topCinemaFilms[0] || m.films[0] || {}).poster) || '',
          media: buildPosterBackdropStrip(topCinemaFilms.length ? topCinemaFilms : m.films, 3, 0.48, 16, 48),
          body: `
            <div class="space-y-3.5">
              <p class="text-xs font-bold tracking-[0.16em] text-[#E50914] uppercase">Theatre map</p>
              <h2 class="text-3xl font-bold text-white" style="line-height: 1.1;">
                ${s.distinctCinemas} theatres, ${s.distinctScreens} screens
              </h2>
              <p class="text-xs text-white/75">
                Every pin marks a ${esc(getCity())} venue you visited in ${getYear()}.${s.distinctScreens === s.totalScreenings ? ' You never repeated the same auditorium screen twice.' : ''}
              </p>
              <div class="rounded-[10px] overflow-hidden border border-white/15 bg-black/75">
                ${buildCityMapSVG(m.cinemas, true)}
              </div>
              <div class="flex flex-wrap gap-1.5">
                ${m.cinemas.slice(0, 4).map(c => `
                  <span class="px-2 py-1 rounded-[4px] bg-white/10 text-[11px] text-white/90">${esc(c.cinema.replace('PVR: ', 'PVR '))} (${c.visits}x)</span>
                `).join('')}
              </div>
            </div>
          `
        },

        // REEL 8: BookMyShow-Style Cinema Seating + Auditorium Backdrop
        {
          preloadUrl: RAW.media.endCreditsArt || '',
          media: `
            <div class="absolute inset-0 bg-[#0B0B0B]">
              <img src="${RAW.media.endCreditsArt}" alt="Cinema auditorium seats" decoding="async" class="w-full h-full object-cover living-poster" style="object-position: center 72%; opacity: 0.56;" />
              <div class="absolute inset-0" style="background: linear-gradient(180deg, rgba(11,11,11,0.5) 0%, rgba(11,11,11,0.22) 24%, rgba(11,11,11,0.9) 54%, #0B0B0B 100%);"></div>
            </div>
          `,
          body: `
            <div class="space-y-3">
              <p class="text-xs font-bold tracking-[0.16em] text-[#E50914] uppercase">Seat placement</p>
              <h2 class="text-2xl sm:text-3xl font-bold text-white" style="line-height: 1.1;">${m.seatChar.title}</h2>
              <p class="text-xs text-[#2EA043] font-bold">${m.seatChar.label}</p>
              <div class="bg-black/75 border border-white/15 rounded-[10px] p-3">
                ${buildBmsSeatMapHTML(m.allSeats, 'ALL', true)}
                <div class="max-w-[180px] mx-auto mt-2 text-center">
                  <div class="bms-screen-arc w-full mb-1"></div>
                  <span class="text-[10px] text-white/50">All eyes this way please</span>
                </div>
              </div>
              <p class="text-xs text-white/80 leading-relaxed">${m.seatChar.note}</p>
            </div>
          `
        },

        // REEL 9: Box Office Receipt (Watched Films Poster Marquee + Perforated Ticket Stub)
        {
          preloadUrl: (m.films[0] || {}).poster || '',
          media: buildPosterBackdropStrip(m.films, 4, 0.62, 20, 56),
          body: `
            <div class="space-y-4">
              <p class="text-xs font-bold tracking-[0.16em] text-[#E50914] uppercase">Box office receipt</p>
              <div class="rounded-[12px] bg-[#1C1C1B]/95 border border-white/20 overflow-hidden" style="background: rgba(24,24,23,0.92);">
                <div class="p-4 border-b border-dashed border-white/20">
                  <div class="text-xs text-white/60">Total gross across ${s.totalTickets} tickets</div>
                  <div class="text-4xl font-bold text-white tabular-nums mt-1">${fmtINR(s.totalPaid)}</div>
                  <div class="text-xs text-white/75 mt-1">Estimated personal 1-seat share: ${fmtINR(s.myShare)}</div>
                </div>
                <div class="p-4 space-y-2.5 text-xs">
                  <div class="flex justify-between">
                    <span class="text-white/70">Ticket face value</span>
                    <span class="font-bold text-white tabular-nums">${fmtINR(s.totalTicketAmt)}</span>
                  </div>
                  <div class="flex justify-between">
                    <span class="text-white/70">Booking and convenience fees</span>
                    <span class="font-bold text-white tabular-nums">${fmtINR(s.totalFees)}</span>
                  </div>
                  <div class="flex justify-between">
                    <span class="text-[#2EA043] font-bold">Pass and card discounts</span>
                    <span class="font-bold text-[#2EA043] tabular-nums">-${fmtINR(s.totalDiscounts)}</span>
                  </div>
                </div>
              </div>
              <p class="text-sm text-white/85">
                ${s.netFeeBeat >= 0
                  ? `Your discounts beat booking fees by <strong class="text-[#2EA043]">${fmtINR(s.netFeeBeat)}</strong>.`
                  : `Your offers covered ${Math.round((100 * s.totalDiscounts) / Math.max(s.totalFees, 1))}% of your booking fees.`}
              </p>
            </div>
          `
        },

        // REEL 10: Premiere Standing (Strict 4-Tier Priority + Full-Bleed #1 Poster!)
        (() => {
          const topPrem = m.premiereTrips[0];
          const restPrem = m.premiereTrips.slice(1, 4);
          return {
            preloadUrl: topPrem ? topPrem.poster : topFilm.poster,
            media: `
              <img src="${topPrem ? topPrem.poster : topFilm.poster}" alt="" decoding="async" data-fallback-title="${esc((topPrem || topFilm).movieTitle || '')}" class="w-full h-full object-cover living-poster" />
              <div class="absolute inset-0" style="background: linear-gradient(180deg, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.12) 34%, rgba(0,0,0,0.92) 68%, #000000 100%);"></div>
            `,
            body: topPrem ? `
              <div class="space-y-3">
                <p class="text-xs font-bold tracking-[0.16em] text-white/80 uppercase">Premiere standing</p>
                <span class="inline-block px-2.5 py-1 rounded-[4px] bg-[#E50914] text-xs font-bold text-white uppercase">${topPrem.releaseBadge}</span>
                <h2 class="text-3xl font-bold text-white" style="line-height: 1.08;">${esc(topPrem.movieTitle)}</h2>
                <p class="text-xs text-white/80">
                  Caught on ${topPrem.dayShort}, ${topPrem.showDatePretty} at ${topPrem.showTimeDisplay} (${esc(topPrem.cinema)}).
                </p>
                ${restPrem.length ? `
                  <div class="space-y-1.5 pt-1">
                    <div class="text-[11px] uppercase tracking-wider text-white/60">Also caught on opening run</div>
                    ${restPrem.map(p => `
                      <div class="bg-black/70 border border-white/15 rounded-[8px] px-3 py-2 flex items-center justify-between text-xs">
                        <span class="text-white font-medium truncate pr-2">${esc(p.movieTitle)}</span>
                        <span class="text-[#2EA043] font-bold shrink-0">${p.releaseBadge}</span>
                      </div>
                    `).join('')}
                  </div>` : ''}
              </div>
            ` : `
              <div class="space-y-3">
                <p class="text-xs font-bold tracking-[0.16em] text-[#E50914] uppercase">Premiere standing</p>
                <h2 class="text-3xl font-bold text-white">No opening rush</h2>
                <p class="text-sm text-white/80">You let the opening weekend crowds clear before catching every film in this cut.</p>
              </div>
            `
          };
        })(),

        // REEL 11: END CREDITS (Full-Bleed Generated Cinema Artwork + 8-Archetype Winner!)
        {
          preloadUrl: RAW.media.endCreditsArt || '',
          media: `
            <img src="${RAW.media.endCreditsArt}" alt="Cinema projector beam" decoding="async" class="w-full h-full object-cover living-poster" />
            <div class="absolute inset-0" style="background: linear-gradient(180deg, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.12) 32%, rgba(0,0,0,0.92) 66%, #000000 100%);"></div>
          `,
          body: `
            <div class="space-y-3">
              <p class="text-xs font-bold tracking-[0.16em] text-[#2EA043] uppercase">End credits, 1 of 8 archetypes</p>
              <h2 class="text-3xl font-bold text-white" style="line-height: 1.08;">${m.archetypes.winner.title}</h2>
              <p class="text-xs font-medium text-white/90">${m.archetypes.winner.line}</p>
              <p class="text-xs sm:text-sm text-white/80 leading-relaxed">${m.archetypes.winner.bio}</p>
              <div class="flex flex-wrap gap-1.5 pt-1">
                <span class="px-2 py-1 rounded-[4px] bg-white/15 text-[11px] text-white">${m.seatChar.title}</span>
                <span class="px-2 py-1 rounded-[4px] bg-white/15 text-[11px] text-white">${s.hours}h ${s.remMins}m</span>
                <span class="px-2 py-1 rounded-[4px] bg-white/15 text-[11px] text-white">${s.uniqueFilms} films</span>
              </div>
              <div class="flex gap-2 pt-2">
                <button data-action="set-view" data-view="studio" class="btn-primary flex-1 py-2.5 text-xs cursor-pointer">Share ${getYear()} Poster Wall</button>
                <button data-action="set-view" data-view="catalogue" class="btn-glass px-3.5 py-2.5 text-xs cursor-pointer">Catalogue</button>
              </div>
            </div>
          `
        }
      ];
    }

    function renderReel(idx) {
      const reels = getReels(M);
      currentReel = Math.max(0, Math.min(reels.length - 1, idx));
      const r = reels[currentReel];

      document.getElementById('reelCounter').textContent = `Reel ${String(currentReel + 1).padStart(2, '0')} / ${reels.length}`;
      document.getElementById('reelMediaLayer').innerHTML = `<div class="absolute inset-0 reel-media-in">${r.media}</div>`;
      const rb = document.getElementById('reelBody');
      rb.innerHTML = `<div class="mt-auto reel-body-in">${r.body}</div>`;
      rb.scrollTop = 0;

      document.getElementById('reelProgress').innerHTML = reels.map((_, i) => `
        <button data-action="render-reel" data-reel="${i}" class="h-[3px] bg-white/25 overflow-hidden cursor-pointer" title="Reel ${i + 1}">
          <div class="h-full reel-seg-fill ${i <= currentReel ? 'bg-[#E50914]' : 'bg-transparent'}" style="width:${i <= currentReel ? '100%' : '0%'}"></div>
        </button>
      `).join('');

      document.getElementById('reelPrevBtn').disabled = currentReel === 0;
      const nxt = document.getElementById('reelNextBtn');
      if (currentReel === reels.length - 1) {
        nxt.textContent = 'Share poster';
        nxt.dataset.nextMode = 'studio';
      } else {
        nxt.textContent = 'Next reel';
        nxt.dataset.nextMode = 'next';
      }
      dirtyViews.reel = false;

      // Preload next 2 reels + previous reel in background for zero-lag swipes
      [currentReel + 1, currentReel + 2, currentReel - 1].forEach(n => {
        const nr = reels[n];
        if (nr && nr.preloadUrl) {
          const pre = new Image();
          pre.decoding = 'async';
          pre.src = nr.preloadUrl;
        }
      });
    }

    function stopAuto() {
      if (autoTimer) { clearInterval(autoTimer); autoTimer = null; }
      const b = document.getElementById('reelAutoBtn');
      if (b) b.textContent = 'Auto: Off';
    }

    // =====================================================================
    // CATALOGUE VIEW
    // =====================================================================
    function getFiltered() {
      const app = document.getElementById('fApp').value;
      const lang = document.getElementById('fLang').value;
      const day = document.getElementById('fDay').value;
      const cin = document.getElementById('fCinema').value;
      const q = document.getElementById('fSearch').value.trim().toLowerCase();
      return M.screenings.filter(s => {
        if (app !== 'ALL' && s.source !== app) return false;
        if (lang !== 'ALL' && s.language !== lang) return false;
        if (day === 'WEEKDAY' && s.isWeekend) return false;
        if (day === 'WEEKEND' && !s.isWeekend) return false;
        if (cin !== 'ALL' && s.cinema !== cin) return false;
        if (q && ![s.movieTitle, s.director, s.cinema, s.language, ...s.genres, ...s.cast].join(' ').toLowerCase().includes(q)) return false;
        return true;
      });
    }

    function renderCatalogue() {
      const sAll = M.summary;
      const heroF = M.rewatches[0] || M.films[0] || {};
      const heroBg = safeImgUrl((RAW.media && RAW.media.stills && RAW.media.stills.odyssey1) || '') || heroF.poster || '';
      document.getElementById('heroKicker').textContent = `${getYear()} Director's Cut`;
      document.getElementById('heroTitle').textContent = `${getUserName()}'s ${getYear()} box office`;
      document.getElementById('heroImg').style.backgroundImage = heroBg ? `url("${heroBg.replace(/"/g, '%22')}")` : 'none';
      document.getElementById('heroStats').textContent = `${sAll.totalScreenings} screenings, ${sAll.uniqueFilms} films, ${sAll.hours}h ${sAll.remMins}m, ${sAll.distinctCinemas} theatres`;
      const appNames = Object.keys(M.appCounts).join(' and ') || 'cinema';
      document.getElementById('heroDesc').textContent = `${M.archetypes.winner.title}. ${M.seatChar.title}. Compiled from your ${getYear()} ${appNames} tickets.`;

      const list = getFiltered();
      const cnt = list.length;
      const uniq = new Set(list.map(x => x.movieTitle)).size;
      const mins = list.reduce((a, x) => a + x.runtimeMin, 0);
      const tix = list.reduce((a, x) => a + x.ticketCount, 0);
      const spend = spendMode === 'total' ? list.reduce((a, x) => a + x.amountPaid, 0) : list.reduce((a, x) => a + x.perSeat, 0);
      const saved = list.reduce((a, x) => a + x.discount, 0);
      const cCnt = new Set(list.map(x => x.cinema)).size;

      document.getElementById('modeTotal').style.background = spendMode === 'total' ? 'var(--accent)' : 'transparent';
      document.getElementById('modeTotal').style.color = spendMode === 'total' ? '#FFFFFF' : 'var(--ink-muted)';
      document.getElementById('modeShare').style.background = spendMode === 'share' ? 'var(--accent)' : 'transparent';
      document.getElementById('modeShare').style.color = spendMode === 'share' ? '#FFFFFF' : 'var(--ink-muted)';

      const kpis = [
        ['Screenings', cnt, `${uniq} unique films`],
        ['Screen time', `${Math.floor(mins / 60)}h ${mins % 60}m`, `${mins.toLocaleString()} mins`],
        [spendMode === 'total' ? 'Total spent' : 'My seat share', fmtIntINR(spend), spendMode === 'total' ? `${tix} tickets` : 'Est. 1 seat / show'],
        ['Discounts saved', fmtIntINR(saved), 'Pass and card offers', true],
        ['Theatres', cCnt, `${new Set(list.map(x => x.cinema + x.screen)).size} screens`],
        ['Seat archetype', M.seatChar.title.replace(/^The\s+/, ''), `${M.seatChar.pctCenter}% center seats`],
      ];
      document.getElementById('kpiGrid').innerHTML = kpis.map(([k, v, sub, isGreen]) => `
        <div class="panel p-3.5">
          <div class="text-xs" style="color: var(--ink-muted);">${k}</div>
          <div class="text-lg sm:text-xl font-bold mt-1 tabular-nums truncate" style="color: ${isGreen ? 'var(--success)' : 'var(--ink)'};">${v}</div>
          <div class="text-xs mt-0.5 truncate" style="color: var(--ink-dim);">${sub}</div>
        </div>
      `).join('');

      // Poster Slider (Zero inline onclick - uses data-action delegation)
      const visibleTitles = new Set(list.map(x => x.movieTitle));
      const ranked = M.films.filter(f => visibleTitles.has(f.movieTitle));
      document.getElementById('catFilmCount').textContent = `${ranked.length} of ${M.films.length} films`;
      document.getElementById('posterSlider').innerHTML = ranked.length
        ? ranked.map((f, idx) => `
          <button data-action="open-film" data-film="${esc(f.movieTitle)}" class="flex items-end shrink-0 cursor-pointer text-left">
            <svg viewBox="0 0 82 136" class="w-12 sm:w-14 h-32 sm:h-36 -mr-2.5 shrink-0 select-none">
              <text x="2" y="124" font-size="116" class="rank-num">${idx + 1}</text>
            </svg>
            <div class="poster-card relative w-28 sm:w-32 shrink-0 border" style="border-color: var(--border);">
              <img src="${f.poster}" alt="${esc(f.movieTitle)}" decoding="async" data-fallback-title="${esc(f.movieTitle)}" class="w-full h-44 sm:h-48 object-cover block" />
              <div class="absolute inset-x-0 bottom-0 p-2 pt-7 bg-gradient-to-t from-black via-black/75 to-transparent text-white">
                <div class="text-xs font-bold truncate">${esc(f.movieTitle)}</div>
                <div class="text-[11px] text-white/75 flex justify-between"><span>${esc(f.language)}</span><span>${f.runtimeMin}m</span></div>
              </div>
              ${f.watchCount > 1 ? `<span class="absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded-[4px] bg-[#E50914] text-[10px] font-bold text-white">${f.watchCount}x</span>` : ''}
            </div>
          </button>
        `).join('')
        : `<p class="text-sm py-6" style="color: var(--ink-muted);">No films match the active filters.</p>`;

      // Premiere Standing Priority Grid
      const prems = list.filter(x => x.releaseBadge).sort((a, b) => a.releasePriority - b.releasePriority || a.daysSinceRelease - b.daysSinceRelease);
      document.getElementById('catPremiereGrid').innerHTML = prems.length
        ? prems.map((p, idx) => `
          <button data-action="open-film" data-film="${esc(p.movieTitle)}" class="poster-card relative h-56 text-left cursor-pointer border" style="border-color: ${idx === 0 ? 'var(--accent)' : 'var(--border)'};">
            <img src="${p.poster}" alt="${esc(p.movieTitle)}" decoding="async" data-fallback-title="${esc(p.movieTitle)}" class="w-full h-full object-cover block" />
            <div class="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-transparent"></div>
            <span class="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-[4px] text-[11px] font-bold text-white ${p.releasePriority <= 3 ? 'bg-[#E50914]' : 'bg-black/75 border border-white/25'}">${esc(p.releaseBadge)}</span>
            <div class="absolute inset-x-0 bottom-0 p-3 text-white">
              <div class="text-sm font-bold truncate">${esc(p.movieTitle)}</div>
              <div class="text-xs text-white/80">${esc(p.dayShort)}, ${esc(p.showDatePretty)} at ${esc(p.showTimeDisplay)}</div>
            </div>
          </button>
        `).join('')
        : `<p class="text-xs col-span-full" style="color: var(--ink-muted);">No opening-week catches in the current filter.</p>`;

      // Monthly Bars
      const mData = Array.from({ length: 12 }, (_, i) => {
        const ms = list.filter(x => x.monthNum === i + 1);
        return { month: M.monthly[i].month, count: ms.length, movies: ms.map(x => x.movieTitle) };
      });
      const maxM = Math.max(1, ...mData.map(x => x.count));
      const pks = mData.filter(x => x.count === maxM && x.count > 0).map(x => x.month);
      document.getElementById('catPeakLabel').textContent = pks.length ? `Peak: ${pks.join(' & ')} (${maxM})` : 'No visits';
      document.getElementById('catMonthBars').innerHTML = mData.map(mo => {
        const h = mo.count === 0 ? 4 : Math.round((mo.count / maxM) * 100);
        const pk = mo.count === maxM && mo.count > 0;
        return `
          <div class="flex-1 flex flex-col items-center justify-end h-full" title="${esc(mo.movies.join(', ') || 'No visits')}">
            <span class="text-xs font-bold tabular-nums mb-1" style="color: ${pk ? 'var(--accent)' : (mo.count ? 'var(--ink-secondary)' : 'transparent')};">${mo.count}</span>
            <div class="w-full max-w-[24px] rounded-t-[2px]" style="height:${h}%; background: ${pk ? 'var(--accent)' : (mo.count ? 'var(--ink-muted)' : 'var(--surface)')};"></div>
            <span class="text-[11px] mt-1.5" style="color: ${pk ? 'var(--ink)' : 'var(--ink-dim)'}; font-weight: ${pk ? 700 : 400};">${mo.month}</span>
          </div>
        `;
      }).join('');

      // Week Bar, Day Grid, Slots
      const wk = list.filter(x => !x.isWeekend).length;
      const we = list.filter(x => x.isWeekend).length;
      const wkP = cnt ? Math.round(100 * wk / cnt) : 0;
      const weP = cnt ? 100 - wkP : 0;
      document.getElementById('catWeekBar').innerHTML = `
        <div class="flex justify-between text-xs">
          <span class="font-bold">Weekdays: ${wk} (${wkP}%)</span>
          <span style="color: var(--ink-muted);">Weekends: ${we} (${weP}%)</span>
        </div>
        <div class="w-full h-2.5 rounded-full overflow-hidden flex" style="background: var(--surface);">
          <div style="width:${wkP}%; background: var(--accent);"></div>
          <div style="width:${weP}%; background: var(--ink-muted);"></div>
        </div>
      `;
      document.getElementById('catDayGrid').innerHTML = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d => {
        const c = list.filter(x => x.dayShort === d).length;
        return `
          <div class="rounded-[6px] py-1.5 text-center border" style="background: var(--surface); border-color: ${c >= 2 ? 'var(--accent)' : 'var(--border)'};">
            <div class="text-[10px]" style="color: var(--ink-muted);">${d}</div>
            <div class="text-xs font-bold tabular-nums">${c}</div>
          </div>
        `;
      }).join('');
      document.getElementById('catSlotGrid').innerHTML = ['Morning Show','Matinee','Evening Show','Late Night'].map(sl => {
        const c = list.filter(x => x.timeSlot === sl).length;
        return `
          <div class="rounded-[6px] p-2 border" style="background: var(--surface); border-color: var(--border); opacity: ${c ? 1 : 0.45};">
            <div class="text-[11px] truncate" style="color: var(--ink-muted);">${sl.replace(' Show','')}</div>
            <div class="text-sm font-bold tabular-nums">${c}</div>
          </div>
        `;
      }).join('');

      // Genres & Dynamic Languages/Formats
      const gm = {};
      list.forEach(x => x.genres.forEach(g => gm[g] = (gm[g] || 0) + 1));
      const gl = Object.entries(gm).sort((a, b) => b[1] - a[1]);
      const gMax = gl.length ? gl[0][1] : 1;
      document.getElementById('catGenreBars').innerHTML = gl.slice(0, 6).map(([g, c], i) => `
        <div>
          <div class="flex justify-between text-xs mb-1">
            <span class="font-medium">${esc(g)}</span>
            <span class="tabular-nums" style="color: var(--ink-muted);">${c}</span>
          </div>
          <div class="w-full h-1.5 rounded-full overflow-hidden" style="background: var(--surface);">
            <div class="h-full" style="width:${Math.round((c / gMax) * 100)}%; background: ${i === 0 ? 'var(--accent)' : 'var(--ink-muted)'};"></div>
          </div>
        </div>
      `).join('');

      const lm = {}, fm = {};
      list.forEach(x => {
        lm[x.language] = (lm[x.language] || 0) + 1;
        const fKey = x.format.includes('DOLBY') ? 'Dolby' : x.format.includes('IMAX') ? 'IMAX' : x.format;
        fm[fKey] = (fm[fKey] || 0) + 1;
      });
      const langSummary = Object.entries(lm).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([k, v]) => `${esc(k)} (${v})`).join(', ') || 'None';
      const fmtSummary = Object.entries(fm).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([k, v]) => `${esc(k)} (${v})`).join(', ') || 'None';
      document.getElementById('catLangSplit').innerHTML = `
        <div class="rounded-[6px] p-2.5" style="background: var(--surface);">
          <div class="text-xs" style="color: var(--ink-muted);">Languages</div>
          <div class="text-xs font-bold mt-0.5 truncate">${langSummary}</div>
        </div>
        <div class="rounded-[6px] p-2.5" style="background: var(--surface);">
          <div class="text-xs" style="color: var(--ink-muted);">Formats</div>
          <div class="text-xs font-bold mt-0.5 truncate">${fmtSummary}</div>
        </div>
      `;

      // Ledger
      const tAmt = list.reduce((a, x) => a + x.ticketAmount, 0);
      const fAmt = list.reduce((a, x) => a + x.feesTotal, 0);
      const oAmt = list.reduce((a, x) => a + x.otherAmt, 0);
      const dAmt = list.reduce((a, x) => a + x.discount, 0);
      const den = Math.max(tAmt + fAmt + oAmt, 1);
      const beat = +(dAmt - fAmt).toFixed(2);
      document.getElementById('catFeeBadge').textContent = beat >= 0 ? `Ahead of fees by ${fmtINR(beat)}` : `Saved ${fmtINR(dAmt)}`;

      const lRows = [
        ['Ticket face value', tAmt, 'var(--ink-secondary)'],
        ['Booking fees', fAmt, 'var(--accent)'],
        ['Pass add-ons', oAmt, 'var(--ink-muted)'],
        ['Discounts saved', -dAmt, 'var(--success)'],
      ];
      document.getElementById('catLedger').innerHTML = lRows.map(([k, v, col]) => `
        <div>
          <div class="flex justify-between text-xs mb-1">
            <span style="color: var(--ink-muted);">${k}</span>
            <span class="font-bold tabular-nums" style="color: ${v < 0 ? 'var(--success)' : 'var(--ink)'};">${v < 0 ? '-' + fmtINR(Math.abs(v)) : fmtINR(v)}</span>
          </div>
          <div class="w-full h-1.5 rounded-full overflow-hidden" style="background: var(--surface);">
            <div class="h-full" style="width:${v ? Math.max(3, Math.round((Math.abs(v) / den) * 100)) : 0}%; background: ${col};"></div>
          </div>
        </div>
      `).join('') + `
        <div class="pt-2.5 border-t flex justify-between items-baseline" style="border-color: var(--border);">
          <span class="text-xs" style="color: var(--ink-muted);">${spendMode === 'total' ? 'Net paid' : 'My seat share'}</span>
          <span class="text-xl font-bold tabular-nums">${fmtINR(spend)}</span>
        </div>
      `;
      document.getElementById('catLedgerApps').textContent = 'Apps in cut: ' + Object.entries(M.appCounts).map(([k, v]) => `${k} (${v})`).join(', ');

      // City-Agnostic Geo-Map + Venue List
      document.getElementById('catMapSub').textContent = `${M.summary.distinctCinemas} theatres and ${M.summary.distinctScreens} screens across ${getCity()}`;
      document.getElementById('catHydMap').innerHTML = buildCityMapSVG(M.cinemas, false);
      const activeC = document.getElementById('fCinema').value;
      document.getElementById('catCinemaList').innerHTML = M.cinemas.map(c => `
        <button data-action="map-pin" data-cinema="${esc(c.cinema)}" class="text-left rounded-[8px] p-3 border cursor-pointer" style="background: ${activeC === c.cinema ? 'var(--surface)' : 'var(--card)'}; border-color: ${activeC === c.cinema ? 'var(--accent)' : 'var(--border)'};">
          <div class="flex justify-between gap-2 text-xs font-bold">
            <span class="truncate">${esc(c.cinema)}</span>
            <span style="color: ${c.visits > 1 ? 'var(--accent)' : 'var(--ink-muted)'};">${c.visits}x</span>
          </div>
          <div class="text-xs mt-0.5" style="color: var(--ink-muted);">${esc(c.area)}, ${esc(c.screens.join(', '))}, ${fmtIntINR(c.spend)}</div>
        </button>
      `).join('');

      // End Credits Visual Persona Card
      const win = M.archetypes.winner;
      const artUrl = safeImgUrl(RAW.media && RAW.media.endCreditsArt);
      document.getElementById('catPersonaPanel').innerHTML = `
        <div class="grid grid-cols-1 md:grid-cols-12">
          <div class="md:col-span-4 relative min-h-[220px] bg-black">
            ${artUrl ? `<img src="${artUrl}" alt="End credits illustration" decoding="async" class="w-full h-full object-cover block" />` : ''}
          </div>
          <div class="md:col-span-8 p-6 flex flex-col justify-center space-y-3 bg-[#141413] text-white">
            <p class="text-xs font-bold tracking-[0.16em] text-[#2EA043] uppercase">End credits, selected from 8 cinephile archetypes</p>
            <h3 class="text-2xl sm:text-3xl font-bold">${esc(win.title)}</h3>
            <p class="text-sm text-white/90 font-medium">${esc(win.line)}</p>
            <p class="text-sm text-white/75 leading-relaxed">${esc(win.bio)}</p>
            <div class="pt-2 flex flex-wrap gap-1.5">
              ${M.archetypes.all.map((a, i) => `
                <span class="px-2 py-1 rounded-[4px] text-[11px] ${i === 0 ? 'bg-[#E50914] text-white font-bold' : 'bg-white/10 text-white/60'}">${esc(a.title.replace(/^The\s+/, ''))}</span>
              `).join('')}
            </div>
          </div>
        </div>
      `;

      // Screening Log Table
      document.getElementById('catLogBody').innerHTML = list.map(t => `
        <tr data-action="open-film" data-film="${esc(t.movieTitle)}" class="cursor-pointer" style="transition: background-color 120ms;">
          <td class="py-2.5 px-3.5">
            <div class="flex items-center gap-2.5">
              <img src="${t.poster}" alt="${esc(t.movieTitle)}" decoding="async" data-fallback-title="${esc(t.movieTitle)}" class="w-8 h-12 object-cover rounded-[4px] shrink-0" />
              <div class="min-w-0">
                <div class="font-bold truncate max-w-[180px]">${esc(t.movieTitle)}</div>
                <div class="text-xs" style="color: var(--ink-muted);">${esc(t.language)}, ${esc(t.format)}${t.releaseBadge ? `, ${esc(t.releaseBadge)}` : ''}</div>
              </div>
            </div>
          </td>
          <td class="py-2.5 px-3.5 whitespace-nowrap">
            <div>${esc(t.showDatePretty)}</div>
            <div class="text-xs" style="color: var(--ink-muted);">${esc(t.dayShort)}, ${esc(t.showTimeDisplay)}</div>
          </td>
          <td class="py-2.5 px-3.5">
            <div>${esc(t.cinema)}</div>
            <div class="text-xs" style="color: var(--ink-muted);">${esc(t.screen)}</div>
          </td>
          <td class="py-2.5 px-3.5 text-xs">
            <div class="font-medium">${esc(t.seatTier)}</div>
            <div style="color: var(--ink-muted);">${esc(t.seatLabels.join(', '))}</div>
          </td>
          <td class="py-2.5 px-3.5 text-xs">${esc(t.sourceLabel)}</td>
          <td class="py-2.5 px-3.5 text-right tabular-nums">
            <div class="font-bold">${fmtINR(spendMode === 'total' ? t.amountPaid : t.perSeat)}</div>
            ${t.discount > 0 ? `<div class="text-xs" style="color: var(--success);">Saved ${fmtINR(t.discount)}</div>` : ''}
          </td>
        </tr>
      `).join('');
      dirtyViews.catalogue = false;
    }

    function onMapPinClick(cinema) {
      const sel = document.getElementById('fCinema');
      sel.value = sel.value === cinema ? 'ALL' : cinema;
      if (activeView !== 'catalogue') setView('catalogue');
      renderCatalogue();
    }

    // =====================================================================
    // SEATS VIEW (BOOKMYSHOW LAYOUT + SEAT CHARACTER)
    // =====================================================================
    function renderSeatsView() {
      const sel = document.getElementById('seatFilterSel');
      const prev = sel.value || 'ALL';
      sel.innerHTML = `<option value="ALL">All ${M.summary.totalScreenings} screenings (${M.allSeats.length} seats)</option>` +
        M.screenings.map(s => `<option value="${s.screeningId}">${esc(s.movieTitle)}, ${s.showDatePretty} (${s.seatTier} ${s.seatLabels.join(', ')})</option>`).join('');
      if (Array.from(sel.options).some(o => o.value === prev)) sel.value = prev;

      const sc = M.seatChar;
      document.getElementById('seatPersonaBanner').innerHTML = `
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div class="max-w-xl">
            <p class="text-xs font-bold uppercase tracking-wider" style="color: var(--accent);">Your seating character</p>
            <h3 class="text-xl sm:text-2xl font-bold mt-1">${sc.title}</h3>
            <p class="text-xs sm:text-sm mt-1.5 leading-relaxed" style="color: var(--ink-muted);">${sc.note}</p>
          </div>
          <div class="flex gap-3 shrink-0">
            <div class="rounded-[8px] px-4 py-2.5 text-center" style="background: var(--surface);">
              <div class="text-xl font-bold tabular-nums">${sc.pctCenter}%</div>
              <div class="text-xs" style="color: var(--ink-muted);">Center seats</div>
            </div>
            <div class="rounded-[8px] px-4 py-2.5 text-center" style="background: var(--surface);">
              <div class="text-xl font-bold tabular-nums">Row ${M.hotRows[0] ? M.hotRows[0].row : 'None'}</div>
              <div class="text-xs" style="color: var(--ink-muted);">Top row</div>
            </div>
          </div>
        </div>
      `;

      document.getElementById('bmsSeatGrid').innerHTML = buildBmsSeatMapHTML(M.allSeats, sel.value, false);

      const zRows = [
        ['Golden Middle (Rows E to J)', sc.pctMid, sc.depth['Golden Middle']],
        ['Back Bencher and Royal', sc.pctBack, sc.depth['Back Bencher']],
        ['First Bencher (Rows A to D)', sc.pctFront, sc.depth['First Bencher']],
        ['Center Sweet Spot (Seats 4 to 13)', sc.pctCenter, sc.lat['Center Sweet Spot']],
      ];
      document.getElementById('seatZoneBars').innerHTML = zRows.map(([k, pct, cnt]) => `
        <div>
          <div class="flex justify-between text-xs mb-1">
            <span>${k}</span>
            <span class="tabular-nums" style="color: var(--ink-muted);">${cnt} (${pct}%)</span>
          </div>
          <div class="w-full h-1.5 rounded-full overflow-hidden" style="background: var(--surface);">
            <div class="h-full" style="width:${pct}%; background: var(--accent);"></div>
          </div>
        </div>
      `).join('');

      document.getElementById('seatClassList').innerHTML = M.seatTiers.map(t => `
        <div class="flex justify-between py-1 border-b last:border-0" style="border-color: var(--border);">
          <span class="font-medium">${t.tier}</span>
          <span class="tabular-nums" style="color: var(--ink-muted);">${t.count} seats (${t.pct}%)</span>
        </div>
      `).join('');
    }

    function inspectBmsSeat(key) {
      const hits = window.__bmsLookup ? window.__bmsLookup.get(key) : null;
      if (!hits || !hits.length) return;
      const box = document.getElementById('seatStubBox');
      if (!box) return;
      box.innerHTML = hits.map(h => `
        <div class="flex items-start gap-3">
          <img src="${h.screening.poster}" alt="${esc(h.screening.movieTitle)}" decoding="async" data-fallback-title="${esc(h.screening.movieTitle)}" class="w-11 h-16 object-cover rounded-[4px] shrink-0" />
          <div class="min-w-0">
            <div class="text-xs font-bold" style="color: var(--accent);">${h.tier}, seat ${h.raw}</div>
            <div class="text-xs font-bold mt-0.5" style="color: var(--ink);">${esc(h.screening.movieTitle)}</div>
            <div class="text-xs mt-0.5" style="color: var(--ink-muted);">${h.depth}, ${h.lateral}</div>
            <div class="text-xs mt-0.5" style="color: var(--ink-dim);">${h.screening.showDatePretty}, ${esc(h.screening.cinema)}</div>
          </div>
        </div>
      `).join('<hr class="my-2.5" style="border-color: var(--border);" />');
    }

    // =====================================================================
    // FILM DETAIL MODAL
    // =====================================================================
    function openFilmModal(title) {
      const visits = M.screenings.filter(s => s.movieTitle === title);
      if (!visits.length) return;
      const f = visits[0];
      document.getElementById('filmModalBody').innerHTML = `
        <div class="relative h-56 bg-black overflow-hidden flex items-end p-5 text-white">
          <img src="${f.poster}" alt="${esc(f.movieTitle)}" decoding="async" data-fallback-title="${esc(f.movieTitle)}" class="absolute inset-0 w-full h-full object-cover opacity-55" />
          <div class="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent"></div>
          <div class="relative z-10">
            <div class="text-xs text-[#2EA043] font-bold mb-1">${visits.length > 1 ? `Watched ${visits.length} times in 2026` : '2026 theatrical'}</div>
            <h3 class="text-2xl font-bold">${esc(f.movieTitle)}</h3>
            <p class="text-xs text-white/80 mt-0.5">${esc(f.director)}, ${f.runtimeMin} mins, ${f.censorRating}</p>
          </div>
        </div>
        <div class="p-5 space-y-4">
          <p class="text-sm leading-relaxed" style="color: var(--ink-secondary);">${esc(f.tagline)}</p>
          <div class="flex flex-wrap gap-1.5 text-xs">
            ${f.genres.map(g => `<span class="px-2 py-0.5 rounded-[4px]" style="background: var(--surface);">${g}</span>`).join('')}
            <span class="px-2 py-0.5 rounded-[4px]" style="background: var(--surface);">${f.language}, ${f.format}</span>
          </div>
          <div class="space-y-2.5">
            ${visits.map((v, i) => `
              <div class="ticket-stub p-3.5 text-xs space-y-1">
                <div class="flex justify-between font-bold">
                  <span>Sitting ${i + 1}: ${v.dayShort}, ${v.showDatePretty} at ${v.showTimeDisplay}</span>
                  <span class="tabular-nums">${fmtINR(v.amountPaid)}</span>
                </div>
                <div style="color: var(--ink-muted);">${esc(v.cinema)} (${v.screen}), ${v.seatTier}: ${v.seatLabels.join(', ')}</div>
                <div style="color: var(--ink-dim);">App: ${v.sourceLabel}. Booking ID: ${v.bookingIds.join(', ')}.${v.discount > 0 ? ` Saved ${fmtINR(v.discount)}.` : ''}</div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
      const mod = document.getElementById('filmModal');
      mod.classList.remove('hidden');
      mod.classList.add('flex');
    }

    // =====================================================================
    // CUTTING ROOM FLOOR (BOTTOM ORDER CURATION + INSTANT RELOAD)
    // =====================================================================
    function renderCuttingRoom() {
      const total = RAW.orders.length;
      const dCnt = draftIds.size;
      const cCnt = committedIds.size;
      const pending = dCnt !== cCnt || Array.from(draftIds).some(id => !committedIds.has(id));

      document.getElementById('navOrderCount').textContent = `${cCnt} / ${total} orders`;
      document.getElementById('cutStatusText').innerHTML = pending
        ? `<strong>Pending cut:</strong> ${dCnt} of ${total} orders checked. Select Reload wrap to apply.`
        : `Active cut: <strong>${cCnt} of ${total} orders</strong> (${M.summary.totalScreenings} screenings, ${M.summary.uniqueFilms} films).`;

      const btn = document.getElementById('reloadWrapBtn');
      btn.disabled = dCnt === 0;
      btn.textContent = dCnt === 0 ? 'Keep at least 1 order' : (pending ? `Reload wrap (${dCnt})` : 'Reload wrap');

      const srcWrap = document.getElementById('cutSourceBtns');
      if (srcWrap) {
        const distinctSources = [];
        const seenSrc = new Set();
        RAW.orders.forEach(o => {
          if (!seenSrc.has(o.source)) {
            seenSrc.add(o.source);
            distinctSources.push({ src: o.source, label: o.sourceLabel });
          }
        });
        if (distinctSources.length > 1) {
          srcWrap.innerHTML = distinctSources.slice(0, 4).map(s =>
            `<button data-cut-src="${esc(s.src)}" class="btn-muted px-3 py-2 text-xs cursor-pointer">${esc(s.label)} only</button>`
          ).join('');
          srcWrap.querySelectorAll('[data-cut-src]').forEach(el => {
            el.addEventListener('click', () => {
              const target = el.dataset.cutSrc;
              draftIds = new Set(RAW.orders.filter(o => o.source === target).map(o => o.orderUid));
              renderCuttingRoom();
            });
          });
        } else {
          srcWrap.innerHTML = '';
        }
      }

      const footerSum = document.getElementById('cutFooterSummary');
      if (footerSum) {
        const appNames = (RAW.meta.scannedApps || []).map(a => a.name).filter(Boolean);
        footerSum.textContent = appNames.length
          ? `Scanned ${getYear()} Gmail tickets across ${appNames.join(', ')}. Non-movie events excluded.`
          : `Scanned ${getYear()} Gmail cinema tickets. Non-movie events excluded.`;
      }

      document.getElementById('cutAppsText').innerHTML = RAW.meta.scannedApps.map(a => `
        <span class="px-2 py-0.5 rounded-[4px]" style="background: var(--surface); color: ${a.ordersFound ? 'var(--ink)' : 'var(--ink-dim)'};">${esc(a.name)}: ${a.ordersFound}</span>
      `).join('');

      document.getElementById('cutOrdersGrid').innerHTML = RAW.orders.map(o => {
        const on = draftIds.has(o.orderUid);
        return `
          <label class="ticket-stub ${on ? '' : 'trimmed'} flex items-stretch overflow-hidden cursor-pointer select-none">
            <div class="flex items-center px-3" style="background: var(--surface);">
              <input type="checkbox" data-ord="${o.orderUid}" ${on ? 'checked' : ''} class="ord-chk w-4 h-4 accent-[#E50914] cursor-pointer" />
            </div>
            <div class="flex-1 p-3 min-w-0">
              <div class="flex justify-between gap-2 text-xs font-bold">
                <span class="truncate">${esc(o.movieTitle)}</span>
                <span class="shrink-0 font-normal" style="color: var(--ink-muted);">${o.sourceLabel}</span>
              </div>
              <div class="text-xs mt-0.5" style="color: var(--ink-muted);">${o.dayShort}, ${o.showDatePretty} at ${o.showTimeDisplay}</div>
              <div class="text-xs truncate" style="color: var(--ink-dim);">${esc(o.cinema)} (${o.screen})</div>
              <div class="flex justify-between mt-1.5 pt-1.5 border-t text-xs" style="border-color: var(--border);">
                <span>${o.seatTier}: ${o.seatLabels.join(', ')}</span>
                <span class="font-bold tabular-nums">${fmtINR(o.amountPaid)}</span>
              </div>
            </div>
          </label>
        `;
      }).join('');

      document.querySelectorAll('.ord-chk').forEach(el => {
        el.addEventListener('change', (e) => {
          const id = e.target.dataset.ord;
          if (e.target.checked) draftIds.add(id); else draftIds.delete(id);
          renderCuttingRoom();
        });
      });
    }

    function markAllDirty() {
      dirtyViews.reel = true;
      dirtyViews.catalogue = true;
      dirtyViews.seats = true;
      dirtyViews.studio = true;
    }

    function renderActiveView() {
      if (activeView === 'reel' && dirtyViews.reel) renderReel(currentReel);
      else if (activeView === 'catalogue' && dirtyViews.catalogue) renderCatalogue();
      else if (activeView === 'seats' && dirtyViews.seats) { renderSeatsView(); dirtyViews.seats = false; }
      else if (activeView === 'studio' && dirtyViews.studio) renderPoster(activeTpl);
    }

    function reloadWrap() {
      if (draftIds.size === 0) return;
      committedIds = new Set(draftIds);
      safeSet(STORE_ORDERS, JSON.stringify(Array.from(committedIds)));
      M = buildModel(committedIds);
      syncAllFilters();
      markAllDirty();
      currentReel = 0;
      renderCuttingRoom();
      renderActiveView();
      safeScrollTop();
    }

    function scrollToCut() {
      if (activeView !== 'catalogue') setView('catalogue');
      const el = document.getElementById('cuttingRoom');
      if (el) requestAnimationFrame(() => el.scrollIntoView({ behavior: 'smooth' }));
    }

    // =====================================================================
    // POSTER STUDIO (1080x1920 PNG, DEFAULT = 2026 POSTER WALL, CORS-SAFE)
    // =====================================================================
    const imgMemo = {};
    function loadImg(src) {
      const safe = safeImgUrl(src);
      if (!safe) return Promise.resolve(null);
      if (imgMemo[safe]) return Promise.resolve(imgMemo[safe]);
      return new Promise(res => {
        const tryLoad = (url, retried) => {
          const i = new Image();
          if (url.startsWith('https://')) i.crossOrigin = 'anonymous';
          i.decoding = 'async';
          i.onload = () => { imgMemo[safe] = i; res(i); };
          i.onerror = () => {
            if (!retried && safe.startsWith('https://')) {
              const bust = safe + (safe.includes('?') ? '&' : '?') + 'cr_cors=1';
              tryLoad(bust, true);
            } else {
              res(null);
            }
          };
          i.src = url;
        };
        tryLoad(safe, false);
      });
    }

    function rr(ctx, x, y, w, h, r) {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
    }

    function wrapTxt(ctx, text, x, y, maxW, lh, maxL) {
      const words = String(text || '').split(' ');
      let line = '', count = 0;
      for (const w of words) {
        const test = line ? line + ' ' + w : w;
        if (ctx.measureText(test).width > maxW && line) {
          ctx.fillText(line, x, y + count * lh);
          line = w; count++;
          if (count >= maxL - 1) break;
        } else line = test;
      }
      if (line && count < maxL) ctx.fillText(line, x, y + count * lh);
    }

    function drawFallbackPosterCanvas(ctx, x, y, w, h, f) {
      ctx.save();
      rr(ctx, x, y, w, h, 8);
      ctx.clip();
      const grd = ctx.createLinearGradient(x, y, x + w, y + h);
      grd.addColorStop(0, '#221515');
      grd.addColorStop(1, '#0E0E0E');
      ctx.fillStyle = grd;
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = '#E50914';
      ctx.fillRect(x, y, w, 6);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 22px Helvetica Neue, Arial, sans-serif';
      wrapTxt(ctx, f.movieTitle, x + 16, y + 120, w - 32, 28, 4);
      ctx.fillStyle = '#9A9A94';
      ctx.font = '600 15px Helvetica Neue, Arial, sans-serif';
      ctx.fillText(`${f.language} | ${f.runtimeMin}m`, x + 16, y + h - 22);
      ctx.restore();
    }

    let posterRenderSeq = 0;
    async function renderPoster(tpl) {
      const seq = ++posterRenderSeq;
      activeTpl = tpl;
      document.querySelectorAll('.pill-btn[data-tpl]').forEach(b => b.classList.toggle('active', b.dataset.tpl === tpl));

      const posters = tpl === 'wall' ? await Promise.all(M.films.slice(0, 12).map(f => loadImg(f.poster))) : [];
      const endArt = tpl === 'credits' ? await loadImg(RAW.media && RAW.media.endCreditsArt) : null;
      if (seq !== posterRenderSeq) return;

      const canvas = document.getElementById('shareCanvas');
      const ctx = canvas.getContext('2d');
      const W = 1080, H = 1920;
      const s = M.summary;
      const usr = getUserName().toUpperCase();
      const cty = getCity().toUpperCase();
      const yr = getYear();

      ctx.fillStyle = '#0B0B0B';
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = '#E50914';
      ctx.fillRect(0, 0, W, 10);

      ctx.fillStyle = '#E50914';
      ctx.font = '700 42px Helvetica Neue, Arial, sans-serif';
      ctx.fillText('CURTAIN RAISER', 72, 106);
      ctx.fillStyle = '#9A9A94';
      ctx.font = '500 24px Helvetica Neue, Arial, sans-serif';
      ctx.fillText(`${usr}  |  ${cty}  |  ${yr}`, 72, 144);

      if (tpl === 'wall') {
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '700 66px Helvetica Neue, Arial, sans-serif';
        ctx.fillText(`${yr} Poster Wall`, 72, 248);
        ctx.fillStyle = '#B3B3B3';
        ctx.font = '500 28px Helvetica Neue, Arial, sans-serif';
        ctx.fillText(`${s.uniqueFilms} films, ${s.totalScreenings} screenings, ${s.hours}h ${s.remMins}m in theatres`, 72, 298);

        const cols = 4, pW = 216, pH = 320, gx = 24, gy = 76;
        M.films.slice(0, 12).forEach((f, i) => {
          const r = Math.floor(i / cols), c = i % cols;
          const x = 72 + c * (pW + gx), y = 356 + r * (pH + gy);
          const im = posters[i];
          if (im) {
            try {
              ctx.save(); rr(ctx, x, y, pW, pH, 8); ctx.clip();
              ctx.drawImage(im, x, y, pW, pH); ctx.restore();
            } catch (_) {
              drawFallbackPosterCanvas(ctx, x, y, pW, pH, f);
            }
          } else {
            drawFallbackPosterCanvas(ctx, x, y, pW, pH, f);
          }
          ctx.fillStyle = '#FFFFFF';
          ctx.font = '700 20px Helvetica Neue, Arial, sans-serif';
          ctx.fillText(f.movieTitle.length > 17 ? f.movieTitle.slice(0, 16) + '...' : f.movieTitle, x, y + pH + 28);
          ctx.fillStyle = '#8C8C85';
          ctx.font = '500 18px Helvetica Neue, Arial, sans-serif';
          ctx.fillText(`${f.language}, ${f.runtimeMin}m${f.watchCount > 1 ? ', ' + f.watchCount + 'x' : ''}`, x, y + pH + 52);
        });

        rr(ctx, 72, 1580, 936, 175, 14);
        ctx.fillStyle = '#181817'; ctx.fill();
        ctx.strokeStyle = '#2F2F2C'; ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = '#2EA043';
        ctx.font = '700 24px Helvetica Neue, Arial, sans-serif';
        ctx.fillText(M.archetypes.winner.title.toUpperCase(), 106, 1636);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '700 32px Helvetica Neue, Arial, sans-serif';
        ctx.fillText(`${M.seatChar.title}  |  ${s.distinctCinemas} Theatres  |  ${fmtIntINR(s.totalPaid)}`, 106, 1692);
        ctx.fillStyle = '#9A9A94';
        ctx.font = '500 24px Helvetica Neue, Arial, sans-serif';
        const appsStr = Object.keys(M.appCounts).join(' and ') || 'cinema apps';
        ctx.fillText(`Saved ${fmtIntINR(s.totalDiscounts)} across ${appsStr}`, 106, 1734);
      } else if (tpl === 'credits') {
        if (endArt) {
          ctx.save(); rr(ctx, 72, 190, 936, 860, 16); ctx.clip();
          ctx.drawImage(endArt, 72, 190, 936, 860); ctx.restore();
          const grd = ctx.createLinearGradient(0, 650, 0, 1050);
          grd.addColorStop(0, 'rgba(11,11,11,0)');
          grd.addColorStop(1, 'rgba(11,11,11,1)');
          ctx.fillStyle = grd;
          ctx.fillRect(72, 650, 936, 405);
        }
        ctx.fillStyle = '#2EA043';
        ctx.font = '700 26px Helvetica Neue, Arial, sans-serif';
        ctx.fillText('END CREDITS ARCHETYPE (1 OF 8)', 72, 1110);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '700 70px Helvetica Neue, Arial, sans-serif';
        ctx.fillText(M.archetypes.winner.title, 72, 1196);
        ctx.fillStyle = '#D4D4D0';
        ctx.font = '400 30px Helvetica Neue, Arial, sans-serif';
        wrapTxt(ctx, M.archetypes.winner.bio, 72, 1265, 936, 44, 4);

        const stats = [
          ['Screenings', `${s.totalScreenings} (${s.uniqueFilms} films)`],
          ['Runtime', `${s.hours}h ${s.remMins}m`],
          ['Seat Character', M.seatChar.title],
          ['Top Genre', M.genres[0] ? M.genres[0].genre : 'Cinema'],
        ];
        stats.forEach(([k, v], i) => {
          const x = 72 + (i % 2) * 480, y = 1495 + Math.floor(i / 2) * 145;
          rr(ctx, x, y, 456, 124, 12);
          ctx.fillStyle = '#181817'; ctx.fill();
          ctx.fillStyle = '#9A9A94'; ctx.font = '500 22px Helvetica Neue, Arial, sans-serif'; ctx.fillText(k, x + 26, y + 44);
          ctx.fillStyle = '#FFFFFF'; ctx.font = '700 34px Helvetica Neue, Arial, sans-serif'; ctx.fillText(v, x + 26, y + 96);
        });
      } else if (tpl === 'seats') {
        ctx.fillStyle = '#9A9A94'; ctx.font = '700 26px Helvetica Neue, Arial, sans-serif';
        ctx.fillText(`SEAT PLACEMENT AND ${cty} CIRCUIT`, 72, 238);
        ctx.fillStyle = '#FFFFFF'; ctx.font = '700 68px Helvetica Neue, Arial, sans-serif';
        ctx.fillText(M.seatChar.title, 72, 326);
        ctx.fillStyle = '#2EA043'; ctx.font = '700 28px Helvetica Neue, Arial, sans-serif';
        ctx.fillText(M.seatChar.label, 72, 376);
        ctx.fillStyle = '#D4D4D0'; ctx.font = '400 28px Helvetica Neue, Arial, sans-serif';
        wrapTxt(ctx, M.seatChar.note, 72, 434, 936, 40, 3);

        const bars = [
          ['Golden Middle (Rows E to J)', M.seatChar.pctMid],
          ['Back Bencher and Royal', M.seatChar.pctBack],
          ['First Bencher (Rows A to D)', M.seatChar.pctFront],
          ['Center Sweet Spot Seats', M.seatChar.pctCenter],
        ];
        bars.forEach(([lbl, pct], i) => {
          const y = 630 + i * 114;
          ctx.fillStyle = '#FFFFFF'; ctx.font = '700 26px Helvetica Neue, Arial, sans-serif'; ctx.fillText(lbl, 72, y);
          ctx.fillStyle = '#9A9A94'; ctx.fillText(`${pct}%`, 940, y);
          rr(ctx, 72, y + 20, 936, 22, 6); ctx.fillStyle = '#262624'; ctx.fill();
          rr(ctx, 72, y + 20, Math.max(14, Math.round(936 * pct / 100)), 22, 6); ctx.fillStyle = i === 3 ? '#2EA043' : '#E50914'; ctx.fill();
        });

        ctx.fillStyle = '#9A9A94'; ctx.font = '700 24px Helvetica Neue, Arial, sans-serif';
        ctx.fillText(`${cty} THEATRES (${s.distinctCinemas} VENUES)`, 72, 1140);
        M.cinemas.slice(0, 7).forEach((c, i) => {
          const y = 1200 + i * 80;
          rr(ctx, 72, y - 36, 936, 62, 8); ctx.fillStyle = '#181817'; ctx.fill();
          ctx.fillStyle = '#FFFFFF'; ctx.font = '500 26px Helvetica Neue, Arial, sans-serif'; ctx.fillText(`${c.cinema} (${c.area})`, 98, y + 4);
          ctx.fillStyle = c.visits > 1 ? '#E50914' : '#9A9A94'; ctx.font = '700 26px Helvetica Neue, Arial, sans-serif'; ctx.fillText(`${c.visits}x`, 948, y + 4);
        });
      } else {
        ctx.fillStyle = '#9A9A94'; ctx.font = '700 26px Helvetica Neue, Arial, sans-serif';
        ctx.fillText(`${yr} BOX OFFICE STUB`, 72, 238);
        ctx.fillStyle = '#FFFFFF'; ctx.font = '700 92px Helvetica Neue, Arial, sans-serif';
        ctx.fillText(fmtINR(s.totalPaid), 72, 348);
        ctx.fillStyle = '#B3B3B3'; ctx.font = '500 28px Helvetica Neue, Arial, sans-serif';
        ctx.fillText(`${s.totalTickets} tickets across ${s.totalScreenings} shows. Personal 1-seat share: ${fmtINR(s.myShare)}.`, 72, 404);

        rr(ctx, 72, 490, 936, 210, 14); ctx.fillStyle = '#181817'; ctx.fill(); ctx.strokeStyle = '#2F2F2C'; ctx.stroke();
        ctx.fillStyle = '#9A9A94'; ctx.font = '700 26px Helvetica Neue, Arial, sans-serif'; ctx.fillText('BOOKING AND CONVENIENCE FEES', 108, 554);
        ctx.fillStyle = '#FFFFFF'; ctx.font = '700 72px Helvetica Neue, Arial, sans-serif'; ctx.fillText(fmtINR(s.totalFees), 108, 650);

        rr(ctx, 72, 740, 936, 250, 14); ctx.fillStyle = '#181817'; ctx.fill(); ctx.strokeStyle = '#2EA043'; ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = '#2EA043'; ctx.font = '700 26px Helvetica Neue, Arial, sans-serif'; ctx.fillText('PASS AND CARD DISCOUNTS SAVED', 108, 804);
        ctx.fillStyle = '#2EA043'; ctx.font = '700 80px Helvetica Neue, Arial, sans-serif'; ctx.fillText(fmtINR(s.totalDiscounts), 108, 906);
        ctx.fillStyle = '#FFFFFF'; ctx.font = '500 28px Helvetica Neue, Arial, sans-serif';
        ctx.fillText(s.netFeeBeat >= 0 ? `Ahead of booking fees by ${fmtINR(s.netFeeBeat)}` : 'Smart savings applied across orders', 108, 956);
      }

      ctx.fillStyle = '#262624'; ctx.fillRect(72, 1806, 936, 2);
      ctx.fillStyle = '#8C8C85'; ctx.font = '500 22px Helvetica Neue, Arial, sans-serif';
      ctx.fillText(`MAKE YOURS  |  rohithraj.github.io/curtain-raiser`, 72, 1858);
      ctx.fillStyle = '#E50914'; ctx.font = '700 24px Helvetica Neue, Arial, sans-serif';
      ctx.fillText('FINAL CUT', 886, 1858);

      dirtyViews.studio = false;
      const names = { wall: `${yr} Poster Wall`, credits: 'End Credits', seats: 'Seat and Map', ledger: 'Box Office Stub' };
      document.getElementById('studioStatus').textContent = `Shares your ${names[tpl]} image, wrap text, link, and copy prompt`;
    }

    // =====================================================================
    // NAVIGATION, FILTERS, PUBLIC DEMO PROMPT & BOOTSTRAP
    // =====================================================================
    let lastExploreView = 'catalogue';
    function setView(v) {
      if (v === 'explore') v = lastExploreView;
      if (v === 'catalogue' || v === 'seats') lastExploreView = v;
      activeView = v;
      ['reel', 'catalogue', 'seats', 'studio'].forEach(id => {
        const sec = document.getElementById('view-' + id);
        const on = id === v;
        sec.classList.toggle('hidden', !on);
        sec.classList.toggle('view-enter', on);
      });
      const cut = document.getElementById('cuttingRoom');
      if (cut) cut.classList.toggle('hidden', v !== 'catalogue');

      document.querySelectorAll('.nav-tab').forEach(b => {
        const on = b.dataset.view === v;
        if (b.classList.contains('nav-tab-share')) {
          b.style.background = on ? 'var(--accent)' : 'rgba(212, 8, 19, 0.1)';
          b.style.color = on ? '#FFFFFF' : 'var(--accent)';
          b.style.border = '1px solid rgba(212, 8, 19, 0.45)';
          b.style.borderBottom = '1px solid rgba(212, 8, 19, 0.45)';
        } else {
          b.style.color = on ? 'var(--ink)' : 'var(--ink-muted)';
          b.style.fontWeight = on ? '700' : '400';
          b.style.borderBottom = on ? '2px solid var(--accent)' : '2px solid transparent';
        }
      });
      document.querySelectorAll('.mob-tab').forEach(b => {
        const tv = b.dataset.view;
        if (b.classList.contains('mob-tab-share')) {
          const on = v === 'studio';
          b.style.background = 'var(--accent)';
          b.style.color = '#FFFFFF';
          b.style.opacity = on ? '1' : '0.94';
          b.style.boxShadow = on ? '0 0 0 3px rgba(212, 8, 19, 0.22), 0 6px 18px rgba(212, 8, 19, 0.40)' : '0 4px 14px rgba(212, 8, 19, 0.28)';
        } else {
          const on = (tv === 'explore') ? (v === 'catalogue' || v === 'seats') : (tv === v);
          b.style.color = on ? 'var(--accent)' : 'var(--ink-muted)';
          b.style.fontWeight = on ? '700' : '500';
        }
      });
      if (v !== 'reel') stopAuto();
      renderActiveView();
      safeScrollTop();
    }

    function syncAllFilters() {
      const appSel = document.getElementById('fApp');
      const curApp = appSel.value || 'ALL';
      const appMap = new Map();
      M.screenings.forEach(s => { if (!appMap.has(s.source)) appMap.set(s.source, s.sourceLabel); });
      appSel.innerHTML = '<option value="ALL">All apps</option>' +
        Array.from(appMap.entries()).map(([k, lbl]) => `<option value="${esc(k)}">${esc(lbl)}</option>`).join('');
      if (Array.from(appSel.options).some(o => o.value === curApp)) appSel.value = curApp;

      const langSel = document.getElementById('fLang');
      const curLang = langSel.value || 'ALL';
      const langs = Array.from(new Set(M.screenings.map(s => s.language))).sort();
      langSel.innerHTML = '<option value="ALL">All languages</option>' +
        langs.map(l => `<option value="${esc(l)}">${esc(l)}</option>`).join('');
      if (Array.from(langSel.options).some(o => o.value === curLang)) langSel.value = curLang;

      const cinSel = document.getElementById('fCinema');
      const curCin = cinSel.value || 'ALL';
      cinSel.innerHTML = `<option value="ALL">All ${M.cinemas.length} theatres</option>` +
        M.cinemas.map(c => `<option value="${esc(c.cinema)}">${esc(c.cinema)} (${c.visits}x)</option>`).join('');
      if (Array.from(cinSel.options).some(o => o.value === curCin)) cinSel.value = curCin;
    }

    function copyTextSafe(text, btn, originalLabel, doneLabel) {
      const done = () => {
        if (btn) {
          btn.textContent = doneLabel || 'Copied! Paste in your LLM';
          setTimeout(() => { btn.textContent = originalLabel; }, 2400);
        }
      };
      if (navigator && navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
      } else {
        fallbackCopy(text, done);
      }
    }

    function fallbackCopy(text, onDone) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (_) {}
      document.body.removeChild(ta);
      if (onDone) onDone();
    }

    function getPublicSiteBase() {
      const configured = RAW && RAW.meta && typeof RAW.meta.siteUrl === 'string' ? RAW.meta.siteUrl.trim() : '';
      if (/^https:\/\/[^\s"'<>]+$/i.test(configured)) {
        return configured.replace(/\/+$/, '') + '/';
      }
      if (typeof window !== 'undefined' && window.location && window.location.protocol === 'https:' && /\.github\.io$/i.test(window.location.hostname || '')) {
        try {
          return new URL('./', window.location.href).href.replace(/\/(?:view|poster)\/$/, '/');
        } catch (_) {}
      }
      return 'https://rohithraj.github.io/curtain-raiser/';
    }

    function encodeSharePayload(tpl) {
      const s = M.summary;
      const payload = {
        v: 1,
        t: ['wall', 'credits', 'seats', 'ledger'].includes(tpl) ? tpl : 'wall',
        u: String(getUserName()).slice(0, 32),
        c: String(getCity()).slice(0, 32),
        y: getYear(),
        cur: String(getCurrency()).slice(0, 8),
        s: [
          s.uniqueFilms,
          s.totalScreenings,
          s.hours,
          s.remMins,
          s.distinctCinemas,
          s.totalTickets,
          Math.round(s.totalPaid || 0),
          Math.round(s.myShare || 0),
          Math.round(s.totalFees || 0),
          Math.round(s.totalDiscounts || 0),
          Math.round(s.netFeeBeat || 0),
        ],
        a: [
          String(M.archetypes.winner.title || '').slice(0, 48),
          String(M.archetypes.winner.bio || '').slice(0, 220),
        ],
        sc: [
          String(M.seatChar.title || '').slice(0, 48),
          String(M.seatChar.label || '').slice(0, 64),
          String(M.seatChar.note || '').slice(0, 180),
          M.seatChar.pctMid || 0,
          M.seatChar.pctBack || 0,
          M.seatChar.pctFront || 0,
          M.seatChar.pctCenter || 0,
        ],
        g: String((M.genres[0] && M.genres[0].genre) || 'Cinema').slice(0, 32),
        apps: Object.keys(M.appCounts || {}).slice(0, 5),
        f: M.films.slice(0, 12).map(f => [
          String(f.movieTitle || '').slice(0, 48),
          String(f.language || '').slice(0, 20),
          Math.round(f.runtimeMin || 0),
          f.watchCount || 1,
        ]),
        cin: M.cinemas.slice(0, 7).map(c => [
          String(c.cinema || '').slice(0, 56),
          String(c.area || '').slice(0, 32),
          c.visits || 1,
        ]),
      };
      const raw = JSON.stringify(payload);
      return btoa(unescape(encodeURIComponent(raw))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    }

    function buildPosterShareUrl(tpl) {
      return getPublicSiteBase() + 'poster/#d=' + encodeSharePayload(tpl || activeTpl);
    }

    function buildCreateOwnUrl() {
      return getPublicSiteBase() + '#make';
    }

    function buildPosterShareCaption() {
      const s = M.summary;
      const yr = getYear();
      const city = getCity();
      const topCinema = (M.cinemas && M.cinemas[0]) ? M.cinemas[0].cinema : '';
      const pctCenter = M.seatChar && typeof M.seatChar.pctCenter === 'number' ? M.seatChar.pctCenter : 0;
      const seatSub = pctCenter > 0 ? ` (${pctCenter}% center seats)` : '';
      const filmWord = s.uniqueFilms === 1 ? 'film' : 'films';
      const ticketWord = s.totalTickets === 1 ? 'ticket' : 'tickets';
      const theatreWord = s.distinctCinemas === 1 ? 'theatre' : 'theatres';

      let feeVerdict = '';
      if (s.netFeeBeat > 0 && s.totalDiscounts > 0) {
        feeVerdict = `Saved *${fmtIntINR(s.totalDiscounts)}* in offers — actually beat convenience fees by *${fmtIntINR(s.netFeeBeat)}* 😎`;
      } else if (s.totalFees > 0) {
        feeVerdict = `Paid *${fmtIntINR(s.totalFees)}* in convenience fees just to book seats 😭`;
      } else if (M.rewatches && M.rewatches[0]) {
        feeVerdict = `Went back for *${M.rewatches[0].movieTitle}* ${M.rewatches[0].watchCount}x — zero regrets 🍿`;
      } else {
        feeVerdict = `Averaged *${fmtIntINR(s.avgPerTicket)}* a ticket across ${s.distinctCinemas} ${theatreWord} 🎟️`;
      }

      const lines = [
        `🎬 *My ${yr} Cinema Wrapped*`,
        '',
        `Turns out I spent *${s.hours}h ${s.remMins}m* sitting in dark rooms across ${s.distinctCinemas} ${city} ${theatreWord} this year (${s.uniqueFilms} ${filmWord}, ${s.totalTickets} ${ticketWord}).`,
        '',
        `🏆 *Title Won:* ${M.archetypes.winner.title}`,
        `💺 *Seat DNA:* ${M.seatChar.title}${seatSub}`,
      ];
      if (topCinema) lines.push(`🏛️ *Basically Paying Rent At:* ${topCinema}`);
      lines.push(`💸 *Convenience Fee Verdict:* ${feeVerdict}`);
      return lines.join('\n');
    }

    function buildPosterShareMessage() {
      const websiteUrl = getPublicSiteBase();
      const promptText = getUniversalPrompt();
      return [
        buildPosterShareCaption(),
        '',
        `Beat my stats 👀 Preview & make yours: ${websiteUrl}`,
        '',
        `Or copy & paste this prompt directly into Claude, ChatGPT, or Gemini (with Gmail connected):`,
        '',
        promptText,
      ].join('\n');
    }

    function canvasToPngBlob(canvas) {
      return new Promise((resolve) => {
        try {
          if (canvas.toBlob) {
            canvas.toBlob((blob) => resolve(blob || null), 'image/png');
          } else {
            resolve(null);
          }
        } catch (_) {
          resolve(null);
        }
      });
    }

    async function sharePosterCard(btn) {
      const statusEl = document.getElementById('studioStatus');
      const canvas = document.getElementById('shareCanvas');
      const websiteUrl = getPublicSiteBase();
      const fullMessage = buildPosterShareMessage();
      const title = `${getUserName()}'s Curtain Raiser ${getYear()}`;
      const filename = `Curtain-Raiser-${getYear()}-${activeTpl}.png`;

      const blob = await canvasToPngBlob(canvas);
      if (blob && typeof File === 'function' && navigator && navigator.share) {
        const file = new File([blob], filename, { type: 'image/png' });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          try {
            await navigator.share({ files: [file], title, text: fullMessage });
            if (statusEl) statusEl.textContent = 'Shared 9:16 poster image, wrap text, website link & copy prompt';
            return;
          } catch (err) {
            if (err && err.name === 'AbortError') return;
          }
        }
      }

      if (navigator && navigator.share) {
        try {
          await navigator.share({ title, text: fullMessage, url: websiteUrl });
          if (statusEl) statusEl.textContent = 'Shared wrap text, website link & copy prompt';
          return;
        } catch (err) {
          if (err && err.name === 'AbortError') return;
        }
      }

      // Desktop fallback: download PNG + copy full wrap text, website link & copy prompt
      try {
        const a = document.createElement('a');
        a.download = filename;
        a.href = canvas.toDataURL('image/png');
        a.click();
      } catch (_) {}
      const lblEl = (btn && btn.querySelector) ? (btn.querySelector('span') || btn) : btn;
      copyTextSafe(fullMessage, lblEl, 'Share poster', 'Poster saved & text copied!');
      if (statusEl) statusEl.textContent = 'Saved 1080x1920 PNG and copied wrap text, website link & copy prompt for WhatsApp/social media';
    }

    function setupDemoControls() {
      const isDemo = Boolean(RAW.meta && RAW.meta.isPublicDemo);
      const banner = document.getElementById('demoBanner');
      if (!banner) return;
      banner.classList.toggle('hidden', !isDemo);
      if (!isDemo) return;

      const promptText = getUniversalPrompt();
      const box = document.getElementById('promptPreviewBox');
      if (box) box.textContent = promptText;

      const copyBtn = document.getElementById('copyPromptBtn');
      if (copyBtn) {
        copyBtn.addEventListener('click', (e) => copyTextSafe(promptText, e.currentTarget, 'Copy prompt'));
      }

      // Deep link from shared poster invite: #make scrolls directly to the Copy Prompt box
      if (typeof window !== 'undefined' && window.location && window.location.hash === '#make') {
        setTimeout(() => {
          if (banner.scrollIntoView) banner.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 120);
      }
    }

    function init() {
      RAW = sanitizePayload(RAW);
      committedIds = loadOrders();
      draftIds = new Set(committedIds);
      document.documentElement.classList.add('light');
      document.title = (RAW.meta && !RAW.meta.isPublicDemo && RAW.meta.userName)
        ? `${getUserName()}'s Curtain Raiser ${getYear()}`
        : `Curtain Raiser ${getYear()}`;
      M = buildModel(committedIds);
      syncAllFilters();
      setupDemoControls();

      // Delegated global click handler (Zero inline onclick XSS surface!)
      document.addEventListener('click', (e) => {
        const el = e.target.closest('[data-action]');
        if (!el) return;
        const act = el.dataset.action;
        if (act === 'set-view') setView(el.dataset.view);
        else if (act === 'scroll-cut') scrollToCut();
        else if (act === 'render-reel') renderReel(parseInt(el.dataset.reel, 10) || 0);
        else if (act === 'open-film') openFilmModal(el.dataset.film);
        else if (act === 'map-pin') onMapPinClick(el.dataset.cinema);
        else if (act === 'inspect-seat') inspectBmsSeat(el.dataset.seat);
      });

      document.addEventListener('mouseover', (e) => {
        const el = e.target.closest('[data-action="inspect-seat"]');
        if (el) inspectBmsSeat(el.dataset.seat);
      });

      // Self-healing poster fallback: first heal broken/hallucinated URLs via curated HD or verified live resolver, then SVG fallback
      document.addEventListener('error', (e) => {
        const t = e.target;
        if (!t || t.tagName !== 'IMG') return;
        const title = t.dataset.fallbackTitle || t.alt || '';
        if (title && !t.dataset.healedOnce) {
          t.dataset.healedOnce = '1';
          const curated = lookupCuratedPoster(title);
          if (curated && t.src !== curated) {
            applyResolvedPosterInPlace(title, curated);
            return;
          }
          if (ENABLE_LIVE_POSTERS) {
            resolveSinglePosterLive(getFilmLookupMeta(title, getYear()), getYear()).then(liveUrl => {
              if (liveUrl && t.src !== liveUrl) {
                applyResolvedPosterInPlace(title, liveUrl);
              } else if (!t.dataset.fbApplied) {
                t.dataset.fbApplied = '1';
                t.src = makeFallbackPosterSVG(title || 'Cinema', '', '');
              }
            });
            return;
          }
        }
        if (!t.dataset.fbApplied) {
          t.dataset.fbApplied = '1';
          t.src = makeFallbackPosterSVG(title || 'Cinema', '', '');
        }
      }, true);

      // Mobile touch swipe navigation on 9:16 Reel Stage
      let touchX = null;
      const stage = document.getElementById('reelStage');
      if (stage) {
        stage.addEventListener('touchstart', (e) => { touchX = e.touches[0].clientX; }, { passive: true });
        stage.addEventListener('touchend', (e) => {
          if (touchX === null) return;
          const dx = e.changedTouches[0].clientX - touchX;
          touchX = null;
          if (Math.abs(dx) > 48) {
            if (dx < 0 && currentReel < 10) renderReel(currentReel + 1);
            else if (dx > 0 && currentReel > 0) renderReel(currentReel - 1);
          }
        }, { passive: true });
      }

      document.querySelectorAll('.nav-tab, .mob-tab').forEach(b => b.addEventListener('click', () => setView(b.dataset.view)));
      document.getElementById('navLogo').addEventListener('click', () => setView('reel'));
      document.getElementById('jumpCutBtn').addEventListener('click', scrollToCut);

      document.getElementById('reelPrevBtn').addEventListener('click', () => renderReel(currentReel - 1));
      document.getElementById('reelNextBtn').addEventListener('click', (e) => {
        if (e.currentTarget.dataset.nextMode === 'studio') setView('studio');
        else renderReel(currentReel + 1);
      });
      document.getElementById('reelShareBtn').addEventListener('click', () => setView('studio'));
      document.getElementById('reelAutoBtn').addEventListener('click', () => {
        if (autoTimer) { stopAuto(); }
        else {
          document.getElementById('reelAutoBtn').textContent = 'Auto: On';
          autoTimer = setInterval(() => {
            if (currentReel < 10) renderReel(currentReel + 1);
            else stopAuto();
          }, 5200);
        }
      });

      window.addEventListener('keydown', (e) => {
        const mod = document.getElementById('filmModal');
        if (mod && mod.classList.contains('flex')) {
          if (e.key === 'Escape') {
            mod.classList.add('hidden'); mod.classList.remove('flex');
          }
          return;
        }
        if (activeView === 'reel' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) {
          if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); if (currentReel < 10) renderReel(currentReel + 1); }
          if (e.key === 'ArrowLeft') { e.preventDefault(); if (currentReel > 0) renderReel(currentReel - 1); }
        }
      });

      ['fApp','fLang','fDay','fCinema','fSearch'].forEach(id => {
        document.getElementById(id).addEventListener('input', renderCatalogue);
        document.getElementById(id).addEventListener('change', renderCatalogue);
      });
      document.getElementById('modeTotal').addEventListener('click', () => { spendMode = 'total'; renderCatalogue(); });
      document.getElementById('modeShare').addEventListener('click', () => { spendMode = 'share'; renderCatalogue(); });
      document.getElementById('seatFilterSel').addEventListener('change', renderSeatsView);

      const closeMod = () => {
        const mod = document.getElementById('filmModal');
        mod.classList.add('hidden'); mod.classList.remove('flex');
      };
      document.getElementById('closeFilmModal').addEventListener('click', closeMod);
      document.getElementById('filmModal').addEventListener('click', (e) => { if (e.target.id === 'filmModal') closeMod(); });

      document.querySelectorAll('.pill-btn[data-tpl]').forEach(b => b.addEventListener('click', () => renderPoster(b.dataset.tpl)));
      const sharePosterBtn = document.getElementById('sharePosterBtn');
      if (sharePosterBtn) {
        sharePosterBtn.addEventListener('click', (e) => sharePosterCard(e.currentTarget));
      }

      document.getElementById('cutAllBtn').addEventListener('click', () => {
        draftIds = new Set(RAW.orders.map(o => o.orderUid)); renderCuttingRoom();
      });
      document.getElementById('reloadWrapBtn').addEventListener('click', reloadWrap);

      renderCuttingRoom();
      setView('reel');
      preloadAllReelMedia(M);
      hydrateMissingPostersLive();
    }

    init();
  }
  window.__mountCurtainRaiser = mountCurtainRaiser;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mountCurtainRaiser);
  else mountCurtainRaiser();
})();
