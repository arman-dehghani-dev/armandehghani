            const screenMode = document.getElementById('screen-mode');
            const typing = document.getElementById('typing');
            const items = document.querySelectorAll('.reveal');
            const bars = document.querySelectorAll('.progress-bar');
            const enBtn = document.getElementById('en-btn');
            const faBtn = document.getElementById('fa-btn');
            const toTop = document.getElementById('to-top');
            const navLinks = document.querySelectorAll('.nav-underline .nav-link');
            const themeMeta = document.querySelector('meta[name="theme-color"]');

            // ذخیره و خوندن امن از localStorage (اگه مرورگر اجازه نداد، سایت خراب نشه)
            function safeGet(key) {
                try { return localStorage.getItem(key); } catch (e) { return null; }
            }
            function safeSet(key, value) {
                try { localStorage.setItem(key, value); } catch (e) {}
            }

            const wordsByLang = {
                en: [
                    'Software engineer',
                    'Programmer',
                    'Front-end developer',
                    // 'Backend developer',
                    'UI / UX Designer'
                ],
                fa: [
                    'مهندس نرم‌افزار',
                    'برنامه‌نویس',
                    'توسعه‌دهنده فرانت‌اند',
                    // 'توسعه‌دهنده بک‌اند',
                    'طراح UI / UX'
                ]
            };

            const translations = {
                en: {
                    skip: 'Skip to content',
                    home: 'HOME',
                    about: 'ABOUT',
                    skills: 'SKILLS',
                    projects: 'PROJECTS',
                    themeLabel: 'Toggle light / dark mode',
                    toTop: 'Back to top',
                    greeting: "Hey there! I'm",
                    firstName: 'ARMAN',
                    lastName: 'DEHGHANI',
                    iAm: "I'm a",
                    iAmEnd: '',
                    intro: "I'm a Computer Engineering student and an aspiring Software Engineer passionate about web development, programming, and artificial intelligence. I'm currently building my skills, creating projects, and exploring new technologies to turn ideas into real-world solutions.",
                    location: 'Shiraz, Iran',
                    ready: 'ready to collaborate',
                    viewProjects: 'View projects',
                    contactMe: 'Contact me',
                    aboutTitle: 'ABOUT ME',
                    fieldLabel: 'FIELD OF STUDY',
                    fieldValue: 'Computer Engineering',
                    uniLabel: 'UNIVERSITY',
                    uniValue: 'Pardis University, Shiraz',
                    emailLabel: 'Email',
                    instaLabel: 'Instagram',
                    skillsTitle: 'MY SKILLS',
                    projectsTitle: 'MY PROJECTS',
                    viewProject: 'View project',
                    p1Title: 'Music Player',
                    p1Desc: 'A responsive music player with a rotating album cover and play / pause controls.',
                    p2Title: 'Todo List App',
                    p2Desc: 'A simple task manager where you can add, complete and remove your daily tasks.',
                    p3Title: 'Flashcard App',
                    p3Desc: 'Memory flashcards for practice and learning, with data saved in the browser.',
                    p4Title: 'New Year Countdown',
                    p4Desc: 'A countdown timer to the new year with Persian (Jalali) calendar support.',
                    contactTitle: "Let's work together",
                    contactText: 'Have a project in mind or just want to say hi? My inbox is always open.',
                    emailMe: 'Email me',
                    copyName: 'Arman Dehghani'
                },

                fa: {
                    skip: 'پرش به محتوا',
                    home: 'خانه',
                    about: 'درباره من',
                    skills: 'مهارت‌ها',
                    projects: 'پروژه‌ها',
                    themeLabel: 'تغییر حالت روشن / تاریک',
                    toTop: 'بازگشت به بالا',
                    greeting: 'سلام! من',
                    firstName: 'آرمان',
                    lastName: ' دهقانی هستم',
                    iAm: 'من یک',
                    iAmEnd: 'هستم',
                    intro: 'من دانشجوی مهندسی کامپیوتر و یک مهندس نرم‌افزار آینده‌دار هستم که به توسعه وب، برنامه‌نویسی و هوش مصنوعی علاقه دارم. در حال حاضر مشغول تقویت مهارت‌هایم، ساخت پروژه‌ها و یادگیری فناوری‌های جدید هستم تا ایده‌ها را به راه‌حل‌های واقعی تبدیل کنم.',
                    location: 'شیراز، ایران',
                    ready: 'آماده همکاری',
                    viewProjects: 'مشاهده پروژه‌ها',
                    contactMe: 'تماس با من',
                    aboutTitle: 'درباره من',
                    fieldLabel: 'رشته تحصیلی',
                    fieldValue: 'مهندسی کامپیوتر',
                    uniLabel: 'دانشگاه',
                    uniValue: 'دانشگاه پردیس، شیراز',
                    emailLabel: 'ایمیل',
                    instaLabel: 'اینستاگرام',
                    skillsTitle: 'مهارت‌های من',
                    projectsTitle: 'پروژه‌های من',
                    viewProject: 'مشاهده پروژه',
                    p1Title: 'پخش‌کننده موسیقی',
                    p1Desc: 'پخش‌کننده‌ی موسیقی ریسپانسیو با کاور چرخان و کنترل پخش و مکث.',
                    p2Title: 'برنامه‌ی لیست کارها',
                    p2Desc: 'مدیریت ساده‌ی کارهای روزانه با امکان افزودن، انجام‌شده‌کردن و حذف.',
                    p3Title: 'برنامه‌ی فلش‌کارت',
                    p3Desc: 'فلش‌کارت‌های حافظه برای تمرین و یادگیری، با ذخیره‌ی اطلاعات در مرورگر.',
                    p4Title: 'شمارش معکوس سال نو',
                    p4Desc: 'تایمر شمارش معکوس تا سال نو با پشتیبانی از تقویم شمسی.',
                    contactTitle: 'بیایید با هم کار کنیم',
                    contactText: 'پروژه‌ای در ذهن دارید یا فقط می‌خواهید سلام کنید؟ ایمیل من همیشه در دسترس است.',
                    emailMe: 'ایمیل بزنید',
                    copyName: 'آرمان دهقانی'
                }
            };


            let currentLang = 'en';
            let wordIndex = 0;
            let charIndex = 0;
            let deleting = false;
            let typingTimer;   // برای اینکه موقع عوض شدن زبان تایمر قبلی رو بتونیم متوقف کنیم

            function typeEffect(){
                const words = wordsByLang[currentLang];
                const word = words[wordIndex];

                if(!deleting){
                    charIndex++;
                    typing.textContent = word.slice(0 , charIndex);

                    if(charIndex === word.length){
                        deleting = true;
                        typingTimer = setTimeout(typeEffect , 1000);   //تایم مکث کردن
                        return;
                    }
                    typingTimer = setTimeout(typeEffect , 100);  //تایم تایپ کردن
                }
                else{
                    charIndex--;
                    typing.textContent = word.slice(0 , charIndex);

                    if(charIndex === 0){
                        deleting = false;
                        wordIndex = (wordIndex + 1) % words.length;
                        typingTimer = setTimeout(typeEffect , 300);   //تایم تایپ کردن جدید
                        return;
                    }
                    typingTimer = setTimeout(typeEffect , 50);
                }
            }

            //screen mode:

            function applyTheme(light) {
                document.body.classList.toggle('light', light);

                screenMode.innerHTML = light
                    ? '<i class="fa fa-moon moon-icon" aria-hidden="true"></i>'
                    : '<i class="fa fa-sun sun-icon" aria-hidden="true"></i>';

                screenMode.setAttribute('aria-pressed', String(light));

                if (themeMeta) {
                    themeMeta.setAttribute('content', light ? '#f8fafc' : '#080d1a');
                }
            }

            screenMode.addEventListener('click' , function(){
                const light = !document.body.classList.contains('light');
                applyTheme(light);
                safeSet('theme', light ? 'light' : 'dark');   // انتخاب کاربر یادش بمونه
            });

            //scroll narm:

            const observer = new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('show');
                        observer.unobserve(entry.target);
                    }
                });
            }, {
                threshold: 0.15
            });

            items.forEach((item) => {
                observer.observe(item);
            });

            //narm tar shodan navar ha

            const barObserver = new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const bar = entry.target;
                        bar.style.width = bar.dataset.width;

                        barObserver.unobserve(bar);
                    }
                });
            }, {
                threshold: 0.2
            });

            bars.forEach((bar) => {
                barObserver.observe(bar);
            });

            //!!!change language!!!

            function changeLanguage(language) {
                currentLang = language;

                // همه‌ی متن‌هایی که data-i18n دارن عوض میشن
                document.querySelectorAll("[data-i18n]").forEach((element) => {
                    const text = translations[language][element.dataset.i18n];

                    if (text !== undefined) {
                        element.textContent = text;
                    }
                });

                // برچسب‌های دسترسی‌پذیری (aria-label)
                document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
                    const text = translations[language][element.dataset.i18nAria];

                    if (text !== undefined) {
                        element.setAttribute("aria-label", text);
                    }
                });

                // زبان و جهت صفحه
                document.documentElement.lang = language;
                document.documentElement.dir = language === "fa" ? "rtl" : "ltr";

                // دکمه‌ی فعال EN / FA
                enBtn.classList.toggle("active", language === "en");
                faBtn.classList.toggle("active", language === "fa");
                enBtn.setAttribute("aria-pressed", String(language === "en"));
                faBtn.setAttribute("aria-pressed", String(language === "fa"));

                safeSet("lang", language);

                clearTimeout(typingTimer);
                wordIndex = 0;
                charIndex = 0;
                deleting = false;
                typing.textContent = "";
                typeEffect();
            }

            enBtn.addEventListener("click", () => {
                changeLanguage("en");
            });

            faBtn.addEventListener("click", () => {
                changeLanguage("fa");
            });


            const sectionIds = ['home', 'about', 'skills', 'projects'];

            function updateOnScroll() {
                const y = window.scrollY;
                let current = 'home';

                sectionIds.forEach((id) => {
                    const el = document.getElementById(id);
                    if (el && el.getBoundingClientRect().top <= 160) {
                        current = id;
                    }
                });

                if (window.innerHeight + y >= document.documentElement.scrollHeight - 4) {
                    current = 'projects';
                }

                navLinks.forEach((link) => {
                    const isActive = link.getAttribute('href') === '#' + current;
                    link.classList.toggle('active', isActive);

                    if (isActive) {
                        link.setAttribute('aria-current', 'true');
                    } else {
                        link.removeAttribute('aria-current');
                    }
                });

                toTop.classList.toggle('show', y > 500);
            }

            let ticking = false;

            window.addEventListener('scroll', () => {
                if (!ticking) {
                    requestAnimationFrame(() => {
                        updateOnScroll();
                        ticking = false;
                    });
                    ticking = true;
                }
            }, { passive: true });

            window.addEventListener('resize', updateOnScroll);

            toTop.addEventListener('click', () => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });

            //!!! شروع !!!

            document.getElementById('year').textContent = new Date().getFullYear();

            applyTheme(safeGet('theme') === 'light');
            changeLanguage(safeGet('lang') === 'fa' ? 'fa' : 'en');   // تایپ هم از همین‌جا شروع میشه
            updateOnScroll();
