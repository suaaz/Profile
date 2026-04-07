document.addEventListener('DOMContentLoaded', () => {
    
    // Set Current Year in Footer
    document.getElementById('current-year').textContent = new Date().getFullYear();

    // 1. Initialize Typed.js for Hero Section
    if (document.getElementById('typed')) {
        new Typed('#typed', {
            strings: [
                'IT Analyst^1000', 
                'Cybersecurity Specialist^1000', 
                'Network Infrastructure Architect^1000'
            ],
            typeSpeed: 50,
            backSpeed: 30,
            loop: true,
            cursorChar: '_',
            smartBackspace: true
        });
    }

    // 2. Initialize tsParticles for Interactive Background
    // Using a network node configuration to fit the cybersecurity theme
    tsParticles.load("tsparticles", {
        fpsLimit: 60,
        particles: {
            number: {
                value: 60,
                density: {
                    enable: true,
                    value_area: 800
                }
            },
            color: {
                value: ["#00f3ff", "#0af10a", "#ffffff"]
            },
            shape: {
                type: "circle"
            },
            opacity: {
                value: 0.5,
                random: true,
                anim: {
                    enable: true,
                    speed: 1,
                    opacity_min: 0.1,
                    sync: false
                }
            },
            size: {
                value: 3,
                random: true,
                anim: {
                    enable: true,
                    speed: 2,
                    size_min: 0.1,
                    sync: false
                }
            },
            links: {
                enable: true,
                distance: 150,
                color: "#00f3ff",
                opacity: 0.2,
                width: 1
            },
            move: {
                enable: true,
                speed: 1.5,
                direction: "none",
                random: false,
                straight: false,
                outModes: {
                    default: "bounce"
                },
                attract: {
                    enable: false,
                    rotateX: 600,
                    rotateY: 1200
                }
            }
        },
        interactivity: {
            detectsOn: "canvas",
            events: {
                onHover: {
                    enable: true,
                    mode: "grab"
                },
                onClick: {
                    enable: true,
                    mode: "push"
                },
                resize: true
            },
            modes: {
                grab: {
                    distance: 140,
                    links: {
                        opacity: 0.8,
                        color: "#0af10a"
                    }
                },
                push: {
                    particles_nb: 4
                }
            }
        },
        retina_detect: true
    });

    // 3. Scroll Reveal Animations utilizing Intersection Observer
    const revealElements = document.querySelectorAll('.reveal, .tech-card');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Reveal only once
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
        // Ensure tech-cards have the right base classes if we transition them manually
        if(element.classList.contains('tech-card') && !element.classList.contains('reveal')) {
            element.classList.add('reveal');
        }
    });

    // 4. Command Hub Navigation Active State Update
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.command-hub .nav-link');

    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                // Remove active from all
                navLinks.forEach(link => link.classList.remove('active'));
                // Add active to current
                const activeLink = document.querySelector(`.command-hub a[href="#${id}"]`);
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            }
        });
    }, {
        threshold: 0.5 // Trigger when section is 50% visible
    });

    sections.forEach(section => {
        navObserver.observe(section);
    });

    // 5. Contact Form Handling (Demonstration)
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Prevent actual submission since there's no backend

            const btn = contactForm.querySelector('button');
            const originalText = btn.innerHTML;
            
            // UI Feedback: Loading
            btn.innerHTML = 'Automated sequence initiated... <div class="loader" style="display:inline-block; border: 2px solid #f3f3f3; border-top: 2px solid var(--accent-blue); border-radius: 50%; width: 14px; height: 14px; animation: spin 1s linear infinite;"></div>';
            btn.disabled = true;

            // Simulate network request
            setTimeout(() => {
                formStatus.innerHTML = '<span class="neon-green">Transmission Successful. Node will respond shortly.</span>';
                contactForm.reset();
                btn.innerHTML = originalText;
                btn.disabled = false;
                
                // Clear message after 5 seconds
                setTimeout(() => {
                    formStatus.innerHTML = '';
                }, 5000);
            }, 2000);
        });
    }
});

// Polyfill/Setup for Custom spinning CSS in inline JS (used in the loader above)
const style = document.createElement('style');
style.innerHTML = `
@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
`;
document.head.appendChild(style);
