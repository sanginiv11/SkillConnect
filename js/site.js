  /* === Theme Toggle === */
  function toggleTheme() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    document.documentElement.setAttribute('data-theme', isDark ? 'light' : 'dark');
    localStorage.setItem('sc-theme', isDark ? 'light' : 'dark');
  }
  (function() {
    const saved = localStorage.getItem('sc-theme');
    if (saved) document.documentElement.setAttribute('data-theme', saved);
  })();

  /* === Cursor === */
  const cursor = document.getElementById('cursor');
  const ring = document.getElementById('cursor-ring');
  document.addEventListener('mousemove', e => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top  = e.clientY + 'px';
    setTimeout(() => {
      ring.style.left = e.clientX + 'px';
      ring.style.top  = e.clientY + 'px';
    }, 60);
  });

  /* === Loader === */
  window.addEventListener('load', () => {
    setTimeout(() => document.getElementById('loader').classList.add('done'), 1600);
  });

  /* === Scroll reveal === */
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  /* === Scroll to top === */
  const scrollTopBtn = document.getElementById('scrollTop');
  window.addEventListener('scroll', () => {
    scrollTopBtn.classList.toggle('visible', window.scrollY > 400);
  });
  scrollTopBtn.addEventListener('click', () => window.scrollTo({ top:0, behavior:'smooth' }));

  /* === Mobile menu === */
  function toggleMenu() {
    document.getElementById('mobile-menu').classList.toggle('open');
  }

  /* === Modals === */
  function openModal(id) {
    document.getElementById('modal-' + id).classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeModal(id) {
    document.getElementById('modal-' + id).classList.remove('open');
    document.body.style.overflow = '';
  }
  document.querySelectorAll('.modal-overlay').forEach(o => {
    o.addEventListener('click', e => { if (e.target === o) o.classList.remove('open'); document.body.style.overflow=''; });
  });

  /* === Toast === */
  function showToast(msg) {
    document.getElementById('toast-msg').textContent = msg;
    const t = document.getElementById('toast');
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 3200);
  }
  function handleSignup()   { closeModal('signup');    showToast('🎉 Account created! Welcome to SkillConnect!'); }
  function handleLogin()    { closeModal('login');     showToast('👋 Logged in successfully!'); }
  function handleRecruiter(){ closeModal('recruiter'); showToast('📬 Project submitted! We\'ll match you with students soon.'); }

  /* === Counter animation === */
  function animateCount(el) {
    const target = +el.dataset.count;
    let start = 0;
    const duration = 2000;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { el.textContent = target.toLocaleString('en-IN') + '+'; clearInterval(timer); }
      else el.textContent = Math.floor(start).toLocaleString('en-IN');
    }, 16);
  }
  const counterObs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { animateCount(e.target); counterObs.unobserve(e.target); } });
  }, { threshold: 0.3 });
  document.querySelectorAll('[data-count]').forEach(el => counterObs.observe(el));

  /* === Map filter clicks === */
  document.querySelectorAll('.map-filter').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.map-filter').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  /* === Project Cards Data === */
  const projects = [
    { title: 'Brand Identity Design', company: 'GreenLeaf Foods', tags: ['Illustrator','Logo','Branding'], pay: '₹8,000', deadline: '5 days left', badge: 'hot' },
    { title: 'React Dashboard Build', company: 'DataNest AI', tags: ['React','Tailwind','API'], pay: '₹15,000', deadline: '10 days left', badge: 'new' },
    { title: 'YouTube Shorts Editing', company: 'EduFly Learn', tags: ['Premiere Pro','Motion Graphics'], pay: '₹4,500', deadline: '3 days left', badge: 'remote' },
    { title: 'Sales Data Analysis (Excel)', company: 'QuickCart India', tags: ['Excel','Power BI','Dashboard'], pay: '₹6,000', deadline: '7 days left', badge: 'new' },
    { title: 'Instagram Content Calendar', company: 'Munchies Café', tags: ['Canva','Copywriting','SMM'], pay: '₹3,200', deadline: '4 days left', badge: 'hot' },
    { title: 'Mobile App UI (Figma)', company: 'RideSync Startup', tags: ['Figma','UX Research','Prototyping'], pay: '₹12,000', deadline: '12 days left', badge: 'new' },
  ];
  const badgeMap = { hot: 'badge-hot', new: 'badge-new', remote: 'badge-remote' };
  const badgeLabel = { hot: '🔥 Hot', new: '✨ New', remote: '🌐 Remote' };
  const container = document.getElementById('project-list');
  projects.forEach(p => {
    container.innerHTML += `
      <div class="project-card">
        <div class="project-top">
          <span class="project-badge ${badgeMap[p.badge]}">${badgeLabel[p.badge]}</span>
        </div>
        <div class="project-title">${p.title}</div>
        <div class="project-company"><i class="fas fa-building" style="font-size:.7rem;"></i>${p.company}</div>
        <div class="project-tags">${p.tags.map(t=>`<span class="ptag">${t}</span>`).join('')}</div>
        <div class="project-footer">
          <div>
            <div class="project-pay">${p.pay}</div>
            <div class="project-deadline"><i class="fas fa-clock" style="font-size:.65rem;margin-right:3px;"></i>${p.deadline}</div>
          </div>
          <button class="apply-btn" onclick="showToast('Application sent! ✅')">Apply Now</button>
        </div>
      </div>`;
  });

  /* === Company Cards Data === */
  const companies = [
    { name: 'DataNest AI', sector: 'Artificial Intelligence', desc: 'Building next-gen AI analytics for Indian SMBs. Actively hiring ML, data & dev students.', projects: '28 active projects', logo: 'DN', color: '#00e5ff', bg: 'rgba(0,229,255,.1)' },
    { name: 'GreenLeaf Foods', sector: 'Food Tech', desc: 'Sustainable food delivery startup. Needs design, marketing & content talent regularly.', projects: '14 active projects', logo: 'GL', color: '#00ffa3', bg: 'rgba(0,255,163,.1)' },
    { name: 'EduFly Learn', sector: 'EdTech', desc: 'Online learning platform with 500K users. Hiring video editors, tutors & developers.', projects: '22 active projects', logo: 'EF', color: '#7b5cf0', bg: 'rgba(123,92,240,.1)' },
    { name: 'RideSync', sector: 'Mobility', desc: 'Last-mile logistics startup expanding to Tier-2 cities. Needs app dev & UX talent.', projects: '11 active projects', logo: 'RS', color: '#ff6b6b', bg: 'rgba(255,107,107,.1)' },
    { name: 'QuickCart', sector: 'E-Commerce', desc: 'Hyper-local grocery delivery. Looking for data analysts & digital marketing students.', projects: '19 active projects', logo: 'QC', color: '#fbbf24', bg: 'rgba(251,191,36,.1)' },
    { name: 'HealthHub', sector: 'HealthTech', desc: 'Doctor booking & telemedicine app. Needs content writers, marketers & React devs.', projects: '16 active projects', logo: 'HH', color: '#f472b6', bg: 'rgba(244,114,182,.1)' },
    { name: 'Munchies Café', sector: 'F&B', desc: 'Cloud kitchen brand scaling across Pune & Mumbai. Heavy on social media hiring.', projects: '9 active projects', logo: 'MC', color: '#fb923c', bg: 'rgba(251,146,60,.1)' },
    { name: 'FinEdge', sector: 'FinTech', desc: 'Personal finance app for Gen-Z. Actively looking for video creators & UI designers.', projects: '13 active projects', logo: 'FE', color: '#34d399', bg: 'rgba(52,211,153,.1)' },
  ];
  const cList = document.getElementById('company-list');
  companies.forEach(c => {
    cList.innerHTML += `
      <div class="company-card">
        <div class="company-logo" style="background:${c.bg};color:${c.color};">${c.logo}</div>
        <div class="company-name">${c.name}</div>
        <div class="company-sector">${c.sector}</div>
        <div class="company-desc">${c.desc}</div>
        <div class="company-projects">📁 ${c.projects}</div>
        <button class="apply-btn" onclick="showToast('Opening ${c.name} projects...')">View Projects</button>
      </div>`;
  });

  /* === Google Maps === */
  function initMap() {
    const mapOptions = {
      center: { lat: 18.5204, lng: 73.8567 }, // Pune, India
      zoom: 12,
      styles: [
        { elementType:'geometry', stylers:[{color:'#0c1424'}] },
        { elementType:'labels.text.stroke', stylers:[{color:'#0c1424'}] },
        { elementType:'labels.text.fill', stylers:[{color:'#7a90ad'}] },
        { featureType:'road', elementType:'geometry', stylers:[{color:'#1e2e44'}] },
        { featureType:'road', elementType:'geometry.stroke', stylers:[{color:'#050a14'}] },
        { featureType:'road.highway', elementType:'geometry', stylers:[{color:'#1e3a5f'}] },
        { featureType:'water', elementType:'geometry', stylers:[{color:'#050a14'}] },
        { featureType:'poi', elementType:'geometry', stylers:[{color:'#111927'}] },
        { featureType:'transit', elementType:'geometry', stylers:[{color:'#111927'}] },
        { featureType:'administrative', elementType:'geometry', stylers:[{color:'#1e2e44'}] },
      ],
      disableDefaultUI: true,
      zoomControl: true,
    };
    const map = new google.maps.Map(document.getElementById('google-map'), mapOptions);

    const pins = [
      { lat: 18.5204, lng: 73.8567, title: '🎨 UI Design Project – ₹8,000', color: '#ff6b6b' },
      { lat: 18.5314, lng: 73.8446, title: '💻 React Dev Project – ₹15,000', color: '#7b5cf0' },
      { lat: 18.5089, lng: 73.8723, title: '🎬 Video Editing – ₹4,500', color: '#fbbf24' },
      { lat: 18.5460, lng: 73.8600, title: '📊 Data Analysis – ₹6,000', color: '#7b5cf0' },
      { lat: 18.5035, lng: 73.8553, title: '📣 Digital Marketing – ₹3,200', color: '#00ffa3' },
      { lat: 18.5180, lng: 73.8100, title: '✍️ Content Writing – ₹2,800', color: '#00ffa3' },
      { lat: 18.5600, lng: 73.8750, title: '💻 App Dev (Flutter) – ₹12,000', color: '#7b5cf0' },
      { lat: 18.4950, lng: 73.8400, title: '🎨 Logo Design – ₹5,000', color: '#ff6b6b' },
    ];
    const infoWindow = new google.maps.InfoWindow();
    pins.forEach(pin => {
      const marker = new google.maps.Marker({
        position: { lat: pin.lat, lng: pin.lng },
        map,
        title: pin.title,
        icon: {
          path: google.maps.SymbolPath.CIRCLE,
          scale: 10,
          fillColor: pin.color,
          fillOpacity: 0.9,
          strokeColor: '#fff',
          strokeWeight: 2,
        }
      });
      marker.addListener('click', () => {
        infoWindow.setContent(`<div style="color:#050a14;font-weight:600;font-size:.85rem;padding:4px 2px;">${pin.title}</div>`);
        infoWindow.open(map, marker);
      });
    });
  }
