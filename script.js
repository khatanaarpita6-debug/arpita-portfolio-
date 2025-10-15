document.addEventListener('DOMContentLoaded', function() {
    // 1. Footer में वर्तमान वर्ष (Current Year) को स्वचालित रूप से अपडेट करें
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // 2. Scroll to Top Button Functionality
    const scrollToTopBtn = document.getElementById("scrollToTopBtn");
    
    window.onscroll = function() {
        if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
            scrollToTopBtn.style.display = "block";
        } else {
            scrollToTopBtn.style.display = "none";
        }
        // Also check for scroll animations
        revealSectionsOnScroll();
    };
    
    scrollToTopBtn.addEventListener('click', function() {
        document.body.scrollTop = 0; 
        document.documentElement.scrollTop = 0; 
    });

    // 3. Typing Effect for Tagline
    const typingTextElement = document.getElementById('typing-text');
    const textsToType = [
        "I build seamless user experiences.",
        "Full Stack Web Development.",
        "Python & JavaScript Enthusiast.",
        "Let's create something amazing."
    ];
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
        const currentText = textsToType[textIndex];
        let display = currentText.substring(0, charIndex);
        typingTextElement.textContent = display;

        if (!isDeleting) {
            charIndex++;
            if (charIndex > currentText.length) {
                isDeleting = true;
                setTimeout(type, 1500); 
                return;
            }
        } else {
            charIndex--;
            if (charIndex < 0) {
                isDeleting = false;
                textIndex = (textIndex + 1) % textsToType.length; 
                setTimeout(type, 500); 
                return;
            }
        }

        const typingSpeed = isDeleting ? 50 : 100;
        setTimeout(type, typingSpeed);
    }

    type(); // Start the typing animation

    // 4. Modal (Login/Register Popup) Functionality
    const authModal = document.getElementById("authModal");
    const signInBtn = document.getElementById("signInBtn");
    const signUpBtn = document.getElementById("signUpBtn");
    const closeButton = document.querySelector(".close-button");
    const loginForm = document.getElementById("loginForm");
    const registerForm = document.getElementById("registerForm");
    const showSignUpLink = document.getElementById("showSignUp");
    const showSignInLink = document.getElementById("showSignIn");

    signInBtn.onclick = function() {
        authModal.style.display = "flex"; 
        loginForm.classList.add("active-form");
        registerForm.classList.remove("active-form");
    }

    signUpBtn.onclick = function() {
        authModal.style.display = "flex"; 
        registerForm.classList.add("active-form");
        loginForm.classList.remove("active-form");
    }

    closeButton.onclick = function() {
        authModal.style.display = "none";
    }

    window.onclick = function(event) {
        if (event.target == authModal) {
            authModal.style.display = "none";
        }
    }

    showSignUpLink.onclick = function(e) {
        e.preventDefault();
        loginForm.classList.remove("active-form");
        registerForm.classList.add("active-form");
    }

    showSignInLink.onclick = function(e) {
        e.preventDefault();
        registerForm.classList.remove("active-form");
        loginForm.classList.add("active-form");
    }

    // 5. Scroll Reveal Animation for Sections
    const animatedSections = document.querySelectorAll('.animated-section');

    const revealSectionsOnScroll = () => {
        animatedSections.forEach(section => {
            const sectionTop = section.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;

            if (sectionTop < windowHeight * 0.85) {
                section.classList.add('is-visible');

                const animatedBoxes = section.querySelectorAll('.animated-box');
                animatedBoxes.forEach((box, index) => {
                    box.style.transitionDelay = `${index * 0.15}s`;
                    box.style.opacity = '1';
                    box.style.transform = 'translateY(0)';
                });
            } else {
                // Optional: reset visibility if scrolled back up (can make animations re-trigger)
            }
        });
    };

    revealSectionsOnScroll();
});