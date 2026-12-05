"use strict";
const brands = window.LUX_BRANDS;
const groups = window.LUX_GROUPS;
const market = window.LUX_MARKET;
const stores = brands.flatMap(brand => brand.stores.map(store => ({...store, brand})));
const districts = ["Fifth Avenue", "Madison Avenue", "SoHo", "Meatpacking"];
const pages = {overview:"Overview", houses:"Brand directory", stores:"NYC stores", products:"Product comparison", financials:"Financials", sources:"Sources"};
const glyphs = {
  overview:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  houses:'<path d="m3 9 9-5 9 5v1H3zm2 11h14M7 12v5m5-5v5m5-5v5"/>',
  stores:'<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  products:'<path d="M4 8h16l1 12H3L4 8zm4 0V6a4 4 0 0 1 8 0v2"/>',
  financials:'<path d="M3 3v17h18M7 16v-4m5 4V9m5 7V5"/>',
  sources:'<path d="M5 3h10l4 4v14H5zm9 0v5h5M8 12h8m-8 4h6"/>',
  building:'<path d="m2 9 10-6 10 6M4 10h16m-15 10h14M7 11v6m5-6v6m5-6v6"/>',
  shops:'<path d="m4 4-2 6c1 3 4 3 5 0 1 3 4 3 5 0 1 3 4 3 5 0 1 3 4 3 5 0l-2-6ZM4 13v7h16v-7m-11 7v-5h5v5"/>',
  rent:'<path d="M3 20h18M5 19V7l7-3v15m0-9 7 2v7M8 9v2m0 3v2m7-3v2"/>',
  map:'<path d="m2 5 6-2 8 3 6-2v15l-6 2-8-3-6 2zm6-2v15m8-12v15"/>'
};
const main = document.querySelector("main");
let currentPage = "";
let metric = "rent";

function icon(name) { return '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24">'+glyphs[name]+'</svg>'; }
function esc(value) { return String(value).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch])); }
function href(page, params = {}) { const q = new URLSearchParams(Object.entries(params).filter(([,v])=>v!=="" && v!=null)); return "#"+page+(q.size?"?"+q:""); }
function route() {
  const [slug, query = ""] = location.hash.slice(1).split("?");
  return {page:Object.hasOwn(pages,slug)?slug:"overview", params:new URLSearchParams(query)};
}
function link(page,label,params={},cls="action-link") { return '<a class="'+cls+'" href="'+esc(href(page,params))+'">'+esc(label)+'</a>'; }
function out(url,label,cls="") { return '<a class="'+cls+'" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+'</a>'; }
function option(value,label,selected) { return '<option value="'+esc(value)+'"'+(value===selected?" selected":"")+'>'+esc(label)+'</option>'; }
function fieldSelect(id,label,choices,value,blank) {
  return '<label class="field">'+esc(label)+'<select id="'+id+'">'+(blank?option("",blank,value):"")+choices.map(c=>option(c,c,value)).join("")+'</select></label>';
}
function header(kicker,title,summary) { return '<div class="page-head"><div class="kicker">'+esc(kicker)+'</div><h1>'+esc(title)+'</h1><p>'+esc(summary)+'</p></div>'; }
function dollars(n) { return new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:0}).format(n); }
function pct(n) { return (n>0?"+":"")+n+"%"; }
function money(n,currency) { return (currency==="EUR"?"€":"$")+n.toFixed(2)+"bn"; }
function dateText(s) { return new Date(s+"T12:00:00Z").toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric",timeZone:"UTC"}); }
function fold(s) { return s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim(); }
function countLabel(n,noun) { return n+" "+noun+(n===1?"":"s"); }
function groupName(n) { return n==="Hermès International"?"Hermès":n; }
function groupBadge(n) { return ({"Richemont":"RC","Tapestry":"TP","Ralph Lauren":"RL","Hermès International":"H","LVMH":"LV","Kering":"K"})[n] || n.slice(0,2); }
function regionChip(b) { return b.origin==="New York"?'<span class="chip home">New York–founded</span>':'<span class="chip">'+esc(b.origin)+'</span>'; }
function writeParams(params) { history.replaceState(null,"",href(currentPage,params)); }
function metricCard(label,value,detail,iconName,url) {
  return '<a class="metric" href="'+esc(url)+'"><div class="metric-top"><span class="tiny">'+esc(label)+'</span>'+icon(iconName)+'</div><div class="metric-value">'+esc(value)+'</div><div class="metric-detail">'+detail+'</div></a>';
}
function drawCorridors() {
  const isRent = metric==="rent";
  const rows = [...market.corridors].sort((a,b)=>b[metric]-a[metric]);
  const max = Math.max(...rows.map(row=>row[metric]));
  document.querySelector("#corridor-chart").innerHTML = rows.map(row=>
    '<div class="bar-line"><a title="'+esc(row.scope)+'" href="'+esc(href("stores",{district:row.district}))+'">'+esc(row.name)+'</a><span class="track" aria-hidden="true"><span class="bar" style="width:'+(row[metric]/max*100)+'%"></span></span><span class="amt">'+(isRent?dollars(row.rent):row.availability.toFixed(1)+"%")+'</span></div>'
  ).join("");
  document.querySelector("#corridor-unit").textContent = isRent?"Gross asking rent · USD per sq ft per year":"Available retail space · percent";
  document.querySelectorAll("[data-metric]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.metric===metric));
}
function notesHtml() {
  return market.notes.slice(0,3).map(n=>'<article class="note"><div class="tiny">'+esc(n.tag)+' &nbsp; / &nbsp; '+esc(n.date)+'</div><h3>'+esc(n.title)+'</h3><p>'+esc(n.body)+'</p>'+out(n.source,n.publisher,"action-link")+'</article>').join("");
}
function overview() {
  const nFounded=brands.filter(b=>b.origin==="New York").length;
  const premium=market.corridors[0];
  const sorted=[...groups].sort((a,b)=>b.latest.growth-a.latest.growth);
  main.innerHTML='<section class="hero"><div><div class="kicker">Market overview</div><h1>Manhattan <em>luxury retail</em></h1><p>Look up a Fifth Avenue boutique, compare asking rents on nearby shopping streets, or see how the brand’s parent company is doing worldwide.</p><div class="hero-actions"><a class="cta" href="#houses">'+icon("houses")+'Explore brands</a><a class="outline" href="#stores">'+icon("stores")+'Find NYC stores</a></div></div></section>'+
    '<section class="metrics" aria-label="Market indicators">'+
    metricCard("Brands covered",brands.length.toString(),nFounded+" founded in New York","houses","#houses")+
    metricCard("NYC boutiques",stores.length.toString(),"Selected addresses across "+districts.length+" corridors","shops","#stores")+
    metricCard("Upper Fifth rent",dollars(premium.rent),'<span class="positive">'+pct(premium.rentYoY)+'</span> YoY · per sq ft / year',"rent","#stores?district=Fifth+Avenue")+
    metricCard("Listed groups",groups.length.toString(),"September 2026 quarterly results","financials","#financials")+'</section>'+
    '<div class="grid-two"><section class="panel"><div class="panel-headline"><div class="panel-title"><div><div class="kicker">Manhattan retail</div><h2>Retail corridors</h2></div><div class="segmented" role="group" aria-label="Corridor chart metric"><button type="button" data-metric="rent">Asking rent</button><button type="button" data-metric="availability">Availability</button></div></div><p id="corridor-unit" class="subtle"></p></div><div class="bar-chart" id="corridor-chart"></div><div class="chart-foot"><span class="caption">Q3 2026 · '+out(market.source,"Cushman & Wakefield")+'</span>'+link("stores","Corridor detail")+'</div></section>'+
    '<section class="panel"><div class="panel-headline"><div class="kicker">Company results</div><div class="panel-title"><h2>Group revenue growth</h2></div><p class="subtle">Worldwide sales · reported year-over-year change</p></div><div class="perf-list">'+sorted.map(g=>'<a class="perf-link" href="'+esc(href("financials",{group:g.name}))+'"><span class="mono-badge" aria-hidden="true">'+groupBadge(g.name)+'</span><span class="perf-name">'+esc(groupName(g.name))+'</span><span class="growth '+(g.latest.growth===0?"neutral":g.latest.growth<0?"negative":"")+'">'+pct(g.latest.growth)+'</span></a>').join("")+'</div><div class="chart-foot"><span class="caption">Three months ended September 2026</span>'+link("financials","View financials")+'</div></section></div>'+
    '<div class="section-title"><div><h2>Manhattan retail news</h2></div></div><div class="notes">'+notesHtml()+'</div>';
  drawCorridors();
  document.querySelectorAll("[data-metric]").forEach(b=>b.onclick=()=>{metric=b.dataset.metric;drawCorridors();});
}
function brandCards(found) {
  return found.map(b=>'<article class="house"><div class="chips">'+regionChip(b)+'<span class="chip">'+esc(b.category)+'</span></div><h2>'+esc(b.name)+'</h2><p class="subtle">Founded in '+esc(b.origin)+' · '+b.founded+'</p><p class="mini-heading">Signature product</p>'+link("products",b.product,{left:b.name})+'<div class="house-bottom">'+link("stores",countLabel(b.stores.length,"NYC store"),{brand:b.name})+link("financials",groupName(b.group),{group:b.group})+'</div></article>').join("");
}
function filtersPage(page,p) {
  const isHouse=page==="houses";
  const controls=isHouse?[
    ["category","Category",[...new Set(brands.map(b=>b.category))].sort(),"All categories"],
    ["origin","Origin",["New York","International"],"All origins"],
    ["group","Parent group",groups.map(g=>g.name).sort(),"All groups"]
  ]:[
    ["district","Retail corridor",districts,"All corridors"],
    ["brand","Brand",brands.map(b=>b.name).sort(),"All brands"]
  ];
  main.innerHTML=header(isHouse?"Brand coverage":"New York retail",isHouse?"Brand directory":"NYC stores",isHouse?"Explore the founding cities, signature products, Manhattan boutiques, and owners of the covered houses.":"Find selected boutiques by street address, compare corridor rents, and open directions for a visit.")+
    '<div class="filters"><label class="field search">Search '+(isHouse?"brands":"stores")+'<input id="query" type="search" placeholder="'+(isHouse?"Brand or product":"Brand or street address")+'" value="'+esc(p.get("q")||"")+'"></label>'+
    controls.map(([key,label,list,blank])=>fieldSelect(key,label,list,p.get(key)||"",blank)).join("")+'<button class="clear-button" type="button" id="reset">Reset filters</button></div><div id="matches"></div>'+(isHouse?"":rentsTable());
  function display() {
    const fields=Object.fromEntries(controls.map(([key])=>[key,document.getElementById(key).value]));
    const q=document.getElementById("query").value;
    writeParams({...fields,q});
    const found=isHouse?brands.filter(b=>(!fields.category||b.category===fields.category)&&(!fields.group||b.group===fields.group)&&(!fields.origin||(fields.origin==="New York")===(b.origin==="New York"))&&fold([b.name,b.product,b.group,b.origin].join(" ")).includes(fold(q))):
      stores.filter(s=>(!fields.brand||s.brand.name===fields.brand)&&(!fields.district||s.district===fields.district)&&fold([s.brand.name,s.name,s.address,s.district].join(" ")).includes(fold(q)));
    const html=isHouse?brandCards(found):found.map(s=>'<article class="store-card"><span class="chip">'+esc(s.district)+'</span><h2>'+esc(s.brand.name)+'</h2><p>'+esc(s.name)+'</p><p class="subtle address">'+esc(s.address)+', New York, NY</p><div class="link-row">'+out(s.url,"Store details","action-link")+out("https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(s.address+", New York, NY"),"Map & directions","action-link")+'</div></article>').join("");
    document.getElementById("matches").innerHTML='<p class="result-count" role="status">'+countLabel(found.length,isHouse?"brand":"boutique")+'</p>'+(html?'<div class="card-grid">'+html+'</div>':'<div class="empty">No matches. Try a different search or reset the filters.</div>');
  }
  controls.forEach(([key])=>document.getElementById(key).onchange=display);
  document.getElementById("query").oninput=display;
  document.getElementById("reset").onclick=()=>{controls.forEach(([key])=>document.getElementById(key).value="");document.getElementById("query").value="";display();};
  display();
}
function rentsTable() {
  return '<div class="section-title"><div><div class="kicker">Real estate · Q3 2026</div><h2>Corridor benchmarks</h2></div></div><section class="panel"><p class="subtle">Ground-floor asking rent in USD per square foot per year. Boutique counts above cover selected addresses. The benchmarks below cover the broker’s defined street segments.</p><div class="table-wrap"><table class="full-table"><thead><tr><th>Corridor</th><th>Boundaries</th><th class="num">Rent</th><th class="num">Rent YoY</th><th class="num">Availability</th></tr></thead><tbody>'+
    market.corridors.map(r=>'<tr><td>'+esc(r.name)+'</td><td>'+esc(r.scope)+'</td><td class="num">'+dollars(r.rent)+'</td><td class="num">'+(r.rentYoY===null?"N/A":pct(r.rentYoY))+'</td><td class="num">'+r.availability.toFixed(1)+'%</td></tr>').join("")+'</tbody></table></div><p class="caption">Upper Madison coverage began in Q1 2026. '+out(market.source,"Cushman & Wakefield MarketBeat, p. 2")+'</p></section>';
}
function productCard(b,side,options) {
  const title=side==="left"?"First brand":"Second brand";
  return '<article class="product-card">'+fieldSelect(side,title,options.map(item=>item.name),b.name)+
    '<div class="chips">'+regionChip(b)+'<span class="chip">'+esc(b.comparisonFamily)+'</span></div><h2>'+esc(b.product)+'</h2><p>'+esc(b.productNote)+'</p>'+
    '<dl class="details"><dt>U.S. list price</dt><dd><strong>'+(b.priceUsd?dollars(b.priceUsd):"Unavailable in source")+'</strong></dd>'+
    (b.priceLabel?'<dt>Quoted variant</dt><dd>'+esc(b.priceLabel)+'</dd>':'')+'<dt>Parent company</dt><dd>'+link("financials",b.group,{group:b.group},"")+'</dd><dt>NYC presence</dt><dd>'+link("stores",countLabel(b.stores.length,"selected boutique"),{brand:b.name},"")+'</dd></dl>'+'<div class="link-row">'+out(b.productUrl,"Official product details","action-link")+(b.priceSource?out(b.priceSource,"U.S. price listing","action-link"):"")+'</div></article>';
}
function products(p) {
  const families=[...new Set(brands.map(b=>b.comparisonFamily))];
  const first=brands.find(b=>b.name===p.get("left"));
  const family=first?.comparisonFamily||(families.includes(p.get("family"))?p.get("family"):"Bags");
  const options=brands.filter(b=>b.comparisonFamily===family);
  const left=first||options.find(b=>b.name==="Coach")||options[0];
  const other=options.filter(b=>b!==left);
  const right=other.find(b=>b.name===p.get("right"))||other.find(b=>b.name==="Louis Vuitton")||other[0];
  main.innerHTML=header("House signatures","Product comparison","Compare signature products within a category. Each quoted U.S. list price applies to the named size, material, and variant.")+
    '<div class="filters">'+fieldSelect("family","Product category",families,family)+'</div><div class="compare">'+productCard(left,"left",options)+(right?productCard(right,"right",other):'<div class="empty">One house is covered in this category. Choose Bags or Jewelry for a side-by-side comparison.</div>')+'</div>'+
    '<p class="result-count">Product pages and prices checked December 4, 2026. Prices exclude tax. Boutique inventory and promotions can change.</p>';
  document.getElementById("family").onchange=e=>{location.hash=href("products",{family:e.target.value});};
  document.getElementById("left").onchange=e=>{location.hash=href("products",{left:e.target.value,right:right?.name===e.target.value?left.name:right?.name});};
  if(right) document.getElementById("right").onchange=e=>{location.hash=href("products",{left:left.name,right:e.target.value});};
}
function financials(p) {
  const g=groups.find(g=>g.name===p.get("group"))||groups[0];
  const covered=brands.filter(b=>b.group===g.name);
  const recent=g.latest;
  const max=Math.max(...g.annual.map(row=>row.value));
  main.innerHTML=header("Company results","Group financials","Compare worldwide revenue in each company’s reporting currency. Select a parent group for its three latest fiscal years, September quarter, and next reporting question.")+
    '<nav class="fin-pickers" aria-label="Select parent group">'+groups.map(x=>'<a href="'+esc(href("financials",{group:x.name}))+'" class="'+(x===g?"current":"")+'"'+(x===g?' aria-current="true"':'')+'>'+esc(groupName(x.name))+'</a>').join("")+'</nav>'+
    '<div class="section-title"><div><div class="kicker">'+esc(g.ticker)+' &nbsp; / &nbsp; '+esc(g.currency)+'</div><h2>'+esc(g.name)+'</h2></div></div>'+
    '<div class="grid-two fin-grid"><section class="panel"><div class="kicker">Annual results</div><h2>Revenue history</h2><p class="subtle">Worldwide consolidated sales · '+esc(g.currency)+' billions</p><div class="bar-chart">'+
    g.annual.map(row=>'<div class="bar-line"><span>FY '+row.end.slice(0,4)+'</span><span class="track" aria-hidden="true"><span class="bar" style="width:'+row.value/max*100+'%"></span></span><span class="amt">'+row.value.toFixed(2)+'</span></div>').join("")+
    '</div><div class="table-wrap"><table class="full-table"><thead><tr><th>Fiscal year ended</th><th class="num">Revenue</th><th>Source</th></tr></thead><tbody>'+g.annual.map(row=>'<tr><td>'+dateText(row.end)+'</td><td class="num">'+money(row.value,g.currency)+'</td><td>'+out(row.source,"Annual results")+'</td></tr>').join("")+'</tbody></table></div>'+
    (g.annualNote?'<p class="caption">'+esc(g.annualNote)+'</p>':'')+'</section><section class="panel"><div class="kicker">Quarterly earnings</div><h2>'+esc(recent.label)+'</h2><p class="subtle">Three months ended '+dateText(recent.end)+'</p><div class="number-big">'+pct(recent.growth)+'</div><p class="tiny">Reported revenue growth · YoY</p><p class="financial-inline" style="margin-top:.85rem">'+esc(recent.headline)+'</p>'+out(recent.source,"Quarterly release","group-source")+
    '<div class="watch-card"><h3>What to watch</h3><p>'+esc(g.watch)+'</p></div></section></div>'+
    '<div class="section-title"><div><div class="kicker">New York coverage</div><h2>Houses in this group</h2></div></div><div class="card-grid">'+brandCards(covered)+'</div>';
}
function sourceSet(title,body,open=false) {
  return '<details class="source-set"'+(open?" open":"")+'><summary>'+esc(title)+'</summary><div class="source-body">'+body+'</div></details>';
}
function sources() {
  main.innerHTML=header("Research desk","Sources & method","The December 4, 2026 edition links directly to the store, product, company, and property-market sources behind each view.")+
    '<div class="method-grid"><div class="panel"><h3>Local coverage</h3><p>One record per selected Manhattan boutique. Nearby 57th Street locations join their shopping corridor. Counts describe this directory. A house’s origin is its founding city.</p></div><div class="panel"><h3>Company results</h3><p>Group totals cover worldwide operations. Annual revenue uses native currencies and fiscal year-ends. The September-quarter comparison uses change at reported exchange rates.</p></div><div class="panel"><h3>Product pricing</h3><p>USD prices are U.S. list prices for the specified variants, before tax. Missing values indicate that the linked source did not establish a comparable price.</p></div></div>'+
    '<div class="section-title"><h2>Source register</h2></div>'+
    sourceSet("Manhattan retail corridors",'<p>Asking rents are annual gross ground-floor rents per square foot. Availability measures space offered in the broker’s defined corridor. Individual store leases can differ.</p><p class="link-row">'+out(market.source,"Q3 2026 corridor table")+out(market.boroughSource,"MarketBeat overview")+'</p>',true)+
    sourceSet("Company filings and earnings",groups.map(g=>'<p class="mini-heading">'+esc(g.name)+'</p><div class="link-row">'+g.annual.map(row=>out(row.source,"FY "+row.end.slice(0,4))).join("")+out(g.latest.source,g.latest.label+" results")+'</div>').join(""))+
    sourceSet("House histories, products, and boutiques",brands.map(b=>'<p class="mini-heading">'+esc(b.name)+'</p><div class="link-row">'+out(b.heritageUrl,"House history")+out(b.productUrl,b.product)+(b.priceSource?out(b.priceSource,"U.S. price listing"):"")+b.stores.map(s=>out(s.url,s.address)).join("")+'</div>').join(""))+
    sourceSet("New York retail field notes",'<ul>'+market.notes.map(n=>'<li>'+esc(n.date)+' · '+out(n.source,n.title)+'</li>').join("")+'</ul>');
}
function render() {
  if(location.hash==="#content"){main.focus();return;}
  const {page,params}=route();
  const changed=currentPage && currentPage!==page;
  currentPage=page;
  document.getElementById("navigation").innerHTML=Object.entries(pages).map(([key,label])=>'<a href="#'+key+'"'+(key===page?' aria-current="page"':'')+'>'+icon(key)+esc(label)+'</a>').join("");
  document.title=pages[page]+" | Avenue Ledger · New York Luxury";
  switch(page){
    case "houses": case "stores": filtersPage(page,params);break;
    case "products": products(params);break;
    case "financials": financials(params);break;
    case "sources": sources();break;
    default: overview();
  }
  if(changed){window.scrollTo({top:0,behavior:"instant"});main.focus({preventScroll:true});}
}
document.querySelector(".skip").onclick=e=>{e.preventDefault();main.focus();};
window.addEventListener("hashchange",render);
render();
