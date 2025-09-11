document.getElementById("year").textContent = new Date().getFullYear();
// This script dynamically updates the year in the footer


// Example: Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('nav ul');       
menuToggle.addEventListener('click', () => {
    nav.classList.toggle('active');
});
// Load saved theme on page load
if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark-mode');
    document.getElementById('theme-toggle').textContent = 'Switch to Light Mode';
}
// Save theme on toggle
document.getElementById('theme-toggle').addEventListener('click', function() {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    this.textContent = isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode';
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

// Add more interactive features as needed
document.addEventListener('DOMContentLoaded', function() {
    // Example: Highlight active section in navbar on scroll
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('nav ul li a');
});

// Example: Form validation can be added here
document.getElementById('contact-form').addEventListener('submit', function(event) {
    event.preventDefault();
    // Add validation logic here
    alert('Form submitted successfully!');
});
// Example: Animations on scroll can be added here
document.querySelectorAll('.animate-on-scroll').forEach(element => {
    element.classList.add('animated');
});
// Example: Using a library like AOS (Animate On Scroll)
AOS.init();
// Or if using another library
//  

AnimationOnScroll.init();


// Example: Fetching and displaying projects from an API can be added here
fetch('https://api.example.com/projects')
    .then(response => response.json())
    .then(data => {
        const projectsContainer = document.getElementById('projects-container');
        data.forEach(project => {
            const projectElement = document.createElement('div');
            projectElement.classList.add('project');
            projectElement.innerHTML = `
                <h3>${project.name}</h3>
                <p>${project.description}</p>
                <a href="${project.link}" target="_blank">View Project</a>
            `;
            projectsContainer.appendChild(projectElement);
        });
    })
    .catch(error => console.error('Error fetching projects:', error));
// Example: Modal pop-ups for project details can be added here
popupButtons.forEach(button => {
    button.addEventListener('click', function() {
        const projectId = this.getAttribute('data-project-id');
        openModal(projectId);
    });
});
// Example: Contact form submission handling can be added here
const contactForm = document.getElementById('contact-form');
contactForm.addEventListener('submit', function(event) {
    event.preventDefault();
    // Handle form submission logic here
    alert('Thank you for reaching out! I will get back to you soon.');
});
// Example: Image carousel for project screenshots can be added here
const carousel = document.querySelector('.carousel');
let currentIndex = 0;
const images = carousel.querySelectorAll('img');
function showImage(index) {
    images.forEach((img, i) => {
        img.style.display = i === index ? 'block' : 'none';
    });
}
document.getElementById('next').addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % images.length;
    showImage(currentIndex);
});
document.getElementById('prev').addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    showImage(currentIndex);
});
// Example: Back to top button functionality can be added here
const backToTopButton = document.getElementById('back-to-top');
window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        backToTopButton.style.display = 'block';
    } else {
        backToTopButton.style.display = 'none';
    }
});
backToTopButton.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});
// Example: Responsive navigation menu toggle can be added here
const menuToggleButton = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('nav ul');
menuToggleButton.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});
// Example: Dark mode toggle functionality can be added here
const themeToggleButton = document.getElementById('theme-toggle');
themeToggleButton.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const isDarkMode = document.body.classList.contains('dark-mode');
    themeToggleButton.textContent = isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode';
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
});
// Load saved theme on page load
if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark-mode');
    themeToggleButton.textContent = 'Switch to Light Mode';
}
// Example: Typing effect for the tagline can be added here
const tagline = document.querySelector('.tagline');
const taglineText = tagline.textContent;
tagline.textContent = '';
let charIndex = 0;
function typeEffect() {
    if (charIndex < taglineText.length) {
        tagline.textContent += taglineText.charAt(charIndex);
        charIndex++;
        setTimeout(typeEffect, 100);
    }
}
typeEffect();
// Example: Highlight active section in navbar on scroll can be added here
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('nav ul li a');
window.addEventListener('scroll', () => {
    let currentSection = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;   
        if (pageYOffset >= sectionTop - 60) {
            currentSection = section.getAttribute('id');
        }
    });
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
});

