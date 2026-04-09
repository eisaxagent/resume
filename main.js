// Header & Footer HTML (shared across pages) + dark mode + mobile menu + blog render
const HEADER_HTML = `
  <div class="header-inner">
    <div class="brand">
      <a href="index.html" title="Home">
       <img src="https://res.cloudinary.com/dfh3erwx1/image/upload/v1760280175/3D_Logo_with_AE_Featuring_Gradients_tc4lfs.png" alt="AE logo">
      </a>
      <span class="name">Ahmed Eisa</span>
    </div>
    <nav class="nav" aria-label="Primary">
<a href="index.html">Home</a>      
<a href="about.html">About</a>
      <a href="experience.html">Experience</a>
      <a href="projects.html">Projects</a>
      <a href="certifications.html">Certifications</a>
      <a href="blog.html">Insights</a>
      <a href="contact.html">Contact</a>
      <a class="btn btn-outline" href="cv.html">View / Download CV</a>
      <button class="theme-toggle" id="themeToggle" aria-label="Toggle dark mode">🌓</button>
    </nav>
    <button class="burger" id="burger" aria-label="Menu">☰</button>
  </div>
  <div class="mobile-menu" id="mobileMenu">
    <a href="about.html">About</a>
    <a href="experience.html">Experience</a>
    <a href="projects.html">Projects</a>
    <a href="certifications.html">Credentials</a>
    <a href="blog.html">Insights</a>
    <a href="contact.html">Contact</a>
    <a href="cv.html">View / Download CV</a>
    <button class="theme-toggle" id="themeToggleMobile" aria-label="Toggle dark mode">Toggle Dark</button>
  </div>
`;

const FOOTER_HTML = `
  <div class="footer-inner">
    <div>© <span id="year"></span> Ahmed Eisa — Abu Dhabi, UAE</div>
    <div class="footer-links">
      <a href="privacy.html">Privacy</a>
      <a href="terms.html">Terms</a>
      <a href="disclaimer.html">Disclaimer</a>
      <a href="mailto:Ahmed.eisa@aol.com">Email</a>
      <a href="#" target="_blank" rel="noopener">LinkedIn</a>
    </div>
  </div>
`;

(function initShell(){
  const h = document.getElementById('site-header');
  const f = document.getElementById('site-footer');
  if(h){ h.className = 'site'; h.innerHTML = HEADER_HTML; }
  if(f){ f.className = 'site'; f.innerHTML = FOOTER_HTML; }
  const y = document.getElementById('year'); if(y) y.textContent = new Date().getFullYear();

  // Burger menu
 const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');

if (burger && mobileMenu) {
  burger.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
  });
}

  // Theme toggle with localStorage
  const applyTheme = (t)=>{ document.documentElement.setAttribute('data-theme', t); localStorage.setItem('theme', t); }
  const saved = localStorage.getItem('theme') || 'light';
  applyTheme(saved);
  const toggle = ()=>{ const cur = document.documentElement.getAttribute('data-theme'); applyTheme(cur==='dark'?'light':'dark'); }
  const t1 = document.getElementById('themeToggle');
  const t2 = document.getElementById('themeToggleMobile');
  if(t1) t1.addEventListener('click', toggle);
  if(t2) t2.addEventListener('click', toggle);

  // Render blog posts if present
  if(window.__POSTS__ && document.getElementById('post-list')){ 
     const list = document.getElementById('post-list');
     list.innerHTML = window.__POSTS__.map(p => `
       <article class="card">
        <h3>${p.title}</h3>
        <div class="meta">${p.date}</div>
        <p>${p.excerpt}</p>
        <a class="btn btn-outline" href="${p.url}">Read More</a>
       </article>
     `).join('');
  }
})();
