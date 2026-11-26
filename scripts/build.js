// Builds dist/enais-map.js from src/atlas.template.html. Usage: node scripts/build.js
const fs = require("fs");
const FEED = "https://docs.google.com/spreadsheets/d/1gvpNAYta4wJ8gMpUp9hIvCGIjAldPlb6SbHijBT5v4U/gviz/tq?tqx=out:csv&sheet=feed";
const GEO = "https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-50m.json";
let t = fs.readFileSync(__dirname + "/../src/atlas.template.html", "utf8")
  .replace("__FEED_URL__", JSON.stringify(FEED)).replace("__GEO_URL__", JSON.stringify(GEO))
  .replace("__UPDATED__", new Date().toISOString().slice(0,10)).replace("__FEED__", "[]").replace("__TOPO__", "null");
const css = t.match(/<style>([\s\S]*?)<\/style>/)[1];
const app = t.match(/<script>\n?([\s\S]*?)<\/script>/)[1];
const body = t.match(/<div class="atlas"[\s\S]*<\/div>\s*\n<script/)[0].replace(/\s*\n<script$/, "");
const out = `/*! ENAIS community atlas · github.com/enais-hub/enais-map · MIT */
(function(){var host=document.getElementById("enais-atlas");if(!host||host.dataset.mounted)return;host.dataset.mounted="1";
var st=document.createElement("style");st.textContent=${JSON.stringify(css)};document.head.appendChild(st);host.innerHTML=${JSON.stringify(body)};
function load(s){return new Promise(function(a,b){var e=document.createElement("script");e.src=s;e.onload=a;e.onerror=b;document.head.appendChild(e)})}
var n=[];if(!window.d3)n.push("https://cdnjs.cloudflare.com/ajax/libs/d3/7.9.0/d3.min.js");if(!window.topojson)n.push("https://cdnjs.cloudflare.com/ajax/libs/topojson/3.0.2/topojson.min.js");
n.reduce(function(p,u){return p.then(function(){return load(u)})},Promise.resolve()).then(function(){\n${app}\n}).catch(function(e){console.error(e)});})();\n`;
fs.mkdirSync(__dirname + "/../dist", { recursive: true });
fs.writeFileSync(__dirname + "/../dist/enais-map.js", out);
console.log("dist/enais-map.js", out.length, "bytes");
