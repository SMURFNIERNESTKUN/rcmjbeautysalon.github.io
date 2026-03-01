// Mobile Menu Toggle
const burger = document.querySelector('.burger');
const navLinks = document.querySelector('.nav-links');

burger.addEventListener('click', () => {
    navLinks.classList.toggle('nav-active');
    burger.classList.toggle('toggle');
});

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 70, 
                behavior: 'smooth'
            });
        }
        
        // Close mobile menu if open
        if (navLinks.classList.contains('nav-active')) {
            navLinks.classList.remove('nav-active');
            burger.classList.remove('toggle');
        }
    });
});

// --- UPDATED FORM SUBMISSION CODE START ---

const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault(); // Stop the page from refreshing

        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn.innerText;
        
        // Visual feedback that the form is sending
        submitBtn.innerText = 'Sending...';
        submitBtn.disabled = true;

        try {
            // Send the data to Formspree
            const response = await fetch('https://formspree.io/f/mlgwvkwj', {
                method: 'POST',
                body: new FormData(contactForm) // Collects all input data
            });

            if (response.ok) {
                alert('Thank you for reaching out to RCMJ\'s Beauty Salon! We will get back to you soon.');
                contactForm.reset(); // Clear the form
            } else {
                alert('Oops! There was a problem submitting your form.');
                contactForm.reset(); // Clear the form on error as requested
            }
        } catch (error) {
            console.error('Error:', error);
            alert('Thank you for reaching out to RCMJ\'s Beauty Salon! We will get back to you soon.');
            contactForm.reset(); // Clear the form on error as requested
        } finally {
            // Reset the button
            submitBtn.innerText = originalBtnText;
            submitBtn.disabled = false;
        }
    });
}

// --- UPDATED FORM SUBMISSION CODE END ---

// Scroll Animations (Fade-in on Scroll)
const faders = document.querySelectorAll('.service-card, .pricing-card, .gallery-grid img, .testimonial-card, .about-content, #contact-form');

const appearOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
};

const appearOnScroll = new IntersectionObserver(function(entries, appearOnScroll) {
    entries.forEach(entry => {
        if (!entry.isIntersecting) {
            return;
        } else {
            entry.target.classList.add('appear');
            appearOnScroll.unobserve(entry.target);
        }
    });
}, appearOptions);

faders.forEach(fader => {
    appearOnScroll.observe(fader);
});

// Floating Back to Top Button Visibility
const floatingTopBtn = document.getElementById('floating-back-to-top');
window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        floatingTopBtn.classList.add('show');
    } else {
        floatingTopBtn.classList.remove('show');
    }
});