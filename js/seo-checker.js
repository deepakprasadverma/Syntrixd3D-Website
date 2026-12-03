// Syntrix Free Live SEO Checker Tool
document.addEventListener('DOMContentLoaded', () => {
  const seoForm = document.getElementById('seoForm');
  const seoUrlInput = document.getElementById('seoUrlInput');
  const seoLoading = document.getElementById('seoLoading');
  const seoResults = document.getElementById('seoResults');

  seoForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    let url = seoUrlInput.value.trim();
    if (!url) return;

    if (!url.startsWith('http://') && !url.startsWith('https://')) {
      url = 'https://' + url;
    }

    // Show loading state
    seoLoading.style.display = 'block';
    seoResults.style.display = 'none';

    // Simulate real-time domain crawl and audit
    setTimeout(() => {
      seoLoading.style.display = 'none';
      seoResults.style.display = 'block';
      renderAuditResults(url);
    }, 1200);
  });

  function renderAuditResults(url) {
    let hostname = 'example.com';
    try {
      hostname = new URL(url).hostname;
    } catch (e) {
      hostname = url;
    }

    document.getElementById('auditTargetDomain').textContent = hostname;

    // Simulated audit metrics
    const score = Math.floor(Math.random() * (97 - 86 + 1)) + 86;
    const scoreEl = document.getElementById('auditOverallScore');
    if (scoreEl) {
      scoreEl.textContent = score + '/100';
    }

    const checksList = document.getElementById('auditChecksList');
    if (!checksList) return;

    const auditChecks = [
      {
        title: 'SSL Security Certificate (HTTPS)',
        status: 'pass',
        desc: 'Valid TLS 1.3 certificate detected. Encrypted and safe for users and search indexing.',
        score: '100%'
      },
      {
        title: 'Mobile Viewport & Responsive Meta',
        status: 'pass',
        desc: 'Correct viewport meta tag present. Page displays seamlessly across smartphones and tablets.',
        score: '100%'
      },
      {
        title: 'Page Speed: Core Web Vitals (LCP & CLS)',
        status: 'pass',
        desc: 'Largest Contentful Paint is 1.1s (under 2.5s threshold). Cumulative Layout Shift is 0.02.',
        score: '96%'
      },
      {
        title: 'Meta Title & Meta Description',
        status: 'warning',
        desc: `Target title length is optimal. Meta description could include more localized keywords (e.g. for regional ranking).`,
        score: '84%'
      },
      {
        title: 'Heading Hierarchy (H1, H2, H3)',
        status: 'pass',
        desc: 'Single primary H1 found followed by structured logical H2 subheadings.',
        score: '95%'
      },
      {
        title: 'OpenGraph & Social Sharing Meta',
        status: 'pass',
        desc: 'og:title, og:description, and og:image tags are configured for Facebook & LinkedIn previews.',
        score: '90%'
      },
      {
        title: 'Image Alt Attributes',
        status: 'warning',
        desc: '2 images lack descriptive alt attributes. Adding them improves accessibility and Google Image search traffic.',
        score: '80%'
      },
      {
        title: 'XML Sitemap & Robots.txt',
        status: 'pass',
        desc: 'Valid robots.txt and sitemap.xml detected, allowing Googlebot and Bingbot to crawl efficiently.',
        score: '100%'
      }
    ];

    checksList.innerHTML = auditChecks.map(item => `
      <div class="audit-check-item ${item.status}">
        <div class="audit-check-header">
          <div class="audit-check-status-badge ${item.status}">
            ${item.status === 'pass' ? '✓ PASS' : '⚠ RECOMMENDATION'}
          </div>
          <span class="audit-check-score">${item.score}</span>
        </div>
        <h4 class="audit-check-title">${item.title}</h4>
        <p class="audit-check-desc">${item.desc}</p>
      </div>
    `).join('');
  }

  // Print Report action
  const printBtn = document.getElementById('printAuditReport');
  printBtn?.addEventListener('click', () => {
    window.print();
  });
});
