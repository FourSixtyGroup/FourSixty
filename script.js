// Edit this list to update services.
const icon={
web:'<path d="M3 5h18v14H3zM3 9h18M7 7h.01"/>',
shop:'<path d="M5 8h14l-1 12H6zM9 8a3 3 0 0 1 6 0"/>',
host:'<path d="M4 5h16v5H4zM4 14h16v5H4zM8 7.5h.01M8 16.5h.01"/>',
fix:'<path d="M14 6a4 4 0 0 0 4 4l-9 9a2.1 2.1 0 0 1-3-3l9-9a4 4 0 0 0-1-1zM4 20l1-1"/>',
dig:'<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/>'};
const services=[
["web","Website Development & Maintenance","Custom, responsive websites built to represent businesses professionally and convert visitors into customers, with ongoing updates, technical support and performance optimisation.","<ul><li><b>Custom websites</b>Designed around your brand and built to turn visitors into customers.</li><li><b>Responsive design</b>Sites that look and work right on phones, tablets and computers.</li><li><b>Updates and support</b>Content changes, fixes and technical support after launch.</li><li><b>Performance optimisation</b>Regular checks to keep your website fast and running smoothly.</li></ul>"],
["shop","E-Commerce Development","Modern online stores with product management, shopping carts, secure checkout integrations and scalable store functionality.","<ul><li><b>Online stores</b>Modern stores built around your products and brand.</li><li><b>Product management</b>Simple tools to add, edit and organise your products.</li><li><b>Cart and checkout</b>Shopping carts with secure checkout integrations.</li><li><b>Room to grow</b>Scalable functionality that grows with your business.</li></ul>"],
["dig","Digital Solutions","Tailored technology solutions that help businesses improve their online operations.","<ul><li><b>Tailored solutions</b>Technology built around the way your business works.</li><li><b>Better online operations</b>Tools that make running your business online easier.</li></ul>"]];
document.getElementById("serviceGrid").innerHTML=services.map(s=>`<article class="card"><svg viewBox="0 0 24 24" aria-hidden="true">${icon[s[0]]}</svg><h3>${s[1]}</h3><p>${s[2]}</p><a class="more" href="#service-${s[0]}">Learn More</a></article>`).join("");
document.querySelector("main").insertAdjacentHTML("beforeend",services.map(s=>`<section class="page" data-page="service-${s[0]}" hidden><div class="wrap detail"><a class="back" href="#services">Back</a><svg viewBox="0 0 24 24" aria-hidden="true">${icon[s[0]]}</svg><h2>${s[1]}</h2><p class="lead">${s[2]}</p>${s[3]}<a class="btn solid" href="https://www.instagram.com/foursixty_group?stkn=OHh6cGZsOG16aTJj" target="_blank" rel="noopener noreferrer">Message us on Instagram</a></div></section>`).join(""));
document.getElementById("yr").textContent=new Date().getFullYear();
// mobile menu
const b=document.querySelector(".burger"),m=document.getElementById("menu");
const setMenu=o=>{m.classList.toggle("open",o);b.setAttribute("aria-expanded",o);b.setAttribute("aria-label",o?"Close menu":"Open menu")};
b.addEventListener("click",()=>setMenu(!m.classList.contains("open")));
m.addEventListener("click",e=>{if(e.target.closest("a"))setMenu(false)});
document.addEventListener("keydown",e=>{if(e.key==="Escape")setMenu(false)});
// page routing: one page at a time, driven by the #name in the address
const pages=["home","about","services","why","contact",...services.map(s=>"service-"+s[0])],titles={about:"About Us",services:"Services",why:"Why Choose Us",contact:"Contact"};
function route(){const h=location.hash.slice(1),n=pages.includes(h)?h:"home";
document.querySelectorAll("[data-page]").forEach(e=>e.hidden=e.dataset.page!==n);
document.querySelectorAll(".links a:not(.btn)").forEach(a=>a.getAttribute("href")==="#"+(n.startsWith("service-")?"services":n)?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current"));
document.title=n==="home"?"THOMVALE TECHNOLOGIES | Engineering Digital Excellence":(titles[n]||services.find(s=>"service-"+s[0]===n)[1])+" | THOMVALE TECHNOLOGIES";
setMenu(false);window.scrollTo({top:0,behavior:"instant"})}
addEventListener("hashchange",route);route();
