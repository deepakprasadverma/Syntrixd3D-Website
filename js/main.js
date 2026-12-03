// Syntrix Agency Main Interactive Script
document.addEventListener('DOMContentLoaded', () => {
  // 1. Header scroll effect
  const header = document.querySelector('.header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header?.classList.add('scrolled');
    } else {
      header?.classList.remove('scrolled');
    }
  });

  // 2. Mobile Drawer Navigation
  const mobileToggle = document.querySelector('.mobile-toggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const closeDrawer = document.getElementById('closeDrawer');

  mobileToggle?.addEventListener('click', () => {
    mobileDrawer?.classList.add('open');
  });

  closeDrawer?.addEventListener('click', () => {
    mobileDrawer?.classList.remove('open');
  });

  // 3. Process Steps Interactive Switcher (From Idea to Execution)
  const processSteps = document.querySelectorAll('.process-step-item');
  const visualBadge = document.querySelector('.process-visual-badge');
  const visualTitle = document.querySelector('.process-visual-title');
  const visualDesc = document.querySelector('.process-visual-desc');
  const deliverablesList = document.querySelector('.deliverables-list');

  const processData = [
    {
      step: '01 Discovery',
      title: 'Research & Domain Analysis',
      desc: 'We conduct comprehensive competitor research, user persona modeling, and market mapping to establish clear technical and commercial project targets before a single line of code is written.',
      deliverables: [
        'User research & persona profiling',
        'Competitive landscape analysis',
        'Information architecture roadmap',
        'Technical feasibility & scope definition'
      ]
    },
    {
      step: '02 Flows',
      title: 'User Journeys & Interactive Sitemaps',
      desc: 'Mapping conversion funnels and user paths. We blueprint how every visitor discovers value, navigates key touchpoints, and effortlessly converts into a qualified lead or client.',
      deliverables: [
        'High-converting user flow diagrams',
        'Comprehensive sitemap hierarchy',
        'UX conversion bottlenecks mitigation',
        'Content strategy & copy outline'
      ]
    },
    {
      step: '03 Wireframes',
      title: 'Low-Fidelity Architecture',
      desc: 'Rapid layout prototyping focusing on content hierarchy, visual weighting, and interaction states without distraction, ensuring bulletproof structural clarity.',
      deliverables: [
        'Mobile & desktop low-fi wireframes',
        'Micro-copy placement & CTAs',
        'Navigation & responsive drawer structure',
        'Stakeholder feedback & revision review'
      ]
    },
    {
      step: '04 Mockups',
      title: 'UI Design & Visual Systems',
      desc: 'Translating concepts into jaw-dropping, high-fidelity visual designs with custom typography, bespoke gradients, micro-animations, and modular component systems.',
      deliverables: [
        'Full Figma / High-Fidelity UI layouts',
        'Scalable design token library',
        'Dark mode & responsive typography',
        'Asset library & vector icons'
      ]
    },
    {
      step: '05 Prototyping',
      title: 'Clean Code & Full-Stack Development',
      desc: 'Developing pixel-perfect, ultra-fast frontend and backend systems with high performance, SEO optimization, and smooth interactive micro-animations.',
      deliverables: [
        'Responsive production codebase',
        'Zero-latency speed optimizations',
        'CMS & lead capture integrations',
        'Clean, modular and scalable architecture'
      ]
    },
    {
      step: '06 Testing',
      title: 'QA, Speed Audit & Global Launch',
      desc: 'Cross-browser testing, Core Web Vitals audit, automated QA, search engine indexing, and seamless production deployment with full handover support.',
      deliverables: [
        '98+ Google PageSpeed & SEO score',
        'Mobile responsiveness across 20+ viewports',
        'SSL, analytics & meta tag validation',
        'Domain propagation & launch monitoring'
      ]
    }
  ];

  processSteps.forEach((stepEl, idx) => {
    stepEl.addEventListener('click', () => {
      processSteps.forEach(s => s.classList.remove('active'));
      stepEl.classList.add('active');

      const data = processData[idx];
      if (data && visualBadge && visualTitle && visualDesc && deliverablesList) {
        visualBadge.textContent = data.step;
        visualTitle.textContent = data.title;
        visualDesc.textContent = data.desc;
        deliverablesList.innerHTML = data.deliverables.map(d => `<li>${d}</li>`).join('');
      }
    });
  });

  // 4. Portfolio Category Filtering
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter') || 'all';

      projectCards.forEach(card => {
        const cat = card.getAttribute('data-category');
        if (filter === 'all' || cat === filter) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // 5. Portfolio Modal Detail Inspector
  const projectModal = document.getElementById('projectModal');
  const projectModalTitle = document.getElementById('modalProjectTitle');
  const projectModalCategory = document.getElementById('modalProjectCategory');
  const projectModalDesc = document.getElementById('modalProjectDesc');
  const projectModalStats = document.getElementById('modalProjectStats');
  const projectModalImg = document.getElementById('modalProjectImg');
  const closeProjectModal = document.getElementById('closeProjectModal');

  const projectsDetails = {
    'bloom-money': {
      title: 'Bloom Money — Financial Inclusion Platform',
      category: 'Fintech / Web Application',
      desc: 'Bloom Money empowers diaspora and community groups with rotational savings and transparent financial tools. Syntrix redesigned the digital onboarding flow, reducing customer acquisition drop-off by 42% with interactive calculators and bank-grade security protocols.',
      stats: '42% Higher Conversions · 120k Active Users · Under 1.2s Load Speed',
      img: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=1200&q=80'
    },
    'ship-track': {
      title: 'Ship Track — Real-Time Fleet & Logistics Engine',
      category: 'Mobile Application & Telematics',
      desc: 'A full-stack shipment tracking platform delivering sub-second GPS updates, automated route optimizations, and dispatch dispatchers across 4 continents.',
      stats: '99.99% Uptime · 1.5M Shipments Tracked · 35% Fuel Cost Saved',
      img: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80'
    },
    'gig-desk': {
      title: 'Gig Desk — Event, Venue & Tour Management Portal',
      category: 'SaaS Platform / Dashboard',
      desc: 'An all-in-one entertainment management platform unifying booking contracts, sound engineers, venue checklists, and instant international payouts.',
      stats: '450+ Major Tours Powered · $18M Processed · Instant Settlement',
      img: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1200&q=80'
    },
    'villa-vault': {
      title: 'Villa Vault — Ultra-Luxury Global Stays Booking',
      category: 'E-Commerce / Hospitality Portal',
      desc: 'Curated marketplace for ultra-high-net-worth travelers to discover and book private islands, luxury chalets, and historic estates with 3D virtual previews.',
      stats: '4.98 Guest Satisfaction · 3.8x Booking Value · 0.8s Global CDN',
      img: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80'
    },
    'zenora-health': {
      title: 'Zenora Health — AI Preventive Care Diagnostics',
      category: 'Healthcare & SaaS',
      desc: 'Next-generation patient health portal integrating biometric wearable data with telemedicine consultations and instant diagnostic reporting.',
      stats: 'HIPAA & GDPR Compliant · 85k Consultations · 4.9 App Rating',
      img: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80'
    },
    'apex-pulse': {
      title: 'Apex Pulse — High-Performance Activewear Store',
      category: 'Headless E-Commerce',
      desc: 'Custom Shopify Plus headless architecture with dynamic 3D apparel customizer, localized multi-currency checkout, and lightning-fast edge delivery.',
      stats: '310% Revenue Growth · 2.1s Mobile Checkout · 18% Higher AOV',
      img: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1200&q=80'
    }
  };

  projectCards.forEach(card => {
    card.addEventListener('click', () => {
      const id = card.getAttribute('data-id');
      const data = projectsDetails[id];
      if (data && projectModal) {
        projectModalTitle.textContent = data.title;
        projectModalCategory.textContent = data.category;
        projectModalDesc.textContent = data.desc;
        projectModalStats.textContent = data.stats;
        projectModalImg.src = data.img;
        projectModal.classList.add('open');
      }
    });
  });

  closeProjectModal?.addEventListener('click', () => {
    projectModal?.classList.remove('open');
  });

  // 6. Pricing Tab Switcher
  const pricingTabBtns = document.querySelectorAll('.pricing-tab-btn');
  const pricingCategories = document.querySelectorAll('.pricing-category-view');

  pricingTabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      pricingTabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const targetCat = btn.getAttribute('data-category');
      pricingCategories.forEach(cat => {
        if (cat.id === `cat-${targetCat}`) {
          cat.style.display = 'grid';
        } else {
          cat.style.display = 'none';
        }
      });
    });
  });

  // 7. FAQ Accordion Toggle
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question?.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      faqItems.forEach(i => i.classList.remove('active'));
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });

  // 8. Universal "Start a Project" Modal
  const projectModals = document.querySelectorAll('.open-project-modal');
  const startProjectModal = document.getElementById('startProjectModal');
  const closeStartProjectModal = document.getElementById('closeStartProjectModal');

  projectModals.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      startProjectModal?.classList.add('open');
    });
  });

  closeStartProjectModal?.addEventListener('click', () => {
    startProjectModal?.classList.remove('open');
  });

  // Close modals when clicking backdrop
  document.querySelectorAll('.modal-backdrop').forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('open');
      }
    });
  });

  // 9. Interactive Project Estimator / Form Submission
  const projectForm = document.getElementById('syntrixProjectForm');
  const formSuccessMsg = document.getElementById('formSuccessMsg');

  projectForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('clientName')?.value || '';
    const email = document.getElementById('clientEmail')?.value || '';
    const service = document.getElementById('clientService')?.value || 'Website Development';
    const budget = document.getElementById('clientBudget')?.value || '₹14,999 - ₹24,999';
    const message = document.getElementById('clientMessage')?.value || '';

    // Show instant success feedback
    if (formSuccessMsg) {
      formSuccessMsg.style.display = 'block';
      projectForm.reset();
    }

    // Auto-prompt to open WhatsApp for instant discussion with Syntrix HQ
    setTimeout(() => {
      const text = encodeURIComponent(
        `Hello Syntrix Team!\n\nI want to start a project.\nName: ${name}\nEmail: ${email}\nService: ${service}\nBudget: ${budget}\nDetails: ${message}`
      );
      const whatsappUrl = `https://wa.me/919123456789?text=${text}`;
      
      const confirmWhatsapp = confirm("Inquiry recorded! Would you like to connect directly on WhatsApp with our Hazaribagh HQ team for faster quote delivery?");
      if (confirmWhatsapp) {
        window.open(whatsappUrl, '_blank');
      }
    }, 600);
  });
});
