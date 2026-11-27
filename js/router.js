const PAGES_FOLDER = 'pages/';  
const PAGES_EXT    = '.html';    
const CONTENT_ID   = 'app-content';
const DEFAULT_PAGE = 'home';

const burgerBtn = document.getElementById('burger-btn');
const mobileMenu = document.getElementById('mobile-menu');

function loadPage(pageName) {
    const url = PAGES_FOLDER + pageName + PAGES_EXT; 
    
    const content = document.getElementById(CONTENT_ID);
    content.innerHTML = '<div style="text-align:center;color:#64748B;padding:50px 0;">Загрузка...</div>';

    fetch(url)
        .then(response => {
            if (!response.ok) throw new Error('Страница не найдена: ' + url);
            return response.text();
        })
        .then(html => {
            content.innerHTML = html;
            window.scrollTo({ top: 0, behavior: 'smooth' });
            history.replaceState({ page: pageName }, '', '#' + pageName);
        })
        .catch(err => {
            console.error(err);
            content.innerHTML = '<div style="text-align:center;color:#b91c1c;padding:50px 0;">Ошибка загрузки страницы</div>';
        });
}

function handleLinkClick(e) {
    e.preventDefault();
    const link = e.currentTarget;
    let pageName = link.getAttribute('data-link');

    if (!pageName) {
        const href = link.getAttribute('href') || '';
        if (href && href !== '#') {
            pageName = href.split('/').pop().replace(/\.html?$/i, '');
        }
    }

    if (!pageName) return;

    loadPage(pageName);

    if (mobileMenu && mobileMenu.classList.contains('active')) {
        mobileMenu.classList.remove('active');
        if (burgerBtn) burgerBtn.classList.remove('active');
    }
}

document.querySelectorAll('.mobile_menu_link, .header_link, .header_logo, .footer_link').forEach(link => {
    link.addEventListener('click', handleLinkClick);
});

const startPage = location.hash.replace('#', '') || DEFAULT_PAGE;
loadPage(startPage);

if (burgerBtn && mobileMenu) {
    burgerBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        burgerBtn.classList.toggle('active');
        mobileMenu.classList.toggle('active');
    });

    document.addEventListener('click', (e) => {
        if (!mobileMenu.contains(e.target) && !burgerBtn.contains(e.target)) {
            burgerBtn.classList.remove('active');
            mobileMenu.classList.remove('active');
        }
    });
}