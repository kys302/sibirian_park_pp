document.addEventListener('DOMContentLoaded', function() {
    initPreloader();
    initMobileMenu();
    initScrollAnimations();
    initHeaderScroll();
    initFormValidation();
    initModal();
    initCatalogFilters();
});

function initPreloader() {
    const preloader = document.getElementById('preloader');
    if (preloader) {
        window.addEventListener('load', function() {
            setTimeout(() => {
                preloader.classList.add('hidden');
            }, 500);
        });
    }
}

function initMobileMenu() {
    const mobileToggle = document.getElementById('mobileToggle');
    const nav = document.getElementById('nav');
    
    if (mobileToggle && nav) {
        mobileToggle.addEventListener('click', function() {
            nav.classList.toggle('active');
            const spans = mobileToggle.querySelectorAll('span');
            spans.forEach(span => span.classList.toggle('active'));
        });
        
        const navLinks = nav.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                nav.classList.remove('active');
            });
        });
    }
}

function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    const animatedElements = document.querySelectorAll('.service-card, .product-card, .review-card, .contact-item');
    animatedElements.forEach(el => observer.observe(el));
}

function initHeaderScroll() {
    const header = document.getElementById('header');
    if (header) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }
}

function initFormValidation() {
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(form);
            const data = Object.fromEntries(formData);
            
            let isValid = true;
            const requiredFields = form.querySelectorAll('[required]');
            
            requiredFields.forEach(field => {
                if (!field.value.trim()) {
                    isValid = false;
                    field.style.borderColor = '#e74c3c';
                } else {
                    field.style.borderColor = '#e0e0e0';
                }
            });
            
            if (isValid) {
                alert('Спасибо! Ваше сообщение отправлено. Мы свяжемся с вами в ближайшее время.');
                form.reset();
            } else {
                alert('Пожалуйста, заполните все обязательные поля.');
            }
        });
    });
}

function initModal() {
    const modal = document.getElementById('contactModal');
    if (!modal) return;
    
    const closeBtn = modal.querySelector('.close');
    
    // Ищем ВСЕ кнопки "Подробнее" в карточках товаров
    const detailButtons = document.querySelectorAll('.product-card .btn');
    
    detailButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            modal.style.display = 'flex';
        });
    });
    
    if (closeBtn) {
        closeBtn.addEventListener('click', function() {
            modal.style.display = 'none';
        });
    }
    
    window.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
}

function initCatalogFilters() {
    const categoryFilter = document.getElementById('category');
    const priceFilter = document.getElementById('price');
    const applyBtn = document.querySelector('.btn[onclick*="applyFilters"]');
    const resetBtn = document.querySelector('.btn[onclick*="resetFilters"]');
    
    if (!applyBtn) return;
    
    applyBtn.addEventListener('click', applyFilters);
    if (resetBtn) {
        resetBtn.addEventListener('click', resetFilters);
    }
}

function applyFilters() {
    const category = document.getElementById('category')?.value || '';
    const price = document.getElementById('price')?.value || '';
    const products = document.querySelectorAll('.product-card');
    
    products.forEach(product => {
        const productCategory = product.dataset.category;
        const productPrice = parseInt(product.dataset.price);
        
        let show = true;
        
        if (category && productCategory !== category) show = false;
        
        if (price) {
            if (price === '0-500' && productPrice > 500) show = false;
            if (price === '500-1000' && (productPrice <= 500 || productPrice > 1000)) show = false;
            if (price === '1000+' && productPrice <= 1000) show = false;
        }
        
        product.style.display = show ? 'block' : 'none';
    });
}

function resetFilters() {
    const categoryFilter = document.getElementById('category');
    const priceFilter = document.getElementById('price');
    
    if (categoryFilter) categoryFilter.value = '';
    if (priceFilter) priceFilter.value = '';
    
    const products = document.querySelectorAll('.product-card');
    products.forEach(product => product.style.display = 'block');
}