/*! ENAIS community atlas · github.com/enais-hub/enais-map · MIT */
(function(){var host=document.getElementById("enais-atlas");if(!host||host.dataset.mounted)return;host.dataset.mounted="1";
var st=document.createElement("style");st.textContent="\n/* Layout: headline + KPI strip, then directory rail beside a large locator map, then two insight charts and a data note.\n   Map design follows locator-map practice: quiet basemap (water, land, borders, sparse labels), data as proportional\n   symbols (area ∝ listings per city), colour = role of the listing (3 validated hues), size key + colour key. */\n.atlas{\n  color-scheme:light;\n  /* enais.co brand */\n  --ink:#121212; --ink-2:#4d4d4d; --ink-3:#666666; --line:#dbdbdb; --line-2:#ececec; --bg:#f5f5f5; --surface:#ffffff; --brand:#284ff5; --brand-soft:#eaeefe;\n  /* basemap */\n  --water:#e4ecf7; --land:#ffffff; --land-out:#eef0f3; --border:#cfd6e1; --label:#6b7383;\n  /* listing roles — validated all-pairs for colour-blind separation */\n  --r-group:#284ff5; --r-space:#eb6834; --r-person:#1baf7a;\n  --shadow:0 1px 2px rgb(18 18 18 / .04),0 10px 30px -14px rgb(18 18 18 / .18);\n  --font:\"Inter\",ui-sans-serif,system-ui,-apple-system,\"Segoe UI\",sans-serif;\n  font-family:var(--font);color:var(--ink);font-size:14.5px;line-height:1.55;-webkit-font-smoothing:antialiased;\n}\nbody{background:#f5f5f5;margin:0;padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px))}\n.atlas *{box-sizing:border-box}\n.atlas [hidden]{display:none!important}\n.atlas .sr{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}\n.atlas .count{margin:0;font-size:12.5px;color:var(--ink-2)}\n.atlas .hint{position:absolute;left:50%;top:16px;transform:translateX(-50%);background:var(--ink);color:#fff;font-size:12.5px;padding:6px 12px;border-radius:999px;margin:0;pointer-events:none;z-index:4}\n.atlas .kpi-link{color:var(--brand);text-decoration:none}\n.atlas .kpi-link:hover{text-decoration:underline}\n/* Isolation: keep the host site's global styles (Webflow) from restyling the atlas */\n.atlas h1,.atlas h2,.atlas h3,.atlas h4,.atlas p,.atlas ul,.atlas li,.atlas input,.atlas button,.atlas a{font-family:var(--font);text-transform:none;letter-spacing:normal}\n.atlas h1,.atlas h2,.atlas h3,.atlas h4{color:inherit}\n.atlas ul,.atlas li{margin:0;padding:0;list-style:none}\n.atlas .eyebrow,.atlas .cgroup h3,.atlas .key h4,.atlas .method h3,.atlas .gap-note h3{text-transform:uppercase}\n.atlas a{color:inherit}\n.atlas button{font:inherit;color:inherit}\n.atlas :focus-visible{outline:2px solid var(--brand);outline-offset:2px;border-radius:6px}\n.atlas .wrap{max-width:1280px;margin:0 auto;padding-block:44px 56px;display:flex;flex-direction:column;gap:28px}\n.atlas .eyebrow{font-size:11.5px;letter-spacing:.14em;text-transform:uppercase;color:var(--ink-3);font-weight:500}\n.atlas .num{font-variant-numeric:tabular-nums}\n\n/* Header */\n.atlas .top{display:flex;justify-content:space-between;align-items:flex-end;gap:28px;flex-wrap:wrap}\n.atlas .top h1{font-weight:600;text-transform:none;font-size:clamp(34px,5.2vw,58px);line-height:1.04;letter-spacing:-.035em;margin:10px 0 14px;text-wrap:balance}\n.atlas .top h1 em{font-style:normal;color:var(--brand)}\n.atlas .top p{margin:0;max-width:58ch;color:var(--ink-2);font-size:16px}\n.atlas .actions{display:flex;gap:10px;flex-wrap:wrap}\n.atlas .btn{display:inline-flex;align-items:center;gap:8px;height:42px;padding:0 18px;border-radius:999px;font-weight:500;text-decoration:none;border:1px solid var(--line);background:var(--surface)}\n.atlas .btn:hover{border-color:var(--ink-3)}\n.atlas .btn.primary{background:var(--ink);color:#fff;border-color:var(--ink)}\n\n/* KPIs */\n.atlas .kpis{display:grid;grid-template-columns:repeat(4,1fr);background:var(--surface);border:1px solid var(--line);border-radius:18px;box-shadow:var(--shadow)}\n.atlas .kpi{padding:20px 24px;display:flex;flex-direction:column;gap:4px;min-width:0}\n.atlas .kpi+.kpi{border-left:1px solid var(--line)}\n.atlas .kpi b{font-weight:600;font-size:40px;line-height:1;letter-spacing:-.03em}\n.atlas .kpi span{color:var(--ink-2);font-size:13px}\n.atlas .kpi.insight b{font-size:17px;letter-spacing:-.01em;line-height:1.3;padding-top:6px}\n\n/* Explore */\n.atlas .tabs{display:none}\n.atlas .explore{display:grid;grid-template-columns:360px 1fr;background:var(--surface);border:1px solid var(--line);border-radius:22px;box-shadow:var(--shadow);overflow:hidden;height:min(80vh,780px);min-height:580px}\n.atlas .rail{display:flex;flex-direction:column;min-width:0;min-height:0;border-right:1px solid var(--line)}\n.atlas .rail-head{padding:20px 20px 14px;display:flex;flex-direction:column;gap:12px;border-bottom:1px solid var(--line)}\n.atlas .search{position:relative;display:block}\n.atlas .search input{width:100%;height:42px;padding:0 14px 0 38px;border:1px solid var(--line);border-radius:12px;background:var(--bg);color:var(--ink);font:inherit}\n.atlas .search svg{position:absolute;left:13px;top:13px;width:16px;height:16px;stroke:var(--ink-3)}\n.atlas .seg{display:flex;flex-wrap:wrap;gap:6px}\n.atlas .seg button{border:1px solid var(--line);background:transparent;border-radius:999px;padding:5px 11px;font-size:12.5px;cursor:pointer;display:inline-flex;gap:6px;align-items:center;color:var(--ink-2)}\n.atlas .seg button .num{font-size:11px;color:var(--ink-3)}\n.atlas .seg button[aria-pressed=\"true\"]{background:var(--ink);border-color:var(--ink);color:#fff}\n.atlas .seg button[aria-pressed=\"true\"] .num{color:#fff;opacity:.7}\n.atlas .dot{width:8px;height:8px;border-radius:50%;flex:none;display:inline-block}\n.atlas .active{display:flex;gap:8px;align-items:center;flex-wrap:wrap;font-size:12.5px}\n.atlas .pill{display:inline-flex;align-items:center;gap:6px;background:var(--brand-soft);border-radius:999px;padding:3px 6px 3px 11px;border:0;cursor:pointer;font-size:12.5px}\n.atlas .pill i{font-style:normal;width:18px;height:18px;border-radius:50%;display:grid;place-items:center;color:var(--ink-2)}\n.atlas .linkbtn{background:none;border:0;padding:0;color:var(--ink-2);text-decoration:underline;text-underline-offset:3px;cursor:pointer;font-size:12.5px}\n.atlas .list{flex:1;overflow:auto;min-height:0;padding-bottom:16px}\n.atlas .cgroup{padding:16px 20px 4px;display:flex;justify-content:space-between;align-items:baseline;position:sticky;top:0;background:var(--surface);z-index:1}\n.atlas .cgroup h3{margin:0;font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:var(--ink-3);font-weight:500}\n.atlas .cgroup .num{font-size:12px;color:var(--ink-3)}\n.atlas .item{display:grid;grid-template-columns:8px 1fr;gap:2px 12px;padding:9px 20px;cursor:pointer;border-left:2px solid transparent}\n.atlas .item .dot{margin-top:7px}\n.atlas .item:hover{background:var(--bg)}\n.atlas .item.on{background:var(--brand-soft);border-left-color:var(--brand)}\n.atlas .item strong{font-weight:500;overflow-wrap:anywhere}\n.atlas .item small{grid-column:2;color:var(--ink-3);font-size:12.5px}\n.atlas .empty{padding:28px 20px;color:var(--ink-2)}\n\n.atlas .stage{position:relative;min-width:0;min-height:0;background:var(--water);overflow:hidden}\n.atlas svg.map{display:block;width:100%;height:100%;touch-action:pan-x pan-y;cursor:grab}\n.atlas svg.map:active{cursor:grabbing}\n.atlas .sphere{fill:var(--water)}\n.atlas .country{fill:var(--land-out);stroke:var(--border);stroke-width:.6;vector-effect:non-scaling-stroke}\n.atlas .country.eu{fill:var(--land)}\n.atlas .country.eu.has{cursor:pointer}\n.atlas .country.eu.has:hover{fill:#f7f9ff}\n.atlas .country.focus{stroke:var(--ink);stroke-width:1.4}\n.atlas .clabel{font-size:10px;letter-spacing:.12em;text-transform:uppercase;fill:var(--label);text-anchor:middle;pointer-events:none;font-weight:500}\n.atlas .plabel{font-size:11.5px;font-weight:600;fill:var(--ink);paint-order:stroke;stroke:#fff;stroke-width:3px;stroke-linejoin:round;pointer-events:none}\n.atlas .mk{cursor:pointer}\n.atlas .mk .ring{fill:#fff;stroke:#fff}\n.atlas .mk .seg-g{fill:var(--r-group)}.atlas .mk .seg-s{fill:var(--r-space)}.atlas .mk .seg-p{fill:var(--r-person)}\n.atlas .mk text{font-size:11px;font-weight:600;fill:var(--ink);text-anchor:middle;dominant-baseline:central;pointer-events:none}\n.atlas .mk .hit{fill:transparent}\n.atlas .mk.sel .ring{stroke:var(--ink)}\n.atlas .zoom{position:absolute;right:calc(16px + env(safe-area-inset-right,0px));top:16px;display:flex;flex-direction:column;background:var(--surface);border:1px solid var(--line);border-radius:12px;overflow:hidden;box-shadow:var(--shadow)}\n.atlas .zoom button{width:38px;height:38px;border:0;background:none;cursor:pointer;font-size:17px}\n.atlas .zoom button+button{border-top:1px solid var(--line)}\n.atlas .key{position:absolute;left:14px;bottom:calc(14px + env(safe-area-inset-bottom,0px));display:flex;align-items:center;gap:12px;padding:7px 12px;border-radius:999px;font-size:12px;color:var(--ink-2);\n  background:rgb(255 255 255 / .72);-webkit-backdrop-filter:blur(12px) saturate(1.5);backdrop-filter:blur(12px) saturate(1.5);\n  border:1px solid rgb(255 255 255 / .6);box-shadow:0 1px 1px rgb(18 18 18 / .04),0 6px 20px -8px rgb(18 18 18 / .22);pointer-events:none}\n.atlas .key h4{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}\n.atlas .key>div{display:flex;align-items:center}\n.atlas .key .size{padding-left:12px;border-left:1px solid rgb(18 18 18 / .1)}\n.atlas .key ul{list-style:none;margin:0;padding:0;display:flex;flex-direction:row;flex-wrap:wrap;gap:2px 12px}\n.atlas .key li{display:flex;align-items:center;gap:6px;white-space:nowrap}\n.atlas .key svg{overflow:visible;display:block}\n@supports not ((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))){.atlas .key{background:rgb(255 255 255 / .94)}}\n.atlas .card{position:absolute;right:calc(16px + env(safe-area-inset-right,0px));bottom:calc(16px + env(safe-area-inset-bottom,0px));width:min(360px,calc(100% - 32px));max-height:calc(100% - 32px);overflow:auto;background:var(--surface);border:1px solid var(--line);border-radius:16px;box-shadow:var(--shadow);padding:18px 18px 8px;z-index:3}\n.atlas .card header{display:flex;justify-content:space-between;align-items:flex-start;gap:10px;margin-bottom:6px}\n.atlas .card h2{font-weight:600;font-size:24px;letter-spacing:-.02em;line-height:1.1;margin:2px 0 0}\n.atlas .card .x{border:1px solid var(--line);background:none;border-radius:50%;width:30px;height:30px;cursor:pointer;color:var(--ink-2);flex:none}\n.atlas .entry{display:flex;flex-direction:column;gap:6px;padding:14px 0;border-top:1px solid var(--line)}\n.atlas .entry:first-of-type{border-top:0}\n.atlas .entry strong{font-weight:600;font-size:15px}\n.atlas .tag{font-size:11.5px;color:var(--ink-2);border:1px solid var(--line);border-radius:999px;padding:1px 9px 1px 7px;align-self:flex-start;display:inline-flex;gap:6px;align-items:center}\n.atlas .visit{display:inline-flex;align-items:center;gap:6px;font-size:13px;font-weight:500;color:var(--brand);text-decoration:none;overflow-wrap:anywhere}\n.atlas .visit:hover{text-decoration:underline}\n.atlas .nolink{font-size:12.5px;color:var(--ink-3)}\n.atlas .tip{position:absolute;pointer-events:none;background:var(--ink);color:#fff;font-size:12.5px;padding:7px 10px;border-radius:9px;max-width:260px;z-index:5;transform:translate(-50%,calc(-100% - 14px))}\n.atlas .tip span{opacity:.75}\n.atlas .source{margin:-14px 4px 0;font-size:12.5px;color:var(--ink-3)}\n.atlas .source a{color:var(--ink-2);text-underline-offset:3px}\n\n/* Insights */\n.atlas .insights{display:grid;grid-template-columns:1.2fr 1fr;gap:20px}\n.atlas .panel{background:var(--surface);border:1px solid var(--line);border-radius:18px;padding:22px 24px;display:flex;flex-direction:column;gap:14px;min-width:0}\n.atlas .panel h2{font-weight:600;font-size:22px;letter-spacing:-.02em;margin:0;line-height:1.2}\n.atlas .panel p.sub{margin:-6px 0 0;color:var(--ink-2);font-size:13.5px}\n.atlas .chips{display:flex;flex-wrap:wrap;gap:8px}\n.atlas .chip{display:inline-flex;align-items:center;gap:8px;border:1px solid var(--line);background:var(--surface);border-radius:999px;padding:6px 12px 6px 12px;cursor:pointer;font-size:13.5px}\n.atlas .chip:hover{border-color:var(--ink-3)}\n.atlas .chip[aria-pressed=\"true\"]{background:var(--ink);border-color:var(--ink);color:#fff}\n.atlas .chip .roles{display:inline-flex;gap:3px}\n.atlas .chip .num{color:var(--ink-3);font-size:12.5px}\n.atlas .chip[aria-pressed=\"true\"] .num{color:#fff;opacity:.7}\n.atlas .gap-note{border-top:1px solid var(--line);padding-top:14px}\n.atlas .gap-note h3{margin:0 0 4px;font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:var(--ink-3);font-weight:500}\n.atlas .gap-note p{margin:0;color:var(--ink-2);font-size:13.5px}\n.atlas .gap-note a{color:var(--brand);font-weight:500;text-decoration:none}\n.atlas .ways{display:flex;flex-direction:column;gap:8px}\n.atlas .way{display:grid;grid-template-columns:10px 1fr auto;gap:2px 12px;align-items:baseline;text-align:left;border:1px solid var(--line);background:var(--surface);border-radius:12px;padding:12px 14px;cursor:pointer}\n.atlas .way:hover{border-color:var(--ink-3)}\n.atlas .way[aria-pressed=\"true\"]{border-color:var(--ink);box-shadow:inset 0 0 0 1px var(--ink)}\n.atlas .way .dot{width:10px;height:10px;align-self:center}\n.atlas .way strong{font-weight:600;font-size:14px}\n.atlas .way .num{color:var(--ink-3);font-size:13px}\n.atlas .way small{grid-column:2 / 4;color:var(--ink-2);font-size:13px;line-height:1.45}\n/* Method */\n.atlas .method{display:grid;grid-template-columns:repeat(3,1fr);gap:28px;padding:22px 4px 0;border-top:1px solid var(--line)}\n.atlas .method h3{margin:0 0 6px;font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:var(--ink-3);font-weight:500}\n.atlas .method p{margin:0;color:var(--ink-2);font-size:13.5px;max-width:52ch}\n.atlas .method a{color:var(--ink);text-underline-offset:3px}\n\n@media (max-width:980px){\n  .atlas .kpis{grid-template-columns:repeat(2,1fr)}\n  .atlas .kpi:nth-child(3){border-left:0}\n  .atlas .kpi:nth-child(n+3){border-top:1px solid var(--line)}\n  .atlas .tabs{display:flex;gap:4px;background:var(--surface);border:1px solid var(--line);border-radius:999px;padding:4px;align-self:flex-start;margin-bottom:-14px}\n  .atlas .tabs button{border:0;background:none;border-radius:999px;padding:7px 18px;cursor:pointer;font-weight:500;color:var(--ink-2)}\n  .atlas .tabs button[aria-pressed=\"true\"]{background:var(--ink);color:#fff}\n  .atlas .explore{grid-template-columns:1fr;height:auto;min-height:0}\n  .atlas .explore[data-view=\"map\"] .rail .list{display:none}\n  .atlas .explore[data-view=\"list\"] .stage{display:none}\n  .atlas .stage{order:-1;height:clamp(360px,105vw,64vh);min-height:0}\n  .atlas .rail{border-right:0;border-top:1px solid var(--line)}\n  .atlas .explore[data-view=\"list\"] .rail{border-top:0}\n  .atlas .list{max-height:none;overflow:visible}\n  .atlas .insights,.atlas .method{grid-template-columns:1fr}\n}\n@media (max-width:560px){\n  .atlas .wrap{padding-block:28px 40px}\n  .atlas .kpi{padding:16px}\n  .atlas .kpi b{font-size:34px}\n  .atlas .key .size{display:none}\n  .atlas .key{left:10px;bottom:10px;padding:5px 10px;font-size:11.5px;max-width:calc(100% - 20px);border-radius:12px}\n  .atlas .card{left:12px;right:12px;width:auto;bottom:12px}\n}\n\n/* Compact embed (homepage, /network): map only, fixed height, link to the full page */\n.atlas.compact .wrap{padding:0;gap:0;max-width:none}\n.atlas.compact .top,.atlas.compact .kpis,.atlas.compact .tabs,.atlas.compact .rail,.atlas.compact .source,.atlas.compact .insights,.atlas.compact .method{display:none!important}\n.atlas.compact .explore{display:block;height:var(--compact-h,460px)!important;min-height:0;border-radius:16px;box-shadow:none}\n.atlas.compact .stage{height:100%!important;min-height:0}\n.atlas .compact-bar{position:absolute;left:12px;top:12px;z-index:4;display:inline-flex;align-items:center;gap:6px;flex-wrap:wrap;max-width:calc(100% - 80px);background:var(--surface);border:1px solid var(--line);border-radius:999px;padding:7px 14px;font-size:13px;color:var(--ink);text-decoration:none;box-shadow:var(--shadow)}\n.atlas .compact-bar span{color:var(--ink-2)}\n.atlas .compact-bar .go{color:var(--brand);font-weight:500;margin-left:6px}\n.atlas .compact-bar:hover .go{text-decoration:underline}\n@media (max-width:560px){.atlas .compact-bar .go{margin-left:0}}\n@media (prefers-reduced-motion:reduce){.atlas *{transition:none!important}}\n";document.head.appendChild(st);host.innerHTML="<div class=\"atlas\" id=\"atlas\">\n<div class=\"wrap\">\n  <header class=\"top\">\n    <div>\n      <div class=\"eyebrow\">European Network for AI Safety</div>\n      <h1>Find AI safety groups <em>across Europe</em></h1>\n      <p>Local and university groups, national organisations, co-working spaces and contact people. Find your nearest one, or add your own.</p>\n    </div>\n    <div class=\"actions\">\n      <a class=\"btn primary\" href=\"https://airtable.com/appsTamfxpL5t6smN/shrEJfGySA8W21swX\" target=\"_blank\" rel=\"noopener\">Add your group<span class=\"sr\"> (opens in a new tab)</span></a>\n      <a class=\"btn\" href=\"#directory\">Browse the list</a>\n    </div>\n  </header>\n\n  <section class=\"kpis\" id=\"kpis\" aria-label=\"Summary\"></section>\n\n  <div class=\"tabs\" role=\"group\" aria-label=\"Show as\">\n    <button id=\"tabMap\" aria-pressed=\"true\">Map</button>\n    <button id=\"tabList\" aria-pressed=\"false\">List</button>\n  </div>\n  <section class=\"explore\" id=\"directory\" data-view=\"map\">\n    <aside class=\"rail\">\n      <div class=\"rail-head\">\n        <label class=\"search\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"2\" stroke-linecap=\"round\"><circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"m20 20-3.5-3.5\"/></svg>\n          <input id=\"q\" type=\"search\" placeholder=\"Search name, city or country\" aria-label=\"Search by name, city or country\" autocomplete=\"off\"></label>\n        <div class=\"seg\" id=\"types\" role=\"group\" aria-label=\"Filter by type\"></div>\n        <div class=\"active\" id=\"active\" hidden></div>\n        <p class=\"count\" id=\"count\" role=\"status\" aria-live=\"polite\"></p>\n      </div>\n      <div class=\"list\" id=\"list\"></div>\n    </aside>\n    <div class=\"stage\" id=\"stage\">\n      <a class=\"compact-bar\" id=\"compactBar\" hidden></a>\n      <svg class=\"map\" id=\"map\" role=\"group\" aria-label=\"Map of AI safety groups in Europe. Every listing is also in the list.\"></svg>\n      <div class=\"zoom\">\n        <button id=\"zin\" aria-label=\"Zoom in\">+</button>\n        <button id=\"zout\" aria-label=\"Zoom out\">−</button>\n        <button id=\"zreset\" aria-label=\"Reset view\" style=\"font-size:13px\">⤢</button>\n      </div>\n      <div class=\"key\" aria-hidden=\"true\">\n        <div><h4>Type</h4><ul id=\"keyRoles\"></ul></div>\n        <div class=\"size\"><h4>Listings per city</h4><svg id=\"keySize\" width=\"120\" height=\"36\"></svg></div>\n      </div>\n      <div class=\"card\" id=\"card\" hidden></div>\n      <div class=\"tip\" id=\"tip\" hidden></div>\n      <p class=\"hint\" id=\"hint\" hidden>Use Ctrl + scroll to zoom</p>\n    </div>\n  </section>\n  <p class=\"source\" id=\"source\"></p>\n\n  <section class=\"insights\">\n    <div class=\"panel\">\n      <h2>Countries</h2>\n      <p class=\"sub\">Select a country to see its listings.</p>\n      <div class=\"chips\" id=\"byCountry\"></div>\n      <div class=\"gap-note\">\n        <h3>No listings yet</h3>\n        <p id=\"gaps\"></p>\n      </div>\n    </div>\n    <div class=\"panel\">\n      <h2>Ways to take part</h2>\n      <p class=\"sub\">Select a type to filter the map.</p>\n      <div class=\"ways\" id=\"byType\"></div>\n    </div>\n  </section>\n\n  <footer class=\"method\">\n    <div><h3>About this map</h3><p>Organisers submit each listing and ENAIS checks it before it appears. Circle size shows the number of listings in a city. Country-wide groups appear at their base city.</p></div>\n    <div><h3>Updates</h3><p id=\"updated\"></p></div>\n    <div><h3>Something wrong?</h3><p><a href=\"https://airtable.com/appsTamfxpL5t6smN/shrEJfGySA8W21swX\" target=\"_blank\" rel=\"noopener\">Add or update a listing<span class=\"sr\"> (opens in a new tab)</span></a> using our short form.</p></div>\n  </footer>\n</div>\n</div>";
function load(s){return new Promise(function(a,b){var e=document.createElement("script");e.src=s;e.onload=a;e.onerror=b;document.head.appendChild(e)})}
var n=[];if(!window.d3)n.push("https://cdnjs.cloudflare.com/ajax/libs/d3/7.9.0/d3.min.js");if(!window.topojson)n.push("https://cdnjs.cloudflare.com/ajax/libs/topojson/3.0.2/topojson.min.js");
n.reduce(function(p,u){return p.then(function(){return load(u)})},Promise.resolve()).then(function(){
(function(){
/* ---------- CONFIG ----------
   FEED_URL: the "ENAIS map – public feed" sheet published to the web as CSV.
   Columns: name,type,city,country,website,lat,lng,status   (only rows with status "listed" are shown)
   GEO_URL: country shapes; null = embedded copy. */
const FEED_URL = "https://docs.google.com/spreadsheets/d/1gvpNAYta4wJ8gMpUp9hIvCGIjAldPlb6SbHijBT5v4U/gviz/tq?tqx=out:csv&sheet=feed";
const GEO_URL = "https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-50m.json";
const UPDATED = "2026-11-27";
const SNAPSHOT = [];
const TOPO = null;

const EUROPE = new Set(["Albania","Andorra","Austria","Belarus","Belgium","Bosnia and Herz.","Bulgaria","Croatia","Cyprus","Czechia","Denmark","Estonia","Finland","France","Germany","Greece","Hungary","Iceland","Ireland","Italy","Kosovo","Latvia","Liechtenstein","Lithuania","Luxembourg","Malta","Moldova","Montenegro","Netherlands","North Macedonia","Macedonia","Norway","Poland","Portugal","Romania","Serbia","Slovakia","Slovenia","Spain","Sweden","Switzerland","Ukraine","United Kingdom","San Marino","Monaco"]);
const TYPES = ["City group","University group","National group","Co-working space","Contact person"];
const TYPE_SHORT = {"City group":"City","University group":"University","National group":"National","Co-working space":"Co-working","Contact person":"Contact"};
const ROLE_OF = t => t==="Co-working space"?"s":t==="Contact person"?"p":"g";
const ROLES = [["g","Group","var(--r-group)"],["s","Co-working space","var(--r-space)"],["p","Contact person","var(--r-person)"]];
const ROLE_COLOR = Object.fromEntries(ROLES.map(r=>[r[0],r[2]]));

const A = document.getElementById("atlas");
const HOST = A.closest("[data-mode]");
const COMPACT = !!HOST && HOST.dataset.mode === "compact";
if (COMPACT) { A.classList.add("compact"); if (HOST.dataset.height) A.style.setProperty("--compact-h", HOST.dataset.height); }
const $ = id => A.querySelector("#"+id);
const esc = s => String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const state = {type:null, country:null, q:"", sel:null};

async function load(){
  let rows = SNAPSHOT, live=false;
  if(FEED_URL){ try{ const r=await fetch(FEED_URL,{cache:"no-store"}); if(!r.ok) throw r.status; const parsed=d3.csvParse(await r.text()); if(parsed.length){rows=parsed;live=true} }catch(e){ console.warn("ENAIS map: feed unavailable, showing snapshot",e) } }
  const topo = GEO_URL ? await (await fetch(GEO_URL)).json() : TOPO;
  const groups = rows.filter(r=>r.name && r.lat!=="" && r.lng!=="" && (r.status||"listed").trim().toLowerCase()==="listed")
    .map(r=>({name:r.name.trim(),type:TYPES.includes((r.type||"").trim())?r.type.trim():"City group",city:(r.city||"").trim(),country:(r.country||"").trim(),website:(r.website||"").trim(),lat:+r.lat,lng:+r.lng}))
    .filter(g=>isFinite(g.lat)&&isFinite(g.lng));
  groups.forEach(g=>g.role=ROLE_OF(g.type));
  return {groups,topo,live};
}

load().then(({groups,topo,live})=>{
  $("updated").textContent = live ? "Live. Approved changes appear within minutes." : `Showing a saved copy from ${UPDATED}. Refresh to try the live data.`;
  $("source").innerHTML = `Source: ENAIS group register, reviewed monthly · ${live?"Live":"Saved copy from "+UPDATED}` + (FEED_URL?` · <a href="${FEED_URL}" target="_blank" rel="noopener">Download data (CSV)</a>`:"");
  const countries = topojson.feature(topo, topo.objects.countries).features;
  const key = g=>`${g.lat},${g.lng}`;
  const match = (g,ignore)=> (ignore==="type"||!state.type||g.type===state.type) && (ignore==="country"||!state.country||g.country===state.country) &&
    (!state.q || `${g.name} ${g.city} ${g.country} ${g.type}`.toLowerCase().includes(state.q));
  const visible = ()=>groups.filter(g=>match(g));
  const roleCounts = arr => ROLES.map(([r])=>arr.filter(g=>g.role===r).length);

  /* KPIs: whole network, never filtered */
  const byC = d3.rollups(groups,v=>v.length,g=>g.country).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]));
  $("kpis").innerHTML = [[groups.length,"listings"],[byC.length,"countries"],[new Set(groups.map(g=>g.city)).size,"cities"]]
    .map(([n,l])=>`<div class="kpi"><b class="num">${n}</b><span>${l}</span></div>`).join("") +
    `<div class="kpi insight"><span>Missing a group?</span><b><a href="https://airtable.com/appsTamfxpL5t6smN/shrEJfGySA8W21swX" target="_blank" rel="noopener" class="kpi-link">Add it to the map<span class="sr"> (opens in a new tab)</span> →</a></b></div>`;

  /* Keys */
  const rc = roleCounts(groups);
  $("keyRoles").innerHTML = ROLES.map(([r,l,c],i)=>`<li><span class="dot" style="background:${c}"></span>${l} <span class="num" style="color:var(--ink-3)">${rc[i]}</span></li>`).join("");
  const rScale = n => 5 + Math.sqrt(n-1)*5.2;           // area grows with listings; single listing r=5
  (()=>{const s=d3.select($("keySize"));const ns=[1,3,6];const rs=ns.map(rScale);const H=Math.ceil(2*rs[2])+2;let x=0;
     ns.forEach((n,i)=>{const r=rs[i];s.append("circle").attr("cx",x+r).attr("cy",H/2).attr("r",r).attr("fill","none").attr("stroke","var(--ink-3)").attr("stroke-width",1);
       s.append("text").attr("x",x+2*r+4).attr("y",H/2).attr("dominant-baseline","central").attr("font-size",11.5).attr("fill","var(--ink-2)").text(n);x+=2*r+18;});
     s.attr("width",x-6).attr("height",H);})();

  /* Type filter */
  function renderTypes(){
    const base = groups.filter(g=>match(g,"type"));
    const counts = d3.rollup(base,v=>v.length,g=>g.type);
    $("types").innerHTML = [`<button data-t="" aria-pressed="${!state.type}">All <span class="num">${base.length}</span></button>`]
      .concat(TYPES.filter(t=>groups.some(g=>g.type===t)).map(t=>`<button data-t="${esc(t)}" aria-pressed="${state.type===t}"><span class="dot" style="background:${ROLE_COLOR[ROLE_OF(t)]}"></span>${TYPE_SHORT[t]} <span class="num">${counts.get(t)||0}</span></button>`)).join("");
  }
  $("types").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;state.type=b.dataset.t||null;state.sel=null;update()});
  $("q").addEventListener("input",e=>{state.q=e.target.value.trim().toLowerCase();state.sel=null;update()});
  function renderActive(){
    const parts=[];
    if(state.country) parts.push(`<button class="pill" data-clear="country" aria-label="Remove ${esc(state.country)} filter">${esc(state.country)} <i aria-hidden="true">×</i></button>`);
    if(state.type) parts.push(`<button class="pill" data-clear="type" aria-label="Remove ${TYPE_SHORT[state.type]} filter">${TYPE_SHORT[state.type]} <i aria-hidden="true">×</i></button>`);
    $("active").hidden=!parts.length && !state.q;
    $("active").innerHTML = parts.join("") + `<button class="linkbtn" data-clear="all">Clear all</button>`;
  }
  $("active").addEventListener("click",e=>{const b=e.target.closest("[data-clear]");if(!b)return;const c=b.dataset.clear;
    if(c==="all"){state.type=state.country=null;state.q="";$("q").value=""} else state[c]=null; state.sel=null; update(); if(c!=="type") resetZoom()});

  /* Mobile view switch */
  const setView=v=>{$("directory").dataset.view=v;$("tabMap").setAttribute("aria-pressed",v==="map");$("tabList").setAttribute("aria-pressed",v==="list");if(v==="map")layout()};
  $("tabMap").onclick=()=>setView("map"); $("tabList").onclick=()=>setView("list");

  /* Map */
  const svg=d3.select($("map")), root=svg.append("g");
  const gSphere=root.append("path").attr("class","sphere"), gC=root.append("g"), gL=root.append("g"), gM=root.append("g"), gP=root.append("g");
  const proj=d3.geoConicConformal().rotate([-12,0]).parallels([38,62]);
  const path=d3.geoPath(proj);
  let k=1, W=0, H=0;
  let hintT;
  const zoom=d3.zoom().scaleExtent([1,12])
    .filter(e=>{ if(e.type==="wheel"){ if(e.ctrlKey||e.metaKey) return true; const h=$("hint"); h.hidden=false; clearTimeout(hintT); hintT=setTimeout(()=>h.hidden=true,1400); return false; }
      if(e.type==="touchstart") return e.touches.length>1; return !e.button; }).on("zoom",e=>{k=e.transform.k;root.attr("transform",e.transform);scaleMarks();hideTip()});
  svg.call(zoom).on("dblclick.zoom",null);
  const resetZoom=()=>svg.transition().duration(650).call(zoom.transform,d3.zoomIdentity);
  $("zin").onclick=()=>svg.transition().call(zoom.scaleBy,1.6);
  $("zout").onclick=()=>svg.transition().call(zoom.scaleBy,1/1.6);
  $("zreset").onclick=resetZoom;
  function zoomTo([[x0,y0],[x1,y1]],maxK=6){const s=Math.min(maxK,0.8/Math.max((x1-x0)/W,(y1-y0)/H));
    svg.transition().duration(700).call(zoom.transform,d3.zoomIdentity.translate(W/2-s*(x0+x1)/2,H/2-s*(y0+y1)/2).scale(s))}

  function layout(){
    const r=$("stage").getBoundingClientRect(); if(!r.width) return; W=r.width; H=r.height;
    svg.attr("viewBox",`0 0 ${W} ${H}`);
    proj.fitExtent([[24,24],[W-24,H-24]],{type:"MultiPoint",coordinates:[[-10,36],[30,36],[-8,61],[28,62]]});
    gSphere.attr("d",path({type:"Sphere"}));
    gC.selectAll("path").data(countries).join("path").attr("d",path);
    update();
  }

  const tip=$("tip");
  const showTip=(evt,html)=>{const r=$("stage").getBoundingClientRect();tip.innerHTML=html;tip.hidden=false;tip.style.left=(evt.clientX-r.left)+"px";tip.style.top=(evt.clientY-r.top)+"px"};
  const hideTip=()=>{tip.hidden=true};

  function arcs(items,r){
    const counts=roleCounts(items); const pie=d3.pie().sort(null).value(d=>d)(counts);
    const inner = items.length>1 ? r*0.58 : 0;
    return pie.map((p,i)=>({d:d3.arc().innerRadius(inner).outerRadius(r).padAngle(items.length>1&&counts.filter(Boolean).length>1?0.06:0)(p),cls:"seg-"+ROLES[i][0],n:counts[i]})).filter(a=>a.n);
  }

  function renderMap(vis){
    const perC=d3.rollup(vis,v=>v.length,g=>g.country);
    const citiesC=d3.rollup(vis,v=>new Set(v.map(g=>g.city)).size,g=>g.country);
    gC.selectAll("path")
      .attr("class",d=>{const nm=d.properties.name;const cl=["country"];if(EUROPE.has(nm))cl.push("eu");if(perC.get(nm))cl.push("has");if(state.country===nm)cl.push("focus");return cl.join(" ")})
      .on("mousemove",(e,d)=>{const nm=d.properties.name;if(!EUROPE.has(nm))return hideTip();const n=perC.get(nm)||0;
        showTip(e,n?`<b>${esc(nm)}</b><br><span>${n} listing${n>1?"s":""} in ${citiesC.get(nm)} cit${citiesC.get(nm)>1?"ies":"y"}</span>`:`<b>${esc(nm)}</b><br><span>No listings yet</span>`)})
      .on("mouseleave",hideTip)
      .on("click",(e,d)=>{const nm=d.properties.name;if(!perC.get(nm))return;state.country=state.country===nm?null:nm;state.sel=null;update();state.country?zoomTo(path.bounds(d)):resetZoom()});

    /* faint labels for countries that have listings (orientation) */
    const labelled=countries.filter(d=>perC.get(d.properties.name)&&EUROPE.has(d.properties.name));
    const anchor={"Norway":[9,61.5],"Sweden":[15.5,62.5],"Finland":[26,63],"France":[2.5,46.8],"United Kingdom":[-2,53.8],"Netherlands":[5.6,52.6],"Germany":[10.4,51.2],"Spain":[-3.6,40]};
    gL.selectAll("text").data(labelled,d=>d.properties.name).join("text").attr("class","clabel")
      .attr("transform",d=>{const p=proj(anchor[d.properties.name]||d3.geoCentroid(d));return `translate(${p[0]},${p[1]})`})
      .text(d=>d.properties.name);

    /* proportional, role-coloured markers per city */
    const locs=d3.groups(vis,key).map(([kk,items])=>({key:kk,items,city:items[0].city,country:items[0].country,xy:proj([items[0].lng,items[0].lat])}))
      .sort((a,b)=>b.items.length-a.items.length);
    gM.selectAll("g.mk").data(locs,d=>d.key).join(en=>{const g=en.append("g").attr("class","mk").attr("tabindex",0).attr("role","button");
        g.append("circle").attr("class","hit");g.append("circle").attr("class","ring");g.append("g").attr("class","arcs");g.append("text");return g})
      .attr("transform",d=>`translate(${d.xy[0]},${d.xy[1]})`)
      .classed("sel",d=>d.key===state.sel)
      .attr("aria-label",d=>`${d.city}, ${d.country}: ${d.items.length} listing${d.items.length>1?"s":""}`)
      .on("mousemove",(e,d)=>showTip(e,`<b>${esc(d.city)}</b><br><span>${d.items.map(i=>esc(i.name)).join("<br>")}</span>`))
      .on("mouseleave",hideTip)
      .on("click",(e,d)=>{e.stopPropagation();select(d.key)})
      .on("keydown",(e,d)=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();select(d.key)}});
    gM.selectAll("g.mk").sort((a,b)=>(a.key===state.sel)-(b.key===state.sel)||b.items.length-a.items.length);
    scaleMarks();

    /* city labels: multi-listing cities always, all cities once zoomed in (scaleMarks toggles) */
    gP.selectAll("text").data(locs,d=>d.key).join("text").attr("class","plabel")
      .attr("data-n",d=>d.items.length).text(d=>d.city);
    scaleMarks();
  }

  function scaleMarks(){
    const s=1/k;
    gM.selectAll("g.mk").each(function(d){const n=d.items.length;const r=rScale(n);const g=d3.select(this);
      g.attr("transform",`translate(${d.xy[0]},${d.xy[1]}) scale(${s})`);
      g.select(".hit").attr("r",Math.max(r+4,14));
      g.select(".ring").attr("r",r+2).attr("stroke-width",d.key===state.sel?2.5:0);
      g.select(".arcs").selectAll("path").data(arcs(d.items,r)).join("path").attr("class",a=>a.cls).attr("d",a=>a.d);
      g.select("text").text(n>1?n:"");});
    gL.selectAll("text").attr("font-size",10/k).attr("opacity",k>5?0:1);
    gP.selectAll("text").each(function(d){const n=d.items.length;const r=rScale(n);
      d3.select(this).attr("x",d.xy[0]+(r+5)/k).attr("y",d.xy[1]+4/k).attr("font-size",11.5/k).style("stroke-width",3/k)
        .attr("display",(n>=3||k>=2.2||(n>=2&&k>=1.5)||d.key===state.sel)?null:"none")});
  }

  function select(kk,fly){
    state.sel = state.sel===kk && !fly ? null : kk;
    if(state.sel && fly){
      if($("directory").dataset.view==="list") setView("map");
      const g=groups.find(x=>key(x)===kk);const [x,y]=proj([g.lng,g.lat]);const s=Math.max(k,4.5);
      svg.transition().duration(700).call(zoom.transform,d3.zoomIdentity.translate(W/2-x*s,H/2-y*s).scale(s));
      if(innerWidth<=980) $("stage").scrollIntoView({behavior:"smooth",block:"center"});
    }
    update();
    if(state.sel && !fly){const it=$("list").querySelector(`.item[data-k="${state.sel}"]`);if(it&&innerWidth>980)it.scrollIntoView({block:"nearest",behavior:"smooth"});}
  }
  svg.on("click",()=>{if(state.sel){state.sel=null;update()}});

  function renderCard(vis){
    const card=$("card");const items=vis.filter(g=>key(g)===state.sel);
    if(!items.length){card.hidden=true;return}
    const f=items[0];
    card.innerHTML=`<header><div><div class="eyebrow">${esc(f.country)}</div><h2>${esc(f.city)}</h2></div><button class="x" aria-label="Close">×</button></header>`+
      items.map(i=>{let link;
        if(!i.website) link=`<span class="nolink">No public link yet</span>`;
        else if(i.website.includes("@")&&!/^https?:/.test(i.website)) link=`<a class="visit" href="mailto:${esc(i.website)}">${esc(i.website)}</a>`;
        else {const host=i.website.replace(/^https?:\/\/(www\.)?/,"").replace(/\/$/,"");link=`<a class="visit" href="${esc(i.website)}" target="_blank" rel="noopener">${esc(host.length>40?host.slice(0,38)+"…":host)} ↗</a>`}
        return `<div class="entry"><strong>${esc(i.name)}</strong><span class="tag"><span class="dot" style="background:${ROLE_COLOR[i.role]}"></span>${esc(i.type)}</span>${link}</div>`}).join("");
    card.hidden=false;card.querySelector(".x").onclick=()=>{state.sel=null;update()};
  }

  function renderList(vis){
    const el=$("list");
    if(!vis.length){el.innerHTML=`<div class="empty">No matches. Try another search or clear the filters.</div>`;return}
    el.innerHTML=d3.groups(vis,g=>g.country).sort((a,b)=>a[0].localeCompare(b[0])).map(([c,items])=>
      `<div class="cgroup"><h3>${esc(c)}</h3><span class="num">${items.length}</span></div>`+
      items.sort((a,b)=>a.city.localeCompare(b.city)||a.name.localeCompare(b.name)).map(g=>
        `<div class="item${key(g)===state.sel?" on":""}" tabindex="0" data-k="${key(g)}"><span class="dot" style="background:${ROLE_COLOR[g.role]}"></span><strong>${esc(g.name)}</strong><small>${esc(g.city)} · ${esc(g.type)}</small></div>`).join("")).join("");
  }
  $("list").addEventListener("click",e=>{const it=e.target.closest(".item");if(it)select(it.dataset.k,true)});
  $("list").addEventListener("keydown",e=>{const it=e.target.closest(".item");if(it&&e.key==="Enter")select(it.dataset.k,true)});

  const WAYS = {
    "City group":"Meetups, reading groups and events, open to anyone.",
    "University group":"Student societies running courses and projects.",
    "National group":"Organisations coordinating work across a country.",
    "Co-working space":"Shared offices for people working on AI safety.",
    "Contact person":"A first point of contact where there is no group yet."};
  const allEU=[...new Set(countries.map(d=>d.properties.name).filter(n=>EUROPE.has(n)&&!["Macedonia","Kosovo","Monaco","San Marino","Andorra","Liechtenstein"].includes(n)))];
  function update(){
    if(COMPACT){ const b=$("compactBar"); b.hidden=false; b.href=(HOST.dataset.fullUrl||"/map");
      b.innerHTML=`<strong>${groups.length} listings</strong><span> · ${new Set(groups.map(g=>g.country)).size} countries</span><span class="go">See all and search →</span>`; }
    const vis=visible();
    $("count").textContent = vis.length===groups.length ? `${groups.length} listings` : `Showing ${vis.length} of ${groups.length} listings`;
    renderTypes();renderActive();renderMap(vis);renderList(vis);renderCard(vis);
    const cBase=groups.filter(g=>match(g,"country"));
    const cs=d3.groups(cBase,g=>g.country).sort((a,b)=>a[0].localeCompare(b[0]));
    $("byCountry").innerHTML=cs.map(([c,v])=>{const rc=roleCounts(v);
      return `<button class="chip" data-c="${esc(c)}" aria-pressed="${state.country===c}" title="${esc(c)}: ${v.length} listing${v.length>1?"s":""}"><span class="roles">${ROLES.map(([r,,col],i)=>rc[i]?`<span class="dot" style="background:${col}"></span>`:"").join("")}</span>${esc(c)} <span class="num">${v.length}</span></button>`}).join("");
    $("byCountry").onclick=e=>{const b=e.target.closest(".chip");if(!b)return;const c=b.dataset.c;state.country=state.country===c?null:c;state.sel=null;update();
      const f=countries.find(d=>d.properties.name===state.country);f?zoomTo(path.bounds(f)):resetZoom();$("directory").scrollIntoView({behavior:"smooth"})};
    const have=new Set(groups.map(g=>g.country));
    const gaps=allEU.filter(n=>!have.has(n)).sort();
    $("gaps").innerHTML=`${gaps.map(esc).join(", ")}. Starting something in one of these? <a href="https://airtable.com/appsTamfxpL5t6smN/shrEJfGySA8W21swX" target="_blank" rel="noopener">Add it to the map<span class="sr"> (opens in a new tab)</span></a>.`;
    const tBase=groups.filter(g=>match(g,"type"));
    $("byType").innerHTML=TYPES.filter(t=>groups.some(g=>g.type===t)).map(t=>{const n=tBase.filter(g=>g.type===t).length;
      return `<button class="way" data-t="${esc(t)}" aria-pressed="${state.type===t}"><span class="dot" style="background:${ROLE_COLOR[ROLE_OF(t)]}"></span><strong>${esc(t)}</strong><span class="num">${n}</span><small>${WAYS[t]}</small></button>`}).join("");
    $("byType").onclick=e=>{const b=e.target.closest(".way");if(!b)return;const tt=b.dataset.t;state.type=state.type===tt?null:tt;state.sel=null;update()};
  }

  new ResizeObserver(()=>layout()).observe($("stage"));
  layout();
});
})();

}).catch(function(e){console.error(e)});})();
