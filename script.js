// ==========================================================
// 安根創新 AiGenValue — 網站互動（中文 index.html 與英文 en/index.html 共用）
// ==========================================================

const LANG = (document.documentElement.lang || '').toLowerCase().startsWith('en') ? 'en' : 'zh';

const STRINGS = {
    zh: {
        copied: email => '已複製 ' + email,
        copyFailed: '無法自動複製，請手動選取 Email',
        prompts: [
            '建一個公司官網，有產品介紹、最新消息和聯絡表單',
            '建立客戶管理系統，業務登錄拜訪紀錄，主管看週報',
            '建置客服助理，讀取產品手冊回答問題，後台可看對話與工單'
        ]
    },
    en: {
        copied: email => 'Copied ' + email,
        copyFailed: "Couldn't copy automatically. Please select the email manually.",
        prompts: [
            'Build a company website with product pages, news and a contact form',
            'Build a CRM where sales log visits and managers get a weekly report',
            'Build a support assistant that answers from the product manual, with chats and tickets in the back office'
        ]
    }
}[LANG];

document.addEventListener('DOMContentLoaded', function () {
    initNavbar();
    initLanguageSwitch();
    initForms();
    initReveal();
    initHeroConsole();
});

// ---------- 語言切換 ----------
// 記住訪客手動選擇的語言，head 內的自動導向會優先採用
function initLanguageSwitch() {
    document.querySelectorAll('.lang-switch[data-lang]').forEach(link => {
        link.addEventListener('click', () => {
            try { localStorage.setItem('aigv-lang', link.dataset.lang); } catch (e) { /* 無法儲存時仍可正常切換 */ }
        });
    });
}

// ---------- 導航欄 ----------
function isMobileNav() {
    return window.matchMedia('(max-width: 1080px)').matches; // 與 styles.css 導覽列斷點同步
}

function initNavbar() {
    const navbar = document.querySelector('.navbar');
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function () {
            const open = navMenu.classList.toggle('active');
            hamburger.classList.toggle('active', open);
            hamburger.setAttribute('aria-expanded', String(open));
        });

        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', (e) => {
                // 手機版：點「產品」只展開子選單，不關閉主選單
                if (link.classList.contains('nav-dropdown-toggle') && isMobileNav()) {
                    e.preventDefault();
                    const item = link.closest('.nav-dropdown');
                    const open = item.classList.toggle('open');
                    link.setAttribute('aria-expanded', String(open));
                    return;
                }
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
                hamburger.setAttribute('aria-expanded', 'false');
                navMenu.querySelectorAll('.nav-dropdown.open').forEach(d => d.classList.remove('open'));
            });
        });
    }

    // 桌機版：點擊「產品」切換下拉；點外面或按 Esc 關閉
    const dropdown = document.querySelector('.nav-dropdown');
    if (dropdown) {
        const toggle = dropdown.querySelector('.nav-dropdown-toggle');
        toggle.addEventListener('click', (e) => {
            if (isMobileNav()) return;
            e.preventDefault();
            const open = dropdown.classList.toggle('open');
            toggle.setAttribute('aria-expanded', String(open));
        });
        dropdown.querySelectorAll('.nav-dropdown-menu a').forEach(a => {
            a.addEventListener('click', () => {
                dropdown.classList.remove('open');
                toggle.setAttribute('aria-expanded', 'false');
                a.blur();
            });
        });
        document.addEventListener('click', (e) => {
            if (!dropdown.contains(e.target)) dropdown.classList.remove('open');
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') dropdown.classList.remove('open');
        });
    }

    // 平滑滾動（僅處理頁內錨點）
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href.length < 2 || this.classList.contains('nav-dropdown-toggle')) return;
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // 滾動狀態與進度條
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    document.body.appendChild(progressBar);

    const onScroll = () => {
        if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 8);
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        progressBar.style.width = docHeight > 0 ? (window.scrollY / docHeight) * 100 + '%' : '0%';
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
}

// ---------- 表單 ----------
// 本站為 GitHub Pages 靜態網頁，不在線上收集表單資料；
// 聯絡方式改為 mailto 連結，並提供「複製 Email」按鈕。
function initForms() {
    const copyBtn = document.getElementById('copyEmailBtn');
    if (copyBtn) {
        copyBtn.addEventListener('click', function () {
            const email = this.dataset.email;
            const btn = this;
            const done = () => {
                showNotification(STRINGS.copied(email), 'success');
                btn.classList.add('copied');
                btn.innerHTML = '<i class="fas fa-check"></i>';
                setTimeout(() => { btn.classList.remove('copied'); btn.innerHTML = '<i class="far fa-copy"></i>'; }, 1600);
            };
            const fail = () => showNotification(STRINGS.copyFailed, 'error');
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(email).then(done).catch(fail);
            } else {
                const range = document.createRange();
                range.selectNodeContents(document.getElementById('contactEmailText'));
                const sel = window.getSelection();
                sel.removeAllRanges(); sel.addRange(range);
                try { document.execCommand('copy') ? done() : fail(); } catch (e) { fail(); }
                sel.removeAllRanges();
            }
        });
    }
}

// ---------- 進場動畫 ----------
function initReveal() {
    const targets = document.querySelectorAll('.product-card, .step, .example-card, .stat, .invoice-copy, .invoice-visual, .security-card, .security-process, .why-copy, .why-visual, .compare-col, .harness-panel, .case-card');
    if (!targets.length || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    targets.forEach((el, i) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = `opacity .5s ease ${(i % 4) * 60}ms, transform .5s ease ${(i % 4) * 60}ms`;
        observer.observe(el);
    });
}

// ---------- Hero 指令示範 ----------
function initHeroConsole() {
    const promptEl = document.getElementById('promptText');
    const logItems = document.querySelectorAll('#consoleLog li');
    if (!promptEl) return;

    const prompts = STRINGS.prompts;

    let index = 0;
    let timer = null;
    let cycleTimer = null;

    function typePrompt(text, done) {
        clearTimeout(timer);
        promptEl.textContent = '';
        logItems.forEach(li => li.classList.remove('show'));
        let i = 0;
        function step() {
            promptEl.textContent = text.slice(0, i++);
            if (i <= text.length) {
                timer = setTimeout(step, 45);
            } else {
                logItems.forEach((li, n) => {
                    setTimeout(() => li.classList.add('show'), 400 + n * 450);
                });
                if (done) done();
            }
        }
        step();
    }

    function cycle() {
        typePrompt(prompts[index], () => {
            clearTimeout(cycleTimer);
            cycleTimer = setTimeout(() => {
                index = (index + 1) % prompts.length;
                cycle();
            }, 5200);
        });
    }

    cycle();

    // 指令範例卡片：點擊後帶入示範
    document.querySelectorAll('.example-card[data-prompt]').forEach(card => {
        card.addEventListener('click', function () {
            clearTimeout(cycleTimer);
            typePrompt(this.dataset.prompt, () => {
                cycleTimer = setTimeout(() => {
                    index = (index + 1) % prompts.length;
                    cycle();
                }, 8000);
            });
            const hero = document.getElementById('home');
            if (hero) hero.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });
}

// ---------- 工具 ----------
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    document.body.appendChild(notification);

    requestAnimationFrame(() => notification.classList.add('show'));

    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}
