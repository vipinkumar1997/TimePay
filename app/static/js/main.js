function updateLiveClock() {
    const clock = document.querySelector('[data-live-clock]');
    if (!clock) {
        return;
    }

    const now = new Date();
    const second = now.getSeconds();
    const minute = now.getMinutes() + second / 60;
    const hour = (now.getHours() % 12) + minute / 60;
    const hands = {
        '[data-clock-second]': second * 6,
        '[data-clock-minute]': minute * 6,
        '[data-clock-hour]': hour * 30
    };

    Object.entries(hands).forEach(([selector, angle]) => {
        const hand = clock.querySelector(selector);
        if (hand) {
            hand.style.transform = `rotate(${angle}deg)`;
        }
    });

    clock.setAttribute('aria-label', `Current local time: ${now.toLocaleTimeString()}`);
    clock.title = `Local time: ${now.toLocaleString()}`;
}

function syncNavbarHeight() {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        document.documentElement.style.setProperty('--navbar-height', `${navbar.offsetHeight}px`);
    }
}

function setupSidebar() {
    const toggle = document.getElementById('sidebarToggle');
    const sidebar = document.getElementById('appSidebar');
    const closeToggle = document.getElementById('sidebarClose');
    const backdrop = document.getElementById('sidebarBackdrop');
    if (!toggle || !sidebar) {
        return;
    }

    const mobileQuery = window.matchMedia('(max-width: 991.98px)');
    const syncToggle = () => {
        const isExpanded = mobileQuery.matches
            ? document.body.classList.contains('sidebar-open')
            : !document.body.classList.contains('sidebar-collapsed');
        toggle.setAttribute('aria-expanded', String(isExpanded));
        toggle.setAttribute('aria-label', isExpanded ? 'Hide navigation' : 'Open navigation');
    };
    const closeSidebar = () => {
        document.body.classList.remove('sidebar-open');
        syncToggle();
    };

    toggle.addEventListener('click', () => {
        if (mobileQuery.matches) {
            document.body.classList.toggle('sidebar-open');
            syncToggle();
        } else {
            document.body.classList.toggle('sidebar-collapsed');
            syncToggle();
        }
    });

    if (closeToggle) {
        closeToggle.addEventListener('click', () => {
            if (mobileQuery.matches) {
                closeSidebar();
            } else {
                document.body.classList.add('sidebar-collapsed');
                syncToggle();
            }
            toggle.focus();
        });
    }

    if (backdrop) {
        backdrop.addEventListener('click', closeSidebar);
    }

    sidebar.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', closeSidebar);
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            closeSidebar();
        }
    });

    const handleViewportChange = () => {
        document.body.classList.remove('sidebar-open');
        document.body.classList.remove('sidebar-collapsed');
        syncToggle();
    };
    if (typeof mobileQuery.addEventListener === 'function') {
        mobileQuery.addEventListener('change', handleViewportChange);
    } else if (typeof mobileQuery.addListener === 'function') {
        mobileQuery.addListener(handleViewportChange);
    }
    syncToggle();
}

function setupPageTransitions() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
    }

    document.querySelectorAll('a[href]').forEach((link) => {
        const href = link.getAttribute('href');
        if (!href || href.startsWith('#') || link.target === '_blank' || link.hasAttribute('download')) {
            return;
        }

        const url = new URL(href, window.location.origin);
        if (url.origin !== window.location.origin) {
            return;
        }

        link.addEventListener('click', (event) => {
            if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || document.body.classList.contains('page-leaving')) {
                return;
            }
            event.preventDefault();
            document.body.classList.add('page-leaving');
            window.setTimeout(() => window.location.assign(link.href), 150);
        });
    });
}

document.addEventListener('DOMContentLoaded', () => {
    updateLiveClock();
    window.setInterval(updateLiveClock, 1000);
    syncNavbarHeight();
    window.addEventListener('resize', syncNavbarHeight);
    setupSidebar();
    document.querySelectorAll('.stat-card[role="button"]').forEach((card) => {
        card.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                card.click();
            }
        });
    });
    setupPageTransitions();
});



