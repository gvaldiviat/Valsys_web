/* ==========================================================================
    Valsys Interactive Script - Navigation, Calculator & Form Validation
    Author: Gonzalo E. Valdivia Torres | Consultoría TI
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================================================
    // 1. Mobile Menu Navigation Toggle
    // ==========================================================================
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = mobileToggle.querySelector('i');
            if (icon) {
                if (navMenu.classList.contains('active')) {
                    icon.classList.remove('fa-bars');
                    icon.classList.add('fa-xmark');
                } else {
                    icon.classList.remove('fa-xmark');
                    icon.classList.add('fa-bars');
                }
            }
        });
    }

    // Close menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu) {
                navMenu.classList.remove('active');
            }
            const icon = mobileToggle ? mobileToggle.querySelector('i') : null;
            if (icon) {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        });
    });


    // ==========================================================================
    // 2. Sticky Header and Active Links on Scroll
    // ==========================================================================
    const header = document.getElementById('nav-header');
    const sections = document.querySelectorAll('section');

    const handleScroll = () => {
        if (!header) return;

        // Sticky header class
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Active link tracking
        let currentSectionId = '';
        const scrollPosition = window.scrollY + 120; // Offset for header height

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;

            if (scrollPosition >= sectionTop && scrollPosition < (sectionTop + sectionHeight)) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial run on load


    // ==========================================================================
    // 3. Interactive ERP Inefficiency & ROI Calculator
    // ==========================================================================
    const sliderColaboradores = document.getElementById('input-colaboradores');
    const sliderHoras = document.getElementById('input-horas');
    const sliderCosto = document.getElementById('input-costo');

    const bubbleColaboradores = document.getElementById('val-colaboradores');
    const bubbleHoras = document.getElementById('val-horas');
    const bubbleCosto = document.getElementById('val-costo');

    const outHorasMes = document.getElementById('result-horas-mes');
    const outCostoMes = document.getElementById('result-costo-mes');
    const outAhorroAnual = document.getElementById('result-ahorro-anual');

    // Utility for currency formatting (CLP style)
    const formatCLP = (amount) => {
        return new Intl.NumberFormat('es-CL', {
            style: 'currency',
            currency: 'CLP',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(amount);
    };

    const calculateROI = () => {
        if (!sliderColaboradores || !sliderHoras || !sliderCosto) return;

        const colaboradores = parseInt(sliderColaboradores.value, 10);
        const horas = parseFloat(sliderHoras.value);
        const costo = parseInt(sliderCosto.value, 10);

        // Update UI value labels (bubble indicators)
        if (bubbleColaboradores) {
            bubbleColaboradores.textContent = `${colaboradores} ${colaboradores === 1 ? 'persona' : 'personas'}`;
        }
        if (bubbleHoras) {
            bubbleHoras.textContent = `${horas} ${horas === 1 ? 'hr' : 'hrs'}`;
        }
        if (bubbleCosto) {
            bubbleCosto.textContent = `${formatCLP(costo)} / hr`;
        }

        // Calculations
        // Assuming 20 working business days per month
        const diasHabilesMes = 20; 
        const horasPerdidasMes = colaboradores * horas * diasHabilesMes;
        const costoDesperdiciadoMes = horasPerdidasMes * costo;
        
        // Automation efficiency rate = 85% saved
        const factorAutomatizacion = 0.85; 
        const mesesEnAnio = 12;
        const ahorroAnualProyectado = costoDesperdiciadoMes * mesesEnAnio * factorAutomatizacion;

        // Display results with animation transitions
        if (outHorasMes) {
            outHorasMes.textContent = `${horasPerdidasMes.toLocaleString('es-CL')} hrs`;
        }
        if (outCostoMes) {
            outCostoMes.textContent = formatCLP(costoDesperdiciadoMes);
        }
        if (outAhorroAnual) {
            outAhorroAnual.textContent = formatCLP(ahorroAnualProyectado);
        }
    };

    // Attach listeners for range sliders (input event updates live while dragging)
    [sliderColaboradores, sliderHoras, sliderCosto].forEach(slider => {
        if (slider) {
            slider.addEventListener('input', calculateROI);
        }
    });

    calculateROI(); // Initial calculation on page load


    // ==========================================================================
    // 4. Contact Form Validation and Success Interaction
    // ==========================================================================
    const form = document.getElementById('contact-form');
    const inputNombre = document.getElementById('form-nombre');
    const inputCorreo = document.getElementById('form-correo');
    const selectServicio = document.getElementById('form-servicio');
    const textareaMensaje = document.getElementById('form-mensaje');
    const successBox = document.getElementById('form-success-box');
    const submitBtn = document.getElementById('form-btn-submit');

    const showError = (inputElement, errorElementId) => {
        const parent = inputElement.closest('.form-group');
        if (parent) {
            parent.classList.add('error');
        }
    };

    const clearError = (inputElement) => {
        const parent = inputElement.closest('.form-group');
        if (parent) {
            parent.classList.remove('error');
        }
    };

    const validateEmail = (email) => {
        // Broad email pattern matching corporate standard
        const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        return regex.test(email);
    };

    if (form) {
        // Clear errors as soon as user types or edits fields
        const interactiveInputs = [inputNombre, inputCorreo, selectServicio, textareaMensaje];
        interactiveInputs.forEach(input => {
            if (input) {
                input.addEventListener('input', () => clearError(input));
                if (input.tagName === 'SELECT') {
                    input.addEventListener('change', () => clearError(input));
                }
            }
        });

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            let hasErrors = false;

            // 1. Name validation
            if (inputNombre && inputNombre.value.trim() === '') {
                showError(inputNombre);
                hasErrors = true;
            } else if (inputNombre) {
                clearError(inputNombre);
            }

            // 2. Email validation
            if (inputCorreo) {
                const correoVal = inputCorreo.value.trim();
                if (correoVal === '') {
                    showError(inputCorreo);
                    hasErrors = true;
                } else if (!validateEmail(correoVal)) {
                    showError(inputCorreo);
                    hasErrors = true;
                } else {
                    clearError(inputCorreo);
                }
            }

            // 3. Service dropdown validation
            if (selectServicio && selectServicio.value === '') {
                showError(selectServicio);
                hasErrors = true;
            } else if (selectServicio) {
                clearError(selectServicio);
            }

            // 4. Message validation
            if (textareaMensaje && textareaMensaje.value.trim() === '') {
                showError(textareaMensaje);
                hasErrors = true;
            } else if (textareaMensaje) {
                clearError(textareaMensaje);
            }

            // Submitting actions
            if (!hasErrors) {
                // Disable submit button during "sending" transition
                if (submitBtn) {
                    submitBtn.disabled = true;
                    submitBtn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Enviando...';
                }

                // Simulate brief API call latency before confirming success
                setTimeout(() => {
                    if (form && successBox) {
                        // Reset forms
                        form.reset();
                        
                        // Hide submit button, show animated success card
                        if (submitBtn) {
                            submitBtn.style.display = 'none';
                        }
                        
                        // Reveal success feedback
                        successBox.style.display = 'flex';
                        successBox.classList.add('animate-success');
                        
                        // Re-calculate sliders (reset visually)
                        calculateROI();
                    }
                }, 1200);
            }
        });
    }

});
