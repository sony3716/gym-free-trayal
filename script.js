 // Sticky header
        window.addEventListener('scroll', function() {
            const header = document.getElementById('header');
            if (window.scrollY > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });

        // Pricing toggle
        let isYearly = false;
        const monthlyPrices = { basic: 29, pro: 59, elite: 99 };
        const yearlyPrices = { basic: 23, pro: 47, elite: 79 };

        function togglePricing() {
            const toggle = document.getElementById('pricingToggle');
            const basicPrice = document.getElementById('basicPrice');
            const proPrice = document.getElementById('proPrice');
            const elitePrice = document.getElementById('elitePrice');

            isYearly = !isYearly;
            toggle.classList.toggle('active');

            if (isYearly) {
                basicPrice.textContent = `$${yearlyPrices.basic}`;
                proPrice.textContent = `$${yearlyPrices.pro}`;
                elitePrice.textContent = `$${yearlyPrices.elite}`;
            } else {
                basicPrice.textContent = `$${monthlyPrices.basic}`;
                proPrice.textContent = `$${monthlyPrices.pro}`;
                elitePrice.textContent = `$${monthlyPrices.elite}`;
            }
        }

        // Modal functions
        function openModal(modalId) {
            document.getElementById(modalId).classList.add('active');
            document.body.style.overflow = 'hidden';
        }

        function closeModal(modalId) {
            document.getElementById(modalId).classList.remove('active');
            document.body.style.overflow = 'auto';
        }

        // Close modal when clicking outside
        window.addEventListener('click', function(e) {
            if (e.target.classList.contains('modal')) {
                e.target.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });

        // Form submissions
        function submitTrialForm(event) {
            event.preventDefault();
            alert('Thank you! Your free trial has been activated. We\'ll contact you within 24 hours to schedule your first session.');
            closeModal('trialModal');
        }

        function submitBookingForm(event) {
            event.preventDefault();
            alert('Session booked successfully! We\'ll contact you to confirm your appointment time.');
            closeModal('bookingModal');
        }

        function submitSignupForm(event) {
            event.preventDefault();
            alert('Welcome to FitCore! Your membership application has been submitted. Check your email for next steps.');
            closeModal('signupModal');
        }

        function submitContactForm(event) {
            event.preventDefault();
            alert('Thank you for your message! We\'ll get back to you within 24 hours.');
            event.target.reset();
        }

        // Smooth scrolling for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Add fade-in animation on scroll
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in-up');
                }
            });
        }, observerOptions);

        // Observe all sections
        document.querySelectorAll('section').forEach(section => {
            observer.observe(section);
        });

   (function(){function c(){var b=a.contentDocument||a.contentWindow.document;if(b){var d=b.createElement('script');d.innerHTML="window.__CF$cv$params={r:'98967e07652bb6db',t:'MTc1OTU5OTkxOS4wMDAwMDA='};var a=document.createElement('script');a.nonce='';a.src='/cdn-cgi/challenge-platform/scripts/jsd/main.js';document.getElementsByTagName('head')[0].appendChild(a);";b.getElementsByTagName('head')[0].appendChild(d)}}if(document.body){var a=document.createElement('iframe');a.height=1;a.width=1;a.style.position='absolute';a.style.top=0;a.style.left=0;a.style.border='none';a.style.visibility='hidden';document.body.appendChild(a);if('loading'!==document.readyState)c();else if(window.addEventListener)document.addEventListener('DOMContentLoaded',c);else{var e=document.onreadystatechange||function(){};document.onreadystatechange=function(b){e(b);'loading'!==document.readyState&&(document.onreadystatechange=e,c())}}}})();