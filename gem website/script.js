document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Smooth Scrolling for Navigation Links
    const navLinks = document.querySelectorAll('.nav-links a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            // Only apply to internal links
            if (link.getAttribute('href').startsWith('#')) {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    window.scrollTo({
                        top: targetSection.offsetTop - 70, // Adjust for sticky nav height
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // 2. Scroll Reveal Animation
    const observerOptions = {
        threshold: 0.1
    };

    const revealOnScroll = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);

    // Apply reveal logic to service cards
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.classList.add('reveal'); // Initial hidden state
        revealOnScroll.observe(card);
    });

    // 3. Simple Contact Form Simulation
    const contactBtn = document.querySelector('.btn-primary');
    contactBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const email = prompt("Please enter your email to get in touch with Antiques Creative:");
        if (email) {
            alert(`Thank you! A representative from Antiques Creative Limited will contact you at ${email} shortly.`);
        }
    });
});