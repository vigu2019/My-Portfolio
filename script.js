const navSlide = () => {
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-links li');

    if (!burger) return;

    burger.addEventListener('click', () => {
        // Toggle Nav
        nav.classList.toggle('nav-active');

        // Animate Links
        navLinks.forEach((link, index) => {
            if (link.style.animation) {
                link.style.animation = '';
            } else {
                link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.3}s`;
            }
        });

        // Burger Animation
        burger.classList.toggle('toggle');
    });
}

const scrollAnim = () => {
    const sections = document.querySelectorAll('.section');
    const cards = document.querySelectorAll('.glass');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
            }
        });
    }, { threshold: 0.1 });

    sections.forEach(section => {
        section.classList.add('hidden');
        observer.observe(section);
    });

    cards.forEach(card => {
        card.classList.add('hidden');
        observer.observe(card);
    });
}

/* Mouse Parallax for Background */
document.addEventListener('mousemove', (e) => {
    const bg = document.querySelector('.bg-glow');
    if (bg) {
        const x = (window.innerWidth - e.pageX * 5) / 100;
        const y = (window.innerHeight - e.pageY * 5) / 100;
        bg.style.transform = `translateX(${x}px) translateY(${y}px)`;
    }
});

/* Initialize */
navSlide();
scrollAnim();
