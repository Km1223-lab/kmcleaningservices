document.addEventListener('DOMContentLoaded', () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger && navMenu) {
        // Use native button semantics while preserving the existing markup and styles.
        let menuButton = hamburger;
        if (hamburger.tagName !== 'BUTTON') {
            menuButton = document.createElement('button');
            menuButton.type = 'button';
            menuButton.className = hamburger.className;
            menuButton.innerHTML = hamburger.innerHTML;
            hamburger.replaceWith(menuButton);
        }

        navMenu.id = navMenu.id || 'primary-navigation';
        menuButton.setAttribute('aria-label', 'Toggle navigation menu');
        menuButton.setAttribute('aria-controls', navMenu.id);
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.style.appearance = 'none';
        menuButton.style.border = '0';
        menuButton.style.background = 'transparent';
        menuButton.style.padding = '0';

        const closeMenu = (returnFocus = false) => {
            navMenu.classList.remove('active');
            menuButton.classList.remove('active');
            menuButton.setAttribute('aria-expanded', 'false');
            if (returnFocus) menuButton.focus();
        };

        menuButton.addEventListener('click', () => {
            const isOpen = navMenu.classList.toggle('active');
            menuButton.classList.toggle('active', isOpen);
            menuButton.setAttribute('aria-expanded', String(isOpen));
        });

        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => closeMenu());
        });

        document.addEventListener('click', event => {
            if (!navMenu.contains(event.target) && !menuButton.contains(event.target)) {
                closeMenu();
            }
        });

        document.addEventListener('keydown', event => {
            if (event.key === 'Escape' && navMenu.classList.contains('active')) {
                closeMenu(true);
            }
        });
    }

    const form = document.getElementById('contactForm');
    if (form) {
        const nameField = form.querySelector('[name="name"]');
        const emailField = form.querySelector('[name="email"]');
        const phoneField = form.querySelector('[name="phone"]');
        const messageField = form.querySelector('[name="message"]');

        if (nameField) nameField.maxLength = 100;
        if (emailField) emailField.maxLength = 254;
        if (phoneField) phoneField.maxLength = 30;
        if (messageField) messageField.maxLength = 5000;

        // Web3Forms supports a botcheck honeypot. It must remain empty for legitimate users.
        if (!form.querySelector('[name="botcheck"]')) {
            const honeypot = document.createElement('input');
            honeypot.type = 'text';
            honeypot.name = 'botcheck';
            honeypot.tabIndex = -1;
            honeypot.autocomplete = 'off';
            honeypot.setAttribute('aria-hidden', 'true');
            honeypot.style.cssText = 'position:absolute;left:-10000px;width:1px;height:1px;';
            form.appendChild(honeypot);
        }

        form.addEventListener('submit', event => {
            const requiredFields = [nameField, emailField, form.querySelector('[name="service"]'), messageField];
            const missingRequiredField = requiredFields.some(field => field && !field.value.trim());
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (missingRequiredField || (emailField && !emailPattern.test(emailField.value.trim()))) {
                event.preventDefault();
                form.reportValidity();
                if (emailField && !emailPattern.test(emailField.value.trim())) {
                    emailField.setCustomValidity('Please enter a valid email address.');
                    emailField.reportValidity();
                    emailField.addEventListener('input', () => emailField.setCustomValidity(''), { once: true });
                }
            }
        });
    }

    const goToTopButton = document.createElement('button');
    goToTopButton.type = 'button';
    goToTopButton.id = 'goToTopBtn';
    goToTopButton.setAttribute('aria-label', 'Scroll to top');
    goToTopButton.title = 'Scroll to top';
    goToTopButton.innerHTML = '<i class="fas fa-arrow-up" aria-hidden="true"></i>';
    goToTopButton.style.cssText = [
        'position:fixed', 'bottom:30px', 'right:30px', 'background:#1e40af',
        'color:white', 'border:0', 'border-radius:50%', 'width:50px', 'height:50px',
        'font-size:18px', 'cursor:pointer', 'display:none', 'z-index:999',
        'box-shadow:0 4px 12px rgba(0,0,0,.15)'
    ].join(';');
    goToTopButton.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
    document.body.appendChild(goToTopButton);

    const navbar = document.querySelector('.navbar');
    let scrollScheduled = false;
    const updateOnScroll = () => {
        if (navbar) {
            navbar.style.boxShadow = window.scrollY > 50
                ? '0 4px 12px rgba(0, 0, 0, 0.15)'
                : '0 4px 6px rgba(0, 0, 0, 0.1)';
        }
        goToTopButton.style.display = window.scrollY > 300 ? 'block' : 'none';
        scrollScheduled = false;
    };
    window.addEventListener('scroll', () => {
        if (!scrollScheduled) {
            window.requestAnimationFrame(updateOnScroll);
            scrollScheduled = true;
        }
    }, { passive: true });
    updateOnScroll();
});

// Kept on window for the existing inline call-to-action handlers.
window.scrollToSection = function (sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        section.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
};
