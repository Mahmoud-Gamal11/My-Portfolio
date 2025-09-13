// Hamburger menu toggle
        const hamburger = document.querySelector('.hamburger');
        const navUl = document.querySelector('nav ul');
        hamburger.addEventListener('click', () => {
            navUl.classList.toggle('active');
        });
        // Header scroll effect
        window.addEventListener('scroll', () => {
            const header = document.querySelector('header');
            header.classList.toggle('scrolled', window.scrollY > 50);
        });
        // GSAP animations
        gsap.registerPlugin(ScrollTrigger);
        gsap.utils.toArray('section').forEach(section => {
            gsap.from(section, {
                opacity: 0,
                y: 100,
                duration: 1,
                scrollTrigger: {
                    trigger: section,
                    start: 'top 80%',
                    toggleActions: 'play none none reverse'
                }
            });
        });
        // GSAP animation for USP cards
        gsap.utils.toArray('.usp-card').forEach((card, index) => {
            gsap.from(card, {
                opacity: 0,
                y: 50,
                duration: 0.8,
                delay: index * 0.2,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: '#usp',
                    start: 'top 80%',
                    toggleActions: 'play none none reverse'
                }
            });
        });
        // Typewriter effect for Welcome text
        function typeWriter(elementId, text, speed) {
            let i = 0;
            function type() {
                if (i < text.length) {
                    document.getElementById(elementId).innerHTML += text.charAt(i);
                    i++;
                    setTimeout(type, speed);
                }
            }
            type();
        }
        // Trigger typewriter effect for Welcome text when section is in view
        ScrollTrigger.create({
            trigger: '#home',
            start: 'top 80%',
            onEnter: () => {
                if (!document.getElementById('welcome-text').innerHTML) {
                    typeWriter('welcome-text', 'Welcome to Gemy Portfolio', 100);
                }
            }
        });
        // Typewriter effect for Frontend Developer text
        ScrollTrigger.create({
            trigger: '#about',
            start: 'top 80%',
            onEnter: () => {
                if (!document.getElementById('frontend-text').innerHTML) {
                    typeWriter('frontend-text', 'Frontend Developer', 100);
                }
            }
        });
        // Starfield animation with stars and meteors for each section
        function createStarfield(canvasId) {
            const canvas = document.getElementById(canvasId);
            const ctx = canvas.getContext('2d');
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;

            const stars = [];
            const starCount = window.innerWidth <= 768 ? 100 : 200; // Fewer stars on mobile for performance
            const meteors = [];
            const meteorFrequency = 0.02; // Chance of spawning a meteor per frame

            // Initialize stars
            for (let i = 0; i < starCount; i++) {
                stars.push({
                    x: Math.random() * canvas.width,
                    y: Math.random() * canvas.height,
                    radius: Math.random() * 1.5 + 0.5,
                    opacity: Math.random() * 0.5 + 0.3,
                    twinkleSpeed: Math.random() * 0.05 + 0.02
                });
            }

            // Meteor class for realistic streaks
            class Meteor {
                constructor() {
                    this.reset();
                }
                reset() {
                    const side = Math.random() < 0.5 ? 'left' : 'top';
                    if (side === 'left') {
                        this.x = 0;
                        this.y = Math.random() * canvas.height * 0.5;
                    } else {
                        this.x = Math.random() * canvas.width;
                        this.y = 0;
                    }
                    this.length = Math.random() * 50 + 20;
                    this.speed = Math.random() * 5 + 5;
                    this.angle = Math.PI / 4 + Math.random() * Math.PI / 6; // Diagonal trajectory
                    this.opacity = 1;
                    this.vx = Math.cos(this.angle) * this.speed;
                    this.vy = Math.sin(this.angle) * this.speed;
                }
                update() {
                    this.x += this.vx;
                    this.y += this.vy;
                    this.opacity -= 0.015; // Fade out
                    // Reset if out of bounds or faded
                    if (this.x > canvas.width || this.y > canvas.height || this.opacity <= 0) {
                        this.reset();
                    }
                }
                draw() {
                    ctx.beginPath();
                    ctx.moveTo(this.x, this.y);
                    ctx.lineTo(this.x - this.vx * this.length / this.speed, this.y - this.vy * this.length / this.speed);
                    ctx.strokeStyle = `rgba(100, 255, 218, ${this.opacity})`; // Match theme color #64ffda
                    ctx.lineWidth = 2;
                    ctx.stroke();
                }
            }

            // Initialize a few meteors
            for (let i = 0; i < 3; i++) {
                meteors.push(new Meteor());
            }

            function animate() {
                ctx.clearRect(0, 0, canvas.width, canvas.height);

                // Draw stars with twinkling effect
                stars.forEach(star => {
                    star.opacity += Math.sin(Date.now() * star.twinkleSpeed) * 0.1;
                    ctx.beginPath();
                    ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
                    ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`;
                    ctx.fill();
                });

                // Spawn new meteors randomly
                if (Math.random() < meteorFrequency) {
                    meteors.push(new Meteor());
                }

                // Update and draw meteors
                meteors.forEach((meteor, index) => {
                    meteor.update();
                    meteor.draw();
                    // Remove faded meteors
                    if (meteor.opacity <= 0) {
                        meteors.splice(index, 1);
                    }
                });

                requestAnimationFrame(animate);
            }
            animate();
        }

        // Initialize starfield for each canvas
        ['home-canvas', 'about-canvas', 'skills-canvas', 'usp-canvas', 'projects-canvas', 'contact-canvas'].forEach(createStarfield);

        // Resize canvas on window resize
        let resizeTimeout;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(() => {
                document.querySelectorAll('.canvas-container').forEach(canvas => {
                    canvas.width = window.innerWidth;
                    canvas.height = window.innerHeight;
                });
                // Reinitialize starfields on resize
                ['home-canvas', 'about-canvas', 'skills-canvas', 'usp-canvas', 'projects-canvas', 'contact-canvas'].forEach(createStarfield);
            }, 100);
        });