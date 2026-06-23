document.addEventListener('DOMContentLoaded', () => {
    // 1. Sticky Navbar & Active Link Highlight
    const navbar = document.getElementById('navbar');
    const sections = document.querySelectorAll('section, header');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        // Scrolled background trigger
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active link tracking
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120; // offset for sticky nav
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });

    // 2. Mobile Nav Toggle Menu
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');

    mobileToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        if (navMenu.classList.contains('active')) {
            mobileToggle.innerHTML = '&#10005;'; // Close symbol (X)
        } else {
            mobileToggle.innerHTML = '&#9776;'; // Hamburger symbol
        }
    });

    // Close menu when clicking nav links on mobile
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            mobileToggle.innerHTML = '&#9776;';
        });
    });

    // 3. Classes Tab Filtering
    const filterButtons = document.querySelectorAll('.class-tab-btn');
    const classCards = document.querySelectorAll('.class-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            classCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                card.style.opacity = '0';
                card.style.transform = 'scale(0.95)';
                
                setTimeout(() => {
                    if (filterValue === 'all' || category === filterValue) {
                        card.style.display = 'flex';
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'scale(1)';
                        }, 50);
                    } else {
                        card.style.display = 'none';
                    }
                }, 200);
            });
        });
    });

    // 4. Interactive BMI Calculator
    const btnMetric = document.getElementById('btn-metric');
    const btnImperial = document.getElementById('btn-imperial');
    const labelHeight = document.getElementById('label-height');
    const labelWeight = document.getElementById('label-weight');
    const unitHeight = document.getElementById('unit-height');
    const unitWeight = document.getElementById('unit-weight');
    const inputHeight = document.getElementById('calc-height');
    const inputWeight = document.getElementById('calc-weight');
    
    const bmiForm = document.getElementById('bmi-form');
    const bmiResultBox = document.getElementById('bmi-result');
    const bmiValText = document.getElementById('bmi-val');
    const bmiStatusText = document.getElementById('bmi-status');
    const bmiAdviceText = document.getElementById('bmi-advice');

    const rowUnder = document.getElementById('row-under');
    const rowNormal = document.getElementById('row-normal');
    const rowOver = document.getElementById('row-over');
    const rowObese = document.getElementById('row-obese');
    const bmiRows = [rowUnder, rowNormal, rowOver, rowObese];

    let currentUnitSystem = 'metric'; // metric | imperial

    // Toggle unit configurations
    btnMetric.addEventListener('click', (e) => {
        e.preventDefault();
        if (currentUnitSystem === 'metric') return;
        currentUnitSystem = 'metric';
        
        btnMetric.classList.add('active');
        btnImperial.classList.remove('active');
        
        labelHeight.textContent = 'Height (cm)';
        labelWeight.textContent = 'Weight (kg)';
        unitHeight.textContent = 'cm';
        unitWeight.textContent = 'kg';
        
        inputHeight.placeholder = 'e.g. 175';
        inputWeight.placeholder = 'e.g. 70';
        
        if (inputHeight.value) {
            inputHeight.value = Math.round(parseFloat(inputHeight.value) * 2.54);
        }
        if (inputWeight.value) {
            inputWeight.value = Math.round(parseFloat(inputWeight.value) * 0.453592);
        }
        clearResult();
    });

    btnImperial.addEventListener('click', (e) => {
        e.preventDefault();
        if (currentUnitSystem === 'imperial') return;
        currentUnitSystem = 'imperial';
        
        btnImperial.classList.add('active');
        btnMetric.classList.remove('active');
        
        labelHeight.textContent = 'Height (inches)';
        labelWeight.textContent = 'Weight (lbs)';
        unitHeight.textContent = 'in';
        unitWeight.textContent = 'lbs';
        
        inputHeight.placeholder = 'e.g. 69';
        inputWeight.placeholder = 'e.g. 154';
        
        if (inputHeight.value) {
            inputHeight.value = Math.round(parseFloat(inputHeight.value) / 2.54);
        }
        if (inputWeight.value) {
            inputWeight.value = Math.round(parseFloat(inputWeight.value) / 0.453592);
        }
        clearResult();
    });

    function clearResult() {
        bmiResultBox.style.display = 'none';
        bmiRows.forEach(row => row.classList.remove('active'));
    }

    bmiForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const height = parseFloat(inputHeight.value);
        const weight = parseFloat(inputWeight.value);

        if (isNaN(height) || isNaN(weight) || height <= 0 || weight <= 0) {
            alert('Please check your inputs and enter valid values.');
            return;
        }

        let bmi = 0;
        if (currentUnitSystem === 'metric') {
            const heightInMeters = height / 100;
            bmi = weight / (heightInMeters * heightInMeters);
        } else {
            bmi = (703 * weight) / (height * height);
        }

        bmi = Math.round(bmi * 10) / 10;

        bmiValText.textContent = bmi;
        bmiResultBox.style.display = 'flex';
        
        bmiRows.forEach(row => row.classList.remove('active'));

        let status = '';
        let advice = '';
        let targetRow = null;

        if (bmi < 18.5) {
            status = 'Underweight';
            advice = 'Your weight is below the standard range. We suggest a targeted high-calorie muscle-building plan!';
            targetRow = rowUnder;
        } else if (bmi >= 18.5 && bmi <= 24.9) {
            status = 'Normal Weight';
            advice = 'You are in a healthy, active range. Focus on progressive overload and aerobic endurance!';
            targetRow = rowNormal;
        } else if (bmi >= 25 && bmi <= 29.9) {
            status = 'Overweight';
            advice = 'You are slightly above standard limits. Consider mixing structured strength with fat-burning HIIT!';
            targetRow = rowOver;
        } else {
            status = 'Obese';
            advice = 'Your metric suggests a need for cardiovascular conditioning and a high-consistency nutrition program.';
            targetRow = rowObese;
        }

        bmiStatusText.textContent = status;
        bmiAdviceText.textContent = advice;
        if (targetRow) {
            targetRow.classList.add('active');
        }
    });

    // 5. Scroll Animations (Intersection Observer)
    const fadeElements = document.querySelectorAll('.fade-in');
    
    if ('IntersectionObserver' in window) {
        const observerOptions = {
            root: null,
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('appear');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        fadeElements.forEach(el => observer.observe(el));
    } else {
        fadeElements.forEach(el => el.classList.add('appear'));
    }
});