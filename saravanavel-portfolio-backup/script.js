const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
const backToTop = document.getElementById('backToTop');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

menuToggle?.addEventListener('click', () => {
	const open = nav.classList.toggle('open');
	menuToggle.setAttribute('aria-expanded', String(open));
});

function closeMenu() {
	nav?.classList.remove('open');
	menuToggle?.setAttribute('aria-expanded', 'false');
}

document.querySelectorAll('#nav a').forEach((link) => {
	link.addEventListener('click', closeMenu);
});

document.addEventListener('keydown', (event) => {
	if (event.key === 'Escape') closeMenu();
});

const roles = ['Java Developer', 'Full Stack Developer', 'Problem Solver'];
let roleIndex = 0;
let charIndex = 0;
let deleting = false;
const roleEl = document.getElementById('typedRole');

function typeRole() {
	if (!roleEl) return;
	const word = roles[roleIndex];
	roleEl.textContent = word.slice(0, charIndex);

	if (!deleting && charIndex < word.length) {
		charIndex += 1;
		window.setTimeout(typeRole, 95);
	} else if (deleting && charIndex > 0) {
		charIndex -= 1;
		window.setTimeout(typeRole, 45);
	} else {
		deleting = !deleting;
		if (!deleting) roleIndex = (roleIndex + 1) % roles.length;
		window.setTimeout(typeRole, deleting ? 1300 : 350);
	}
}

if (roleEl && !reducedMotion) typeRole();

const revealElements = document.querySelectorAll('.reveal');
if (reducedMotion || !('IntersectionObserver' in window)) {
	revealElements.forEach((element) => element.classList.add('visible'));
} else {
	const revealObserver = new IntersectionObserver((entries, observer) => {
		entries.forEach((entry) => {
			if (entry.isIntersecting) {
				entry.target.classList.add('visible');
				observer.unobserve(entry.target);
			}
		});
	}, { threshold: 0.12 });
	revealElements.forEach((element) => revealObserver.observe(element));
}

const sections = [...document.querySelectorAll('main section[id]')];
const links = [...document.querySelectorAll('.nav-link')];
if ('IntersectionObserver' in window) {
	const sectionObserver = new IntersectionObserver((entries) => {
		entries.forEach((entry) => {
			if (entry.isIntersecting) {
				links.forEach((link) => {
					link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
				});
			}
		});
	}, { rootMargin: '-35% 0px -55% 0px' });
	sections.forEach((section) => sectionObserver.observe(section));
}

function updateBackToTop() {
	backToTop?.classList.toggle('is-visible', window.scrollY > 520);
}

window.addEventListener('scroll', updateBackToTop, { passive: true });
updateBackToTop();
backToTop?.addEventListener('click', () => {
	window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
});

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();