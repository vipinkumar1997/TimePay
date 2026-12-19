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

function setupSidebar() {
    const toggle = document.getElementById('sidebarToggle');
    const sidebar = document.getElementById('appSidebar');
    const backdrop = document.getElementById('sidebarBackdrop');
    if (!toggle || !sidebar) {
        return;
    }

    const closeSidebar = () => {
        document.body.classList.remove('sidebar-open');
        toggle.setAttribute('aria-expanded', 'false');
    };

    toggle.addEventListener('click', () => {
        const isOpen = document.body.classList.toggle('sidebar-open');
        toggle.setAttribute('aria-expanded', String(isOpen));
    });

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
}

document.addEventListener('DOMContentLoaded', () => {
    updateLiveClock();
    window.setInterval(updateLiveClock, 1000);
    setupSidebar();
});
