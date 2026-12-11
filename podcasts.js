// ============================================================
// your listening diary. to log an episode, copy one { ... } block,
// paste it at the top of the list, and edit it.
//   month:   "yyyy-mm" (the month you listened)
//   show:    the show name. new shows get their own filter button automatically.
//   episode: the episode title
//   url:     the apple podcasts link to the episode
//   notes:   your notes, or "" for none. separate paragraphs with \n\n
// newest at the top. episodes in the same month show in the order listed.
// ============================================================

const EPISODES = [
  // december 2026
  { month: "2026-12", show: "capital allocators",
    episode: "single-manager hedge funds, pod shops, and the age of ai – paul enright",
    url: "https://podcasts.apple.com/us/podcast/capital-allocators-inside-the-institutional/id1223764016?i=1000802211774",
    notes: "" },
  { month: "2026-12", show: "invest like the best",
    episode: "lee ainslie – hedge fund maverick",
    url: "https://podcasts.apple.com/us/podcast/invest-like-the-best-with-patrick-oshaughnessy/id1154105909?i=1000625234913",
    notes: "" },

  // november 2026
  { month: "2026-11", show: "acquired",
    episode: "costco",
    url: "https://podcasts.apple.com/us/podcast/acquired/id1050462261?i=1000625088063",
    notes: "" },
  { month: "2026-11", show: "invest like the best",
    episode: "paul enright – the buy side primer",
    url: "https://podcasts.apple.com/us/podcast/invest-like-the-best-with-patrick-oshaughnessy/id1154105909?i=1000517881913",
    notes: "" },

  // october 2026
  { month: "2026-10", show: "capital allocators",
    episode: "paul enright – inside long-short equity investing",
    url: "https://podcasts.apple.com/us/podcast/capital-allocators-inside-the-institutional/id1223764016?i=1000576101642",
    notes: "" },
  { month: "2026-10", show: "capital allocators",
    episode: "herb wagner – opportunistic value at finepoint capital",
    url: "https://podcasts.apple.com/us/podcast/capital-allocators-inside-the-institutional/id1223764016?i=1000727833766",
    notes: "" },

  // september 2026
  { month: "2026-09", show: "capital allocators",
    episode: "ravi viswanathan – venture secondaries and growth capital at newview",
    url: "https://podcasts.apple.com/us/podcast/capital-allocators-inside-the-institutional/id1223764016?i=1000620994855",
    notes: "" },
  { month: "2026-09", show: "business breakdowns",
    episode: "investing in venture secondaries",
    url: "https://podcasts.apple.com/us/podcast/business-breakdowns/id1559120677?i=1000678384135",
    notes: "" },
  { month: "2026-09", show: "venture unlocked",
    episode: "ravi viswanathan of newview capital on the secondary and growth markets",
    url: "https://podcasts.apple.com/us/podcast/venture-unlocked-the-playbook-for-venture-capital/id1535501313?i=1000574898366",
    notes: "" },
  { month: "2026-09", show: "20vc",
    episode: "raising a $1.35bn fund i, the emerging secondary opportunity for early stage managers and founders & what it takes to win the best growth deals today with ravi viswanathan, founder & managing partner @ newview capital",
    url: "https://podcasts.apple.com/us/podcast/the-twenty-minute-vc-20vc-venture-capital-startup/id958230465?i=1000470637196",
    notes: "" },
];

// cover art is fetched automatically from apple podcasts, using the show id in each episode's url.
// to use your own image for a show instead, save it in art/ and add a line here, e.g.
//   "acquired": "art/acquired.jpg",
const ART = {
};

// ---------------- no need to edit below this line ----------------

const MONTHS = ["january", "february", "march", "april", "may", "june", "july",
                "august", "september", "october", "november", "december"];

function esc(s) {
  return String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
}

// shows, most-listened first
const counts = {};
EPISODES.forEach(e => counts[e.show] = (counts[e.show] || 0) + 1);
const SHOWS = Object.keys(counts).sort((a, b) => counts[b] - counts[a] || a.localeCompare(b));

// ---- automatic cover art (apple's public itunes lookup, loaded once per show) ----
const LOOKED_UP = {};   // apple show id -> artwork url
function showId(url) { const m = /\/id(\d+)/.exec(url || ""); return m ? m[1] : null; }
function loadArtwork() {
  let cache = {};
  try { cache = JSON.parse(localStorage.getItem("podcast-art") || "{}"); } catch (err) {}
  const ids = [...new Set(EPISODES.map(e => showId(e.url)).filter(Boolean))];
  ids.forEach(id => {
    if (cache[id]) { LOOKED_UP[id] = cache[id]; return; }
    const cb = "artcb_" + id;
    window[cb] = data => {
      const r = data && data.results && data.results[0];
      const url = r && (r.artworkUrl600 || r.artworkUrl100);
      if (url) {
        LOOKED_UP[id] = url;
        cache[id] = url;
        try { localStorage.setItem("podcast-art", JSON.stringify(cache)); } catch (err) {}
        render();
      }
      delete window[cb];
    };
    const tag = document.createElement("script");
    tag.src = "https://itunes.apple.com/lookup?id=" + id + "&entity=podcast&callback=" + cb;
    tag.onerror = () => tag.remove();
    document.body.appendChild(tag);
  });
  render();
}

let current = "all";

function render() {
  const list = EPISODES
    .map((e, i) => ({ ...e, i }))
    .filter(e => current === "all" || e.show === current)
    .sort((a, b) => b.month.localeCompare(a.month) || a.i - b.i);

  const withNotes = EPISODES.filter(e => e.notes).length;
  document.getElementById("stats").innerHTML =
    `<div><b>${EPISODES.length}</b><span>episodes</span></div>` +
    `<div><b>${SHOWS.length}</b><span>shows</span></div>` +
    (withNotes ? `<div><b>${withNotes}</b><span>with notes</span></div>` : "");

  document.getElementById("filters").innerHTML = ["all", ...SHOWS].map(s => {
    const n = s === "all" ? EPISODES.length : counts[s];
    return `<button class="${s === current ? "on" : ""}" data-show="${esc(s)}">${esc(s)} <span>${n}</span></button>`;
  }).join("");
  document.querySelectorAll("#filters button").forEach(b =>
    b.onclick = () => { current = b.dataset.show; render(); });

  let html = "", last = "";
  list.forEach(e => {
    const [y, m] = e.month.split("-");
    const label = `${MONTHS[+m - 1]} ${y}`;
    if (label !== last) { html += `<h2>${label}</h2>`; last = label; }
    const title = e.url ? `<a href="${esc(e.url)}" target="_blank" rel="noopener">${esc(e.episode)}</a>` : esc(e.episode);
    const notes = e.notes
      ? `<details><summary>notes</summary>${e.notes.split("\n\n").map(p => `<p>${esc(p)}</p>`).join("")}</details>`
      : "";
    const words = e.show.split(/\s+/);
    const initials = words.length === 1 && e.show.length <= 4 ? e.show : words.map(w => w[0]).join("").slice(0, 3);
    const artSrc = ART[e.show] || LOOKED_UP[showId(e.url)];
    const art = artSrc
      ? `<img src="${esc(artSrc)}" alt="" loading="lazy" onerror="this.remove()">`
      : "";
    html += `<div class="entry">
      <a class="art" href="${esc(e.url)}" target="_blank" rel="noopener" aria-hidden="true" tabindex="-1"><span>${esc(initials)}</span>${art}</a>
      <div class="body">
        <div class="show">${esc(e.show)}</div>
        <div class="ep">${title}</div>
        ${notes}
      </div>
    </div>`;
  });
  document.getElementById("diary").innerHTML = html || `<p class="muted">nothing logged yet.</p>`;
}

loadArtwork();
