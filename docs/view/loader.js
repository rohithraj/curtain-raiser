/* Curtain Raiser 2026 Client-Side Hash Loader (100% browser-local, zero server upload)
 * Decodes personal wrapped data from window.location.hash in 3 formats:
 *   1) #z=<base64url(zlib/deflate(JSON))>  - compact Python/JS compressed JSON
 *   2) #d=<base64url(UTF-8 JSON)>          - uncompressed base64url JSON
 *   3) #u=<name>&c=<city>&y=2026&cur=<Rs.|USD>&o=<tilde-delimited order>&... - zero-Python URL-safe format
 */
(function () {
  'use strict';

  const PROMPT_TEXT = 'Follow every instruction in https://raw.githubusercontent.com/rohithraj/curtain-raiser/main/RUN.md to scan my 2026 Gmail cinema tickets and give me my personal Curtain Raiser 2026 link.';

  function b64urlToBytes(b64u) {
    const clean = String(b64u || '').trim().replace(/-/g, '+').replace(/_/g, '/');
    const pad = clean.length % 4 ? '='.repeat(4 - (clean.length % 4)) : '';
    const bin = atob(clean + pad);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  async function decompressBytes(bytes) {
    if (typeof DecompressionStream !== 'function') {
      throw new Error('Browser does not support DecompressionStream');
    }
    // Try standard zlib ('deflate'), then raw deflate ('deflate-raw'), then gzip
    for (const fmt of ['deflate', 'deflate-raw', 'gzip']) {
      try {
        const ds = new DecompressionStream(fmt);
        const writer = ds.writable.getWriter();
        writer.write(bytes);
        writer.close();
        const text = await new Response(ds.readable).text();
        if (text && text.trim().startsWith('{')) return text;
      } catch (_) {}
    }
    throw new Error('Could not decompress payload');
  }

  function decodePlus(s) {
    const raw = String(s || '').replace(/\+/g, ' ');
    try { return decodeURIComponent(raw); } catch (_) { return raw; }
  }

  function normalizeCurrency(raw) {
    const c = decodePlus(raw).trim();
    if (!c) return 'Rs. ';
    if (/^(?:rs\.?|inr)$/i.test(c)) return 'Rs. ';
    if (/^(?:usd|\$)$/i.test(c)) return '$';
    if (/^(?:gbp|£)$/i.test(c)) return '£';
    if (/^(?:eur|€)$/i.test(c)) return '€';
    if (/^rs\.?$/i.test(c)) return 'Rs. ';
    return c;
  }

  function expandCompactJson(obj) {
    if (!obj || typeof obj !== 'object') return null;
    // Already standard Curtain Raiser payload shape ({ meta, orders, ... })
    if (Array.isArray(obj.orders) && obj.orders.length) {
      obj.meta = obj.meta && typeof obj.meta === 'object' ? obj.meta : {};
      obj.meta.isPublicDemo = false;
      if (obj.meta.currencySymbol) obj.meta.currencySymbol = normalizeCurrency(obj.meta.currencySymbol);
      return obj;
    }
    // Ultra-compact keyed JSON shape ({ u, c, y, cur, apps, ex, cc, o: [...] })
    if (Array.isArray(obj.o) && obj.o.length) {
      const year = parseInt(obj.y, 10) || 2026;
      const city = String(obj.c || 'Your City');
      const cur = normalizeCurrency(obj.cur || 'Rs. ');
      const cinemaCoords = {};
      if (obj.cc && typeof obj.cc === 'object') {
        Object.entries(obj.cc).forEach(([name, val]) => {
          if (Array.isArray(val) && val.length >= 2) {
            cinemaCoords[name] = { lat: Number(val[0]), lng: Number(val[1]), area: String(val[2] || city) };
          } else if (val && typeof val === 'object') {
            cinemaCoords[name] = { lat: Number(val.lat), lng: Number(val.lng), area: String(val.area || city) };
          }
        });
      }
      const orders = obj.o.map((item) => {
        if (Array.isArray(item)) {
          return parseOrderFields(item.map(v => (v === null || v === undefined ? '' : String(v))), city, cinemaCoords);
        }
        return item;
      }).filter(Boolean);
      const scannedApps = Array.isArray(obj.apps)
        ? obj.apps.map(a => Array.isArray(a) ? { name: String(a[0]), ordersFound: Number(a[1]) || 0 } : a)
        : undefined;
      return {
        meta: {
          userName: String(obj.u || 'Cinephile'),
          city,
          year,
          currencySymbol: cur,
          isPublicDemo: false,
          scannedApps,
          excludedNonMovies: Array.isArray(obj.ex) ? obj.ex.map(String) : [],
        },
        cinemaCoords,
        posters: obj.p && typeof obj.p === 'object' ? obj.p : {},
        orders,
      };
    }
    return null;
  }

  function parseOrderFields(parts, city, cinemaCoords) {
    // Field order:
    // 0:title ~ 1:showDate ~ 2:showTime24 ~ 3:cinema ~ 4:screen ~ 5:format ~ 6:language
    // ~ 7:runtimeMin ~ 8:releaseDate ~ 9:ticketCount ~ 10:amountPaid ~ 11:convenienceFee
    // ~ 12:discount ~ 13:seatLabels(comma) ~ 14:source ~ 15:seatTier ~ 16:genres(comma)
    // ~ 17:director ~ 18:lat,lng ~ 19:area ~ 20:censorRating ~ 21:tagline
    const get = (i) => (parts[i] !== undefined ? decodePlus(parts[i]).trim() : '');
    const title = get(0);
    if (!title) return null;
    const cinema = get(3) || 'Local Cinema';
    const seatsRaw = get(13);
    const seatLabels = seatsRaw ? seatsRaw.split(',').map(s => s.trim()).filter(Boolean) : [];
    const genresRaw = get(16);
    const genres = genresRaw ? genresRaw.split(',').map(g => g.trim()).filter(Boolean) : ['Drama'];
    const coordRaw = get(18);
    const area = get(19) || city;
    if (coordRaw && coordRaw.includes(',')) {
      const [latS, lngS] = coordRaw.split(',');
      const lat = Number(latS);
      const lng = Number(lngS);
      if (Number.isFinite(lat) && Number.isFinite(lng) && !cinemaCoords[cinema]) {
        cinemaCoords[cinema] = { lat, lng, area };
      }
    }
    return {
      movieTitle: title,
      showDate: get(1) || '2026-01-01',
      showTime24: get(2) || '19:00',
      cinema,
      screen: get(4) || 'Screen 1',
      format: get(5) || '2D',
      language: get(6) || 'English',
      runtimeMin: parseInt(get(7), 10) || 140,
      releaseDate: get(8) || null,
      ticketCount: Math.max(1, parseInt(get(9), 10) || Math.max(seatLabels.length, 1)),
      amountPaid: Number(get(10)) || 0,
      convenienceFee: Number(get(11)) || 0,
      discount: Number(get(12)) || 0,
      seatLabels,
      source: get(14) || 'cinema',
      seatTier: get(15) || 'CLASSIC',
      genres,
      director: get(17) || '',
      censorRating: get(20) || 'UA',
      tagline: get(21) || '',
    };
  }

  function parseQueryHash(hashStr) {
    const params = new URLSearchParams(hashStr);
    const orderVals = params.getAll('o');
    if (!orderVals.length) return null;

    const userName = decodePlus(params.get('u') || 'Cinephile').trim() || 'Cinephile';
    const city = decodePlus(params.get('c') || 'Your City').trim() || 'Your City';
    const year = parseInt(params.get('y') || '2026', 10) || 2026;
    const cur = normalizeCurrency(params.get('cur') || 'Rs. ');
    const cinemaCoords = {};

    // Optional cinema coordinates params: &m=Cinema+Name~lat,lng~Area
    params.getAll('m').forEach((mVal) => {
      const p = mVal.split('~');
      const cname = decodePlus(p[0] || '').trim();
      const ll = decodePlus(p[1] || '').split(',');
      const lat = Number(ll[0]);
      const lng = Number(ll[1]);
      if (cname && Number.isFinite(lat) && Number.isFinite(lng)) {
        cinemaCoords[cname] = { lat, lng, area: decodePlus(p[2] || city).trim() || city };
      }
    });

    const orders = orderVals
      .map(v => parseOrderFields(v.split('~'), city, cinemaCoords))
      .filter(Boolean);

    if (!orders.length) return null;

    const exRaw = params.get('ex');
    const excludedNonMovies = exRaw ? exRaw.split('~').map(decodePlus).map(s => s.trim()).filter(Boolean) : [];
    const appsRaw = params.get('apps');
    let scannedApps;
    if (appsRaw) {
      scannedApps = appsRaw.split(',').map(tok => {
        const [name, cnt] = tok.split(':');
        return { name: decodePlus(name || '').trim(), ordersFound: Math.max(0, parseInt(cnt, 10) || 0) };
      }).filter(a => a.name);
    }

    return {
      meta: {
        userName,
        city,
        year,
        currencySymbol: cur,
        isPublicDemo: false,
        scannedApps,
        excludedNonMovies,
      },
      cinemaCoords,
      posters: {},
      orders,
    };
  }

  function renderFallbackScreen(errMsg) {
    const root = document.getElementById('curtain-raiser-root') || document.body;
    const safeErr = errMsg
      ? `<p style="font-size:12px;color:#B42318;background:#FEF3F2;border:1px solid #FECDCA;padding:10px 12px;border-radius:8px;margin-top:12px;">${String(errMsg).replace(/[<>&]/g, '')}</p>`
      : '';
    root.innerHTML = `
      <div style="min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px;background:#F5F5F2;color:#141413;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
        <div style="width:100%;max-width:520px;background:#FFFFFF;border:1px solid #DCDCD6;border-radius:14px;padding:28px;box-shadow:0 8px 30px rgba(0,0,0,0.05);">
          <div style="font-size:12px;font-weight:800;letter-spacing:0.16em;color:#D40813;text-transform:uppercase;">Curtain Raiser 2026</div>
          <h1 style="font-size:24px;font-weight:800;margin:8px 0 6px;line-height:1.2;">Open your personal 2026 wrap</h1>
          <p style="font-size:14px;color:#5E5E58;line-height:1.5;margin:0 0 18px;">
            Copy the prompt below into Claude, ChatGPT, or Gemini (with Gmail connected) to generate your instant 1-tap personal link — 100% private and browser-local.
          </p>
          ${safeErr}
          <div style="background:#EBEBE6;border:1px solid #DCDCD6;border-radius:8px;padding:12px;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px;color:#2E2E2B;word-break:break-word;margin-bottom:14px;">${PROMPT_TEXT}</div>
          <div style="display:flex;flex-wrap:wrap;gap:10px;">
            <button id="viewCopyPromptBtn" style="flex:1;min-width:160px;background:#D40813;color:#FFFFFF;border:none;border-radius:8px;padding:12px 18px;font-size:14px;font-weight:700;cursor:pointer;">Copy prompt</button>
            <a href="../" style="flex:1;min-width:140px;text-align:center;text-decoration:none;background:#EFEFEB;color:#141413;border:1px solid #DCDCD6;border-radius:8px;padding:12px 18px;font-size:14px;font-weight:600;">Explore demo</a>
          </div>
        </div>
      </div>
    `;
    const btn = document.getElementById('viewCopyPromptBtn');
    if (btn) {
      btn.addEventListener('click', () => {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(PROMPT_TEXT).then(() => { btn.textContent = 'Copied! Paste in your LLM'; }).catch(() => {});
        }
      });
    }
  }

  function finishMount(payload) {
    window.CURTAIN_RAISER_DATA = payload;
    const usr = (payload.meta && payload.meta.userName) || 'Cinephile';
    const yr = (payload.meta && payload.meta.year) || 2026;
    document.title = `${usr}'s Curtain Raiser ${yr} — Cinema Wrapped`;
    if (typeof window.__mountCurtainRaiser === 'function') {
      window.__mountCurtainRaiser();
    }
  }

  async function bootFromHash() {
    window.__CURTAIN_RAISER_DEFER_MOUNT = true;
    const rawHash = (window.location.hash || '').replace(/^#/, '').trim();
    if (!rawHash) {
      renderFallbackScreen('');
      return;
    }

    try {
      let payload = null;
      if (rawHash.startsWith('z=')) {
        const token = rawHash.slice(2).split('&')[0];
        const jsonStr = await decompressBytes(b64urlToBytes(token));
        payload = expandCompactJson(JSON.parse(jsonStr));
      } else if (rawHash.startsWith('d=')) {
        const token = rawHash.slice(2).split('&')[0];
        const bytes = b64urlToBytes(token);
        const jsonStr = new TextDecoder().decode(bytes);
        payload = expandCompactJson(JSON.parse(jsonStr));
      } else {
        payload = parseQueryHash(rawHash);
      }

      if (!payload || !Array.isArray(payload.orders) || !payload.orders.length) {
        renderFallbackScreen('This Curtain Raiser link appears incomplete. Re-copy the full link from your assistant.');
        return;
      }
      finishMount(payload);
    } catch (err) {
      renderFallbackScreen('Could not decode this Curtain Raiser link. Please re-copy the complete link from Claude, ChatGPT, or Gemini.');
    }
  }

  bootFromHash();
})();
