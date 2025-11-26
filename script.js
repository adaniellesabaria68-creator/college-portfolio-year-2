// Smooth scrolling for navigation links
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        target.scrollIntoView({ behavior: 'smooth' });
    });
});

// Function to scroll to a section (used in intro button)
function scrollToSection(sectionId) {
    const target = document.getElementById(sectionId);
    target.scrollIntoView({ behavior: 'smooth' });
}

// Scroll-triggered animations
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('.animate-on-scroll');
    const scrollTop = window.pageYOffset;

    sections.forEach(section => {
        const offset = section.offsetTop - window.innerHeight + 100;
        if (scrollTop > offset) {
            section.classList.add('animate-on-scroll');
        }
    });
});

// Enhanced typing animation for the name with cursor and wave effect
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        } else {
            // After typing, add wave animation to each letter
            element.classList.add('wave-animation');
            element.innerHTML = text.split('').map(letter => `<span>${letter}</span>`).join('');
        }
    }
    type();
}

// Initialize typing on page load
window.addEventListener('load', () => {
    const nameElement = document.getElementById('typed-name');
    const nameText = 'Adanielle,Sabaria'; // Replace with your actual name, e.g., 'John Doe'
    typeWriter(nameElement, nameText);
});

// Basic form submission handler
document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Thank you for your message! (Integrate with a backend service for real sending.)');
    this.reset();
});
