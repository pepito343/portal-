// Script para el carrusel de fotos
document.addEventListener('DOMContentLoaded', function() {
    const slides = document.querySelectorAll('.carrusel-slide');
    const indicators = document.querySelectorAll('.carrusel-indicator');
    const prevBtn = document.querySelector('.carrusel-btn.prev');
    const nextBtn = document.querySelector('.carrusel-btn.next');
    
    let currentSlide = 0;
    let slideInterval;
    
    // Función para mostrar un slide específico
    function showSlide(index) {
        // Oculta todos los slides
        slides.forEach(slide => slide.classList.remove('active'));
        indicators.forEach(indicator => indicator.classList.remove('active'));
        
        // Asegura que el índice esté dentro del rango
        if (index >= slides.length) currentSlide = 0;
        else if (index < 0) currentSlide = slides.length - 1;
        else currentSlide = index;
        
        // Muestra el slide actual
        slides[currentSlide].classList.add('active');
        indicators[currentSlide].classList.add('active');
    }
    
    // Función para avanzar al siguiente slide
    function nextSlide() {
        showSlide(currentSlide + 1);
    }
    
    // Función para retroceder al slide anterior
    function prevSlide() {
        showSlide(currentSlide - 1);
    }
    
    // Función para iniciar el carrusel automático
    function startSlideShow() {
        slideInterval = setInterval(nextSlide, 4000); // Cambia cada 4 segundos
    }
    
    // Función para detener el carrusel automático
    function stopSlideShow() {
        clearInterval(slideInterval);
    }
    
    // Event listeners para los botones de control
    nextBtn.addEventListener('click', function() {
        stopSlideShow();
        nextSlide();
        startSlideShow();
    });
    
    prevBtn.addEventListener('click', function() {
        stopSlideShow();
        prevSlide();
        startSlideShow();
    });
    
    // Event listeners para los indicadores
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', function() {
            stopSlideShow();
            showSlide(index);
            startSlideShow();
        });
    });
    
    // Pausar el carrusel cuando el mouse está sobre él
    const carrusel = document.querySelector('.carrusel');
    carrusel.addEventListener('mouseenter', stopSlideShow);
    carrusel.addEventListener('mouseleave', startSlideShow);
    
    // Iniciar el carrusel automático
    startSlideShow();
    
    // Script para hacer la página más interactiva
    // Efecto de desplazamiento suave para los enlaces del menú
    const links = document.querySelectorAll('nav a');
    
    for (const link of links) {
        link.addEventListener('click', function(e) {
            // Solo prevenir el comportamiento predeterminado para enlaces internos
            if (this.getAttribute('href').startsWith('#')) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    }
    
    // Efecto de aparición para las secciones al hacer scroll
    const observerOptions = {
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.style.opacity = 0;
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.15s, transform 0.15s';
        observer.observe(section);
    });
    
    // Mensaje de bienvenida
    setTimeout(function() {
        alert('¡Bienvenido al portal del Instituto Católico Karol Wojtyla!');
    }, 1000);
});