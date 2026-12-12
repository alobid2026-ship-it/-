document.addEventListener('DOMContentLoaded', () => {
  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');
  const langToggle = document.getElementById('langToggle');
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  const consultationForm = document.getElementById('consultationForm');
  const sendEmailBtn = document.getElementById('sendEmailBtn');

  let currentLang = localStorage.getItem('lawyer_lang') || 'ar';

  // 1. Dark / Light Theme Toggle (Dark is default)
  const savedTheme = localStorage.getItem('lawyer_theme') || 'dark';
  htmlEl.setAttribute('data-theme', savedTheme);
  if (themeIcon) {
    themeIcon.textContent = savedTheme === 'dark' ? '☀️' : '🌙';
  }

  themeToggle?.addEventListener('click', () => {
    const activeTheme = htmlEl.getAttribute('data-theme');
    const nextTheme = activeTheme === 'dark' ? 'light' : 'dark';
    htmlEl.setAttribute('data-theme', nextTheme);
    localStorage.setItem('lawyer_theme', nextTheme);
    if (themeIcon) {
      themeIcon.textContent = nextTheme === 'dark' ? '☀️' : '🌙';
    }
  });

  // 2. Bilingual AR / EN Switcher
  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('lawyer_lang', lang);
    htmlEl.setAttribute('lang', lang);
    htmlEl.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    if (langToggle) {
      langToggle.textContent = lang === 'ar' ? 'EN' : 'عربي';
    }

    document.querySelectorAll('[data-ar][data-en]').forEach((el) => {
      el.textContent = el.getAttribute(`data-${lang}`);
    });

    const nameInput = document.getElementById('clientName');
    const msgInput = document.getElementById('clientMessage');
    if (nameInput && msgInput) {
      if (lang === 'ar') {
        nameInput.placeholder = 'مثال: محمد الأحمد / شركة ...';
        msgInput.placeholder = 'يرجى كتابة نبذة مختصرة عن الاستشارة أو الموضوع القانوني...';
      } else {
        nameInput.placeholder = 'e.g., John Doe / Company Name...';
        msgInput.placeholder = 'Please write a brief summary of your legal inquiry...';
      }
    }

    const tabFilterInput = document.getElementById('tabFilterInput');
    if (tabFilterInput) {
      tabFilterInput.placeholder =
        lang === 'ar'
          ? 'ابحث عن تبويب (مثل: المدنية، الجمركية، المراسيم...)'
          : 'Search tabs (e.g., Civil, Customs, Decrees...)';
    }

    if (typeof window.renderLegalLibrary === 'function') {
      window.renderLegalLibrary();
    }
  }

  langToggle?.addEventListener('click', () => {
    const nextLang = currentLang === 'ar' ? 'en' : 'ar';
    applyLanguage(nextLang);
  });

  // 3. Mobile Navigation Menu
  menuToggle?.addEventListener('click', () => {
    navLinks?.classList.toggle('active');
  });

  navLinks?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
    });
  });

  // 4. Scroll Fade-In Animations
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll('.fade-in').forEach((el) => observer.observe(el));

  // 5. Consultation Form -> WhatsApp & Email Dispatch
  function buildInquiryText() {
    const name = document.getElementById('clientName')?.value.trim() || '';
    const serviceSelect = document.getElementById('serviceType');
    const selectedOption = serviceSelect?.options[serviceSelect.selectedIndex];
    const service = selectedOption?.getAttribute(`data-${currentLang}`) || selectedOption?.value || '';
    const message = document.getElementById('clientMessage')?.value.trim() || '';

    if (currentLang === 'ar') {
      return `السلام عليكم أستاذ علي الأشعب،\nالاسم/الجهة: ${name}\nالخدمة المطلوبة: ${service}\nالتفاصيل: ${message}`;
    }
    return `Hello Attorney Ali Al-Ashaab,\nName/Entity: ${name}\nRequested Service: ${service}\nDetails: ${message}`;
  }

  consultationForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = encodeURIComponent(buildInquiryText());
    window.open(`https://wa.me/963988659590?text=${text}`, '_blank', 'noopener,noreferrer');
  });

  sendEmailBtn?.addEventListener('click', () => {
    if (!consultationForm?.reportValidity()) return;
    const subject = encodeURIComponent(
      currentLang === 'ar'
        ? 'طلب استشارة قانونية — موقع علي الأشعب'
        : 'Legal Consultation Request — Ali Al-Ashaab'
    );
    const body = encodeURIComponent(buildInquiryText());
    window.location.href = `mailto:alfrat007@gmail.com?subject=${subject}&body=${body}`;
  });

  // 6. Legal Library Page Tabs (library.html)
  const legalTabsContainer = document.getElementById('legalTabsContainer');
  const activeTabPanel = document.getElementById('activeTabPanel');
  const tabFilterInput = document.getElementById('tabFilterInput');
  const tabsCounter = document.getElementById('tabsCounter');

  if (legalTabsContainer && activeTabPanel) {
    const legalTabs = [
      { ar: 'الدستور و السلطة التشريعية', en: 'Constitution & Legislative Authority' },
      { ar: 'أنظمة تنفيذية رقابية', en: 'Executive & Regulatory Systems' },
      { ar: 'قوانين السلطة القضائية', en: 'Judicial Authority Laws' },
      { ar: 'قوانين الإدارة المحلية والبلدية', en: 'Local Administration & Municipal Laws' },
      { ar: 'تشريعات العفو العام', en: 'General Amnesty Legislation' },
      { ar: 'تشريعات الأعلام والصحافة', en: 'Media & Press Legislation' },
      { ar: 'تشريعات المحاماة', en: 'Legal Profession & Bar Legislation' },
      { ar: 'تشريعات الإجراءات والمرافعات', en: 'Civil & Judicial Procedures Legislation' },
      { ar: 'التشريعات المدنية', en: 'Civil Legislation' },
      { ar: 'تشريعات العقوبات الجنائية', en: 'Criminal Penal Legislation' },
      { ar: 'تشريعات الأحوال الشخصية والدينية', en: 'Personal & Religious Status Legislation' },
      { ar: 'تشريعات الأحوال المدنية', en: 'Civil Status Registry Legislation' },
      { ar: 'تشريعات العمل والخدمة المدنية', en: 'Labor & Civil Service Legislation' },
      { ar: 'تشريعات الإيجارات', en: 'Leasing & Rental Legislation' },
      { ar: 'التشريعات التجارية', en: 'Commercial Legislation' },
      { ar: 'تشريعات التأمينات الاجتماعية', en: 'Social Insurance Legislation' },
      { ar: 'التشريعات المالية', en: 'Financial Legislation' },
      { ar: 'تشريعات وأنظمة المصارف', en: 'Banking Laws & Regulations' },
      { ar: 'تشريعات استثمارية', en: 'Investment Legislation' },
      { ar: 'التشريعات والأنظمة الجمركية', en: 'Customs Laws & Regulations' },
      { ar: 'تشريعات صناعية', en: 'Industrial Legislation' },
      { ar: 'تشريعات عقارية', en: 'Real Estate Legislation' },
      { ar: 'السكن التعاوني', en: 'Cooperative Housing' },
      { ar: 'تشريعات الصحة', en: 'Health Legislation' },
      { ar: 'تشريعات الثروة الزراعية و الحيوانية', en: 'Agricultural & Livestock Wealth Legislation' },
      { ar: 'الأنظمة النقابية وهيئات النفع العام', en: 'Syndicates & Public Benefit Bodies' },
      { ar: 'أنظمة العقود الادارية', en: 'Administrative Contracts Regulations' },
      { ar: 'مواثيق المنظمات الدولية والاقليمية', en: 'International & Regional Organization Charters' },
      { ar: 'حماية الملكية الفكرية', en: 'Intellectual Property Protection' },
      { ar: 'تشريعات حماية البيئة', en: 'Environmental Protection Legislation' },
      { ar: 'تشريعات الاستملاك', en: 'Expropriation Legislation' },
      { ar: 'هيئات التعليم العالي', en: 'Higher Education Bodies' },
      { ar: 'تنظيم مؤسسات التعليم ما قبل الجامعي', en: 'Pre-University Education Institutions' },
      { ar: 'تنظيم النقل و المواصلات و الاتصالات', en: 'Transport, Communications & Telecom Regulation' },
      { ar: 'تنظيم مزاولة المهن', en: 'Regulation of Practicing Professions' },
      { ar: 'مراقبة الصناعات و الاعمال التجارية', en: 'Supervision of Industries & Commercial Activities' },
      { ar: 'تنظيم تجارة و اعمال وسائط النقل', en: 'Regulation of Transport Vehicles Trade & Operations' },
      { ar: 'تشريعات صرف و تحويل العملات', en: 'Foreign Exchange & Currency Transfer Legislation' },
      { ar: 'تشريعات الرواتب و التعويضات و المكافآت', en: 'Salaries, Compensations & Bonuses Legislation' },
      { ar: 'تنظيم و حماية المجتمع و الحقوق العامة', en: 'Society Protection & Public Rights Regulation' },
      { ar: 'تشريعات و أنظمة متنوعة', en: 'Miscellaneous Legislation & Regulations' },
      { ar: 'مراسيم رئاسية', en: 'Presidential Decrees' }
    ];

    let activeIndex = 0;
    let filterText = '';

    function renderPanel() {
      const currentTab = legalTabs[activeIndex];
      const title = currentLang === 'ar' ? currentTab.ar : currentTab.en;
      const badgeLabel =
        currentLang === 'ar'
          ? `تبويب رقم ${activeIndex + 1} من ${legalTabs.length}`
          : `Tab ${activeIndex + 1} of ${legalTabs.length}`;

      const waMsg = encodeURIComponent(
        currentLang === 'ar'
          ? `السلام عليكم أستاذ علي الأشعب، أود الاستفسار أو طلب مرجع قانوني ضمن تبويب: (${currentTab.ar}).`
          : `Hello Attorney Ali Al-Ashaab, I would like to inquire about a legal reference under: (${currentTab.en}).`
      );

      activeTabPanel.innerHTML = `
        <div class="panel-header">
          <div>
            <span class="panel-badge">${badgeLabel}</span>
            <h2 class="panel-title">${title}</h2>
          </div>
        </div>
        <div class="panel-body">
          <p>
            ${
              currentLang === 'ar'
                ? `هذا القسم مخصص للنصوص التشريعية، القوانين النافذة، والأنظمة المتعلقة بـ «${currentTab.ar}». يمكنك إضافة الملفات والمواد القانونية الخاصة بهذا التبويب هنا.`
                : `This section is dedicated to statutory texts, applicable laws, and regulations under "${currentTab.en}".`
            }
          </p>
          <div class="panel-placeholder-box">
            <h3>${currentLang === 'ar' ? '📂 محتوى التبويب' : '📂 Section Content'}</h3>
            <p>
              ${
                currentLang === 'ar'
                  ? 'لا توجد ملفات أو نصوص مرفوعة حالياً في هذا التبويب — جاهز لإضافة القوانين والمراسيم وروابط PDF.'
                  : 'No documents uploaded under this tab yet — ready for statutes, decrees, and PDF links.'
              }
            </p>
          </div>
          <div class="panel-actions">
            <a href="https://wa.me/963988659590?text=${waMsg}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
              ${currentLang === 'ar' ? 'اطلب نصاً قانونياً أو استشارة حول هذا التبويب' : 'Request Statute or Consultation'}
            </a>
            <a href="index.html#contact" class="btn btn-outline">
              ${currentLang === 'ar' ? 'نموذج التواصل المباشر' : 'Contact Form'}
            </a>
          </div>
        </div>
      `;
    }

    window.renderLegalLibrary = function () {
      const q = filterText.trim().toLowerCase();
      const filtered = legalTabs
        .map((tab, idx) => ({ ...tab, idx }))
        .filter((item) => {
          if (!q) return true;
          return item.ar.toLowerCase().includes(q) || item.en.toLowerCase().includes(q);
        });

      if (tabsCounter) {
        tabsCounter.textContent =
          currentLang === 'ar'
            ? `عدد التبويبات المعروضة: ${filtered.length} من أصل ${legalTabs.length}`
            : `Showing ${filtered.length} of ${legalTabs.length} tabs`;
      }

      if (!filtered.length) {
        legalTabsContainer.innerHTML = `<p style="color: var(--text-secondary);">${
          currentLang === 'ar' ? 'لا يوجد تبويب مطابق لعبارة البحث.' : 'No matching tab found.'
        }</p>`;
        return;
      }

      if (!filtered.some((item) => item.idx === activeIndex)) {
        activeIndex = filtered[0].idx;
      }

      legalTabsContainer.innerHTML = filtered
        .map((item) => {
          const isActive = item.idx === activeIndex;
          const label = currentLang === 'ar' ? item.ar : item.en;
          return `
            <button
              type="button"
              role="tab"
              aria-selected="${isActive}"
              class="legal-tab-btn ${isActive ? 'active' : ''}"
              data-idx="${item.idx}"
            >
              <span class="tab-index">${item.idx + 1}.</span>
              <span>${label}</span>
            </button>
          `;
        })
        .join('');

      legalTabsContainer.querySelectorAll('.legal-tab-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeIndex = Number(btn.dataset.idx);
          window.renderLegalLibrary();
        });
      });

      renderPanel();
    };

    tabFilterInput?.addEventListener('input', (e) => {
      filterText = e.target.value;
      window.renderLegalLibrary();
    });
  }

  // Initialize language on load
  applyLanguage(currentLang);
});