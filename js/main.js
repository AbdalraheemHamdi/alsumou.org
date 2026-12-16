(function () {
    'use strict';

    /*BILINGUAL*/
    const dict = {
    ar: {
        org_name: 'منظمة السمو الخيرية',
        org_tagline: 'خلي خيرك يكون لغيرك',  
        nav_home: 'الرئيسية',
        nav_about: 'من نحن',
        nav_projects: 'المشاريع',
        nav_stats: 'إحصائيات',
        nav_contact: 'اتصل بنا',
        hero_badge_1: 'معاً نصنع الأمل',
        hero_title_1: 'نمدّ أيادي العطاء لنرتقي بالإنسان والمجتمع',
        hero_desc_1: 'تعمل منظمة السمو الخيرية على تقديم الإغاثة العاجلة والمشاريع التنموية المستدامة للأسر المتعففة في مختلف ولايات السودان.',
        hero_cta_1: 'استكشف مشاريعنا',
        hero_cta_2: 'تواصل معنا',
        hero_badge_2: 'التكافل الاجتماعي',
        hero_title_2: 'قوافل الخير والسلال الغذائية لكل محتاج',
        hero_desc_2: 'نصل إلى المناطق الأكثر احتياجاً لتأمين الغذاء والدواء والمياه الصالحة للشرب بكرامة وشفافية تامة.',
        hero_cta_3: 'تعرف علينا',
        hero_badge_3: 'التنمية المستدامة',
        hero_title_3: 'نستثمر في التعليم وتمكين الأسر المنتجة',
        hero_desc_3: 'برامج نوعية لدعم الطلاب والأيتام وتدريب الأسر لتحويل الاحتياج إلى إنتاج واكتفاء ذاتي مستدام.',
        hero_cta_4: 'إنجازاتنا بالأرقام',
        about_badge: 'هويتنا وقيمنا',
        about_title: 'من نحن',
        about_subtitle: 'منظمة السمو الخيرية هي مؤسسة طوعية إنسانية وتنموية تسعى لترسيخ قيم التكافل والتراحم، وتقديم حلول مستدامة ترفع المعاناة وتبني الإنسان.',
        vision_title: 'الرؤية',
        vision_text: 'الريادة والتميز في العمل الإنساني والتنموي المستدام لبناء مجتمع سوداني متكافل ينعم أفراده بالكرامة والعدالة والازدهار.',
        mission_title: 'الرسالة',
        mission_text: 'تقديم العون الإغاثي العاجل، والرعاية الصحية والتعليمية، وتمكين الأسر المتعففة والشباب عبر مبادرات نوعية ومشاريع تنموية ذات أثر مستدام.',
        goals_title: 'الأهداف',
        goals_text: 'تعزيز ثقافة التطوع والتكافل المجتمعي، كفالة الأيتام والطلاب، توفير المياه النقية، وتأهيل الأسر المنتجة لتحقيق الاكتفاء الذاتي.',
        projects_badge: 'أثرٌ ملموس على الأرض',
        projects_title: 'أبرز المشاريع',
        projects_subtitle: 'نماذج من أحدث 5 مشاريع إغاثية وتنموية نفذتها المنظمة لخدمة أهلنا',
        stats_badge: 'مسيرة العطاء',
        stats_title: 'إحصائيات وأرقام',
        stat_1_label: 'سنوات خبرة',
        stat_2_label: 'مشروع تم تنفيذه',
        stat_3_label: 'عضواً',
        contact_badge: 'نسعد بتواصلكم',
        contact_title: 'اتصل بنا',
        contact_subtitle: 'للاستفسارات، الشراكات، أو المساهمة في مشاريعنا الخيرية، يرجى تعبئة النموذج أدناه',
        form_name: 'الاسم',
        form_whatsapp: 'رقم واتساب (بمفتاح الدولة)',
        form_email: 'الإيميل',
        form_subject: 'العنوان',
        form_inquiry: 'الاستفسار',
        form_submit: 'إرسال',
        ph_name: 'أدخل اسمك الكامل',
        ph_subject: 'موضوع الرسالة',
        ph_inquiry: 'اكتب تفاصيل استفسارك هنا...',
        form_success: 'تم تجهيز رسالتك بنجاح! يتم الآن فتح تطبيق البريد لإرسالها إلى المنظمة.',
        form_offline: 'أنت غير متصل بالإنترنت حالياً! يرجى التحقق من الاتصال وإعادة المحاولة.',
        footer_about: 'مؤسسة إنسانية طوعية تعمل من أجل التكافل الاجتماعي، الإغاثة العاجلة، والتنمية المستدامة لخدمة الإنسان.',
        footer_links_title: 'روابط سريعة',
        footer_social_title: 'تابعنا على منصات التواصل',
        footer_rights: '© 2026 منظمة السمو الخيرية. جميع الحقوق محفوظة.',
        dev_prefix: 'تم التطوير بواسطة مبادرة',
        dev_brand: 'ديجيدان'
    },
    en: {
        org_name: 'Al-Sumou Charity Organization',
        org_tagline: 'Let your kindness extend to others',
        nav_home: 'Home',
        nav_about: 'About Us',
        nav_projects: 'Projects',
        nav_stats: 'Statistics',
        nav_contact: 'Contact Us',
        hero_badge_1: 'Together We Create Hope',
        hero_title_1: 'United in Giving',
        hero_desc_1: 'A voluntary charity dedicated to supporting children, women, families in need, and the vulnerable since its inception',
        hero_cta_1: 'Explore Projects',
        hero_cta_2: 'Contact Us',
        hero_badge_2: 'Social Solidarity',
        hero_title_2: 'Initiatives That Create Impact',
        hero_desc_2: 'Actively advancing humanitarian, health, and awareness initiatives to support and empower the community',
        hero_cta_3: 'Learn About Us',
        hero_badge_3: 'Sustainable Development',
        hero_title_3: 'An Umbrella of Good for All',
        hero_desc_3: 'We believe goodness and stability are a shared responsibility and an umbrella that must embrace everyone',
        hero_cta_4: 'Our Impact in Numbers',
        about_badge: 'Our Identity & Values',

        about_title: 'About Us',
        about_subtitle: 'Al-Sumou Charitable Organization is a philanthropic institution operating in the field of voluntary and humanitarian work. Target Groups: Orphans and widows, underprivileged families, the elderly, and disaster and relief response.',
        
        vision_title: 'Vision',
        vision_text: 'Pioneering excellence in sustainable humanitarian and developmental work, and serving as an inclusive umbrella for all segments of society to build a Sudanese community where individuals enjoy dignity and justice.',
        
        mission_title: 'Mission',
        mission_text: 'Providing aid and empowering underprivileged families through productive projects for their advancement, caring for orphans, youth, and the elderly, and leaving a lasting impact wherever there is need.',

        goals_title: 'Goals',
        goals_text: 'Promoting volunteerism, sponsoring orphans and students, providing clean water, and qualifying productive families for self-sufficiency.',
        projects_badge: 'Tangible Ground Impact',
        projects_title: 'Featured Projects',
        projects_subtitle: 'Highlights of our latest 5 humanitarian and developmental projects serving communities',
        stats_badge: 'Journey of Giving',
        stats_title: 'Statistics & Impact',
        stat_1_label: 'Years of Experience',
        stat_2_label: 'Completed Projects',
        stat_3_label: 'Active Members',
        contact_badge: 'We Welcome Your Message',
        contact_title: 'Contact Us',
        contact_subtitle: 'For inquiries, partnerships, or contributing to our charitable initiatives, please fill out the form below',
        form_name: 'Full Name',
        form_whatsapp: 'WhatsApp Number (with Country Code)',
        form_email: 'Email Address',
        form_subject: 'Subject',
        form_inquiry: 'Inquiry',
        form_submit: 'Send Message',
        ph_name: 'Enter your full name',
        ph_subject: 'Message subject',
        ph_inquiry: 'Write your inquiry details here...',
        form_success: 'Your message is ready! Opening your email client to send it to Al-Sumou Charity.',
        form_offline: 'You are currently offline! Please check your connection and try again.',
        footer_about: 'A voluntary humanitarian organization working for social solidarity, urgent relief, and sustainable development.',
        footer_links_title: 'Quick Links',
        footer_social_title: 'Follow Us on Social Media',
        footer_rights: '© 2026 Al-Sumou Charity Organization. All rights reserved.',
        dev_prefix: 'Developed by',
        dev_brand: 'DigiDan'
    }
    };

    
    /*PROJECTS*/
    const projects = [
    {
        image: './img/projects_1.jpg',
        title_ar: 'مشاريع إنتاجية للارامل',
        title_en: 'Income-Generating Projects for Widows',
        desc_ar: 'نمكّن المرأة من بناء مشروعها الخاص لتحقيق الاكتفاء الذاتي والاستقلال الاقتصادي',
        desc_en: 'Empowering women to launch their own ventures toward self-reliance and economic independence.',
        date_ar: '15 مارس 2026',
        date_en: '15 Mar 2026',
        loc_ar: 'الخرطوم',
        loc_en: 'Khartoum'
    },
    {
        image: './img/projects_2.jpg',
        title_ar: 'القافلة الطبية العلاجية الشاملة',
        title_en: 'Free Medical Days',
        desc_ar: 'نوفر رعاية صحية مجانية انطلاقاً من إيماننا بأن صحة الإنسان أولوية لا تُقدّر بثمن',
        desc_en: 'Providing free healthcare out of our conviction that human health is a priceless priority.',
    },
    {
        image: './img/projects_3.jpg',
        title_ar: 'كفالة الأيتام',
        title_en: 'Orphan Sponsorship',
        desc_ar: 'كن سنداً وملجأً آمناً ليتيم عبر كفالة ترعى احتياجاته وتصون مستقبله',
        desc_en: 'Be a steady support and safe haven for an orphan through sponsorship that meets their needs and safeguards their future.',
    },
    {
        image: './img/projects_4.jpeg',
        title_ar: 'حقيبة السمو الرمضانية',
        title_en: 'Al-Sumou Ramadan Bag',
        desc_ar: 'نصل إلى الأسر خلال شهر رمضان بحقائب غذائية تعزز التكافل وتخفف أعباء المعيشة',
        desc_en: 'Reaching families during Ramadan with food parcels that foster solidarity and ease living burdens.',
    },
    {
        image: './img/projects_5.jfif',
        title_ar: 'مشروع فرحة المدرسة ',
        title_en: 'School Joy Project',
        desc_ar: 'نحرص سنوياً على توفير الحقائب والملابس والدفاتر المدرسية لإدخال البهجة على كل طفل',
        desc_en: 'Annually providing school bags, clothing, and notebooks to bring joy to every child.',
    }
    ];

    let lang = 'ar';

    /*PROJECTS SLIDING*/
    function renderProjects() {
    const track = document.getElementById('projectsTrack');
    if (!track) return;
    const dir = lang === 'ar' ? 'rtl' : 'ltr';

    const html = projects.map((p) => {
        const title = lang === 'ar' ? p.title_ar : p.title_en;
        const desc = lang === 'ar' ? p.desc_ar : p.desc_en;

        return `
        <article class="project-card" dir="${dir}">
            <div class="project-media">
            <img src="${p.image}" alt="${title}" class="project-img" loading="lazy" />
            </div>
            <div class="project-body">
            <div>
                <h3 class="project-title">${title}</h3>
                <p class="project-desc">${desc}</p>
            </div>
            </div>
            </div>
        </article>
        `;
    }).join('');

    track.innerHTML = html + html;
    }


    /*BILINGUAL SWITCHING*/
    function setLanguage(nextLang) {
    lang = nextLang;
    document.documentElement.lang = nextLang;
    document.documentElement.dir = nextLang === 'ar' ? 'rtl' : 'ltr';
    document.getElementById('langToggle').textContent = nextLang === 'ar' ? 'EN' : 'عربي';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
        const k = el.getAttribute('data-i18n');
        if (dict[nextLang][k]) el.textContent = dict[nextLang][k];
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
        const k = el.getAttribute('data-i18n-placeholder');
        if (dict[nextLang][k]) el.placeholder = dict[nextLang][k];
    });

    renderProjects();
    }

    document.getElementById('langToggle').addEventListener('click', () => {
    setLanguage(lang === 'ar' ? 'en' : 'ar');
    });

    /*MOBILE MENU*/
    const burgerBtn = document.getElementById('burgerBtn');
    const mobileDrawer = document.getElementById('mobileDrawer');
    const burgerOpen = document.getElementById('burgerOpen');
    const burgerClose = document.getElementById('burgerClose');

    function setDrawer(open) {
    mobileDrawer.classList.toggle('open', open);
    burgerOpen.style.display = open ? 'none' : 'block';
    burgerClose.style.display = open ? 'block' : 'none';
    burgerBtn.setAttribute('aria-expanded', String(open));
    }

    burgerBtn.addEventListener('click', () => {
    setDrawer(!mobileDrawer.classList.contains('open'));
    });

    document.querySelectorAll('.drawer-link').forEach((link) => {
    link.addEventListener('click', () => setDrawer(false));
    });

    /*HERO SLIDER*/
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.hero-dot');
    let slideIdx = 0;
    let timer = null;

    function goToSlide(idx) {
    slideIdx = (idx + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle('active', i === slideIdx));
    dots.forEach((d, i) => d.classList.toggle('active', i === slideIdx));
    }

    function restartTimer() {
    clearInterval(timer);
    timer = setInterval(() => goToSlide(slideIdx + 1), 6000);
    }

    document.getElementById('heroPrevLeft').addEventListener('click', () => {
    goToSlide(slideIdx - 1);
    restartTimer();
    });

    document.getElementById('heroNextRight').addEventListener('click', () => {
    goToSlide(slideIdx + 1);
    restartTimer();
    });

    dots.forEach((dot) => {
    dot.addEventListener('click', () => {
        goToSlide(Number(dot.dataset.slide));
        restartTimer();
    });
    });

    restartTimer();

    /*STATS COUNTERS*/
    const counters = document.querySelectorAll('.counter');
    let counted = false;

    function runCounters() {
    if (counted) return;
    counted = true;
    const duration = 1500;
    const start = performance.now();

    function step(now) {
        const p = Math.min((now - start) / duration, 1);
        const ease = 1 - Math.pow(1 - p, 3);
        counters.forEach((c) => {
        const target = Number(c.dataset.target);
        c.textContent = p < 1 ? Math.floor(ease * target) : target;
        });
        if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
    }

    const statsEl = document.getElementById('stats');
    if ('IntersectionObserver' in window && statsEl) {
    const io = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
        runCounters();
        io.disconnect();
        }
    }, { threshold: 0.25 });
    io.observe(statsEl);
    } else {
    runCounters();
    }

    /*CONTACT FORM*/
    const feedback = document.getElementById('formFeedback');

    function showFeedback(msg, isError) {
    feedback.textContent = msg;
    feedback.className = 'form-feedback show ' + (isError ? 'feedback-err' : 'feedback-ok');
    }

    document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();

    if (!navigator.onLine) {
        showFeedback(dict[lang].form_offline, true);
        return;
    }

    const name = document.getElementById('fullName').value.trim();
    const whatsapp = document.getElementById('whatsapp').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const inquiry = document.getElementById('inquiry').value.trim();

    const mailSub = encodeURIComponent(`[منظمة السمو الخيرية] ${subject}`);
    const mailBody = encodeURIComponent(
        `الاسم: ${name}\n` +
        `رقم واتساب: ${whatsapp}\n` +
        `الإيميل: ${email}\n` +
        `العنوان: ${subject}\n\n` +
        `الاستفسار:\n${inquiry}`
    );

    showFeedback(dict[lang].form_success, false);
    window.location.href = `mailto:limyahassan979@gmail.com?subject=${mailSub}&body=${mailBody}`;
    });

    renderProjects();
})();