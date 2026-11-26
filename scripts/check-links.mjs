// Monthly health check: reads the public feed and tests each listing's link.
const FEED = "https://docs.google.com/spreadsheets/d/1gvpNAYta4wJ8gMpUp9hIvCGIjAldPlb6SbHijBT5v4U/gviz/tq?tqx=out:csv&sheet=feed";
const parse = t => { const rows=[]; let row=[],cell="",q=false;
  for (let i=0;i<t.length;i++){ const c=t[i];
    if(q){ if(c=='"'&&t[i+1]=='"'){cell+='"';i++} else if(c=='"') q=false; else cell+=c; }
    else if(c=='"') q=true; else if(c==','){row.push(cell);cell=""} else if(c=='\n'){row.push(cell);rows.push(row);row=[];cell=""} else if(c!='\r') cell+=c; }
  if(cell||row.length){row.push(cell);rows.push(row)} const [h,...r]=rows; return r.map(x=>Object.fromEntries(h.map((k,i)=>[k,x[i]??""]))); };
const rows = parse(await (await fetch(FEED)).text()).filter(r => (r.status||"").trim().toLowerCase()==="listed");
const out = { broken:[], moved:[], none:[] };
for (const r of rows) {
  const u = (r.website||"").trim();
  if (!u || !/^https?:/.test(u)) { if(!u.includes("@")) out.none.push(r); continue; }
  try {
    const res = await fetch(u, { redirect:"follow", signal: AbortSignal.timeout(20000), headers:{ "user-agent":"ENAIS map link check" } });
    if (res.status >= 400) out.broken.push({ ...r, why:`HTTP ${res.status}` });
    else if (new URL(res.url).hostname.replace(/^www\./,"") !== new URL(u).hostname.replace(/^www\./,"")) out.moved.push({ ...r, why:`now ${res.url}` });
  } catch (e) { out.broken.push({ ...r, why: e.name==="TimeoutError" ? "no response" : "unreachable" }); }
}
const line = r => `- **${r.name}** (${r.city}) · ${r.website || "no link"}${r.why ? " · " + r.why : ""}`;
const md = [`Checked ${rows.length} listed entries.`, "",
  `### Broken or unreachable (${out.broken.length})`, ...out.broken.map(line), "",
  `### Moved to a different address (${out.moved.length})`, ...out.moved.map(line), "",
  `### No public link (${out.none.length})`, ...out.none.map(line), "",
  "Next step: contact the organiser, then update or set the row to `inactive` in the feed."].join("\n");
await import("node:fs").then(fs => fs.writeFileSync("report.md", md));
console.log(md);
