document.addEventListener('DOMContentLoaded', function() {

    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('nav ul');
    
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('show');
            document.body.classList.toggle('no-scroll'); 
        });
    }
    

    const navLinks = document.querySelectorAll('nav ul li a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (navMenu.classList.contains('show')) {
                navMenu.classList.remove('show');
                document.body.classList.remove('no-scroll');
            }
        });
    });
    

    function showNotification(message, type = 'success') {

        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <p>${message}</p>
            <span class="close-notification">×</span>
        `;
        

        document.body.appendChild(notification);
        

        setTimeout(() => {
            notification.classList.add('show');
        }, 10);
        

        const closeBtn = notification.querySelector('.close-notification');
        closeBtn.addEventListener('click', () => {
            notification.classList.remove('show');
            setTimeout(() => {
                notification.remove();
            }, 300);
        });
        

        setTimeout(() => {
            if (document.body.contains(notification)) {
                notification.classList.remove('show');
                setTimeout(() => {
                    if (document.body.contains(notification)) {
                        notification.remove();
                    }
                }, 300);
            }
        }, 5000);
    }
    
 
    const cartIcon = document.querySelector('.fa-shopping-cart');
    let cartCount = 0;
    

    function initCart() {

        const cartCounter = document.createElement('span');
        cartCounter.className = 'cart-counter';
        cartCounter.textContent = '0';
        

        cartIcon.parentElement.style.position = 'relative';
        cartIcon.parentElement.appendChild(cartCounter);
        

        const savedCart = localStorage.getItem('vidaVerdeCart');
        if (savedCart) {
            const cart = JSON.parse(savedCart);
            updateCartCount(cart.length);
        }
    }
    

    function updateCartCount(count) {
        cartCount = count;
        const cartCounter = document.querySelector('.cart-counter');
        if (cartCounter) {
            cartCounter.textContent = cartCount;
            

            cartCounter.classList.add('pulse');
            setTimeout(() => {
                cartCounter.classList.remove('pulse');
            }, 300);
        }
    }
    

    if (cartIcon) {
        initCart();
        
 
        cartIcon.parentElement.addEventListener('click', function(e) {
            e.preventDefault();
            showNotification('Funcionalidad de carrito en desarrollo', 'info');

        });
    }
    

    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {

            const productCard = this.closest('.product-card');
            const productName = productCard.querySelector('.product-name').textContent;
            const productPrice = productCard.querySelector('.product-price').textContent;
            

            let cart = [];
            const savedCart = localStorage.getItem('vidaVerdeCart');
            
            if (savedCart) {
                cart = JSON.parse(savedCart);
            }
            

            cart.push({
                name: productName,
                price: productPrice,
                quantity: 1
            });
            

            localStorage.setItem('vidaVerdeCart', JSON.stringify(cart));
            

            updateCartCount(cart.length);
            

            showNotification(`¡${productName} añadido al carrito!`);
            

            this.classList.add('added');
            this.textContent = '¡Añadido!';
            
            setTimeout(() => {
                this.classList.remove('added');
                this.textContent = 'Añadir al carrito';
            }, 1500);
        });
    });
    

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return; 
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80, 
                    behavior: 'smooth'
                });
            }
        });
    });
    

    function isInViewport(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top <= (window.innerHeight || document.documentElement.clientHeight) * 0.85 &&
            rect.bottom >= 0
        );
    }
    

    const animElements = document.querySelectorAll('.category-card, .product-card, .testimonial-card, .about-img, .about-content');
    

    animElements.forEach(el => {
        el.classList.add('anim-hidden');
    });
    

    function animateOnScroll() {
        animElements.forEach(el => {
            if (isInViewport(el) && el.classList.contains('anim-hidden')) {
                el.classList.remove('anim-hidden');
                el.classList.add('anim-visible');
            }
        });
    }
    

    animateOnScroll();
    window.addEventListener('scroll', animateOnScroll);
    

    const newsletterForm = document.querySelector('.newsletter-form');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const emailInput = this.querySelector('input[type="email"]');
            const email = emailInput.value.trim();
            
            if (email) {

                showNotification(`¡Gracias por suscribirte! Te hemos enviado un correo a ${email}`, 'success');
                emailInput.value = '';
                

                localStorage.setItem('vidaVerdeSubscribed', 'true');
            }
        });
    }
});


const styleElement = document.createElement('style');
styleElement.textContent = `
    /* Estilos para el menú móvil */
    @media (max-width: 768px) {
        nav ul.show {
            display: flex;
            flex-direction: column;
            position: fixed;
            top: 70px;
            left: 0;
            right: 0;
            background-color: white;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
            padding: 20px;
            z-index: 100;
            animation: slideDown 0.3s ease-out;
        }
        
        @keyframes slideDown {
            from { opacity: 0; transform: translateY(-20px); }
            to { opacity: 1; transform: translateY(0); }
        }
        
        nav ul.show li {
            margin: 15px 0;
        }
        
        body.no-scroll {
            overflow: hidden;
        }
    }
    
    /* Notificaciones */
    .notification {
        position: fixed;
        bottom: -100px;
        left: 50%;
        transform: translateX(-50%);
        background-color: white;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        border-radius: 8px;
        padding: 15px 25px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        width: 90%;
        max-width: 400px;
        z-index: 1000;
        opacity: 0;
        transition: all 0.3s ease;
    }
    
    .notification.show {
        bottom: 20px;
        opacity: 1;
    }
    
    .notification p {
        margin: 0;
        padding-right: 10px;
    }
    
    .notification.success {
        border-left: 4px solid #4a7c59;
    }
    
    .notification.error {
        border-left: 4px solid #e74c3c;
    }
    
    .notification.info {
        border-left: 4px solid #3498db;
    }
    
    .close-notification {
        cursor: pointer;
        font-size: 20px;
        color: #777;
    }
    
    /* Contador de carrito */
    .cart-counter {
        position: absolute;
        top: -8px;
        right: -8px;
        background-color: #4a7c59;
        color: white;
        border-radius: 50%;
        width: 18px;
        height: 18px;
        font-size: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: transform 0.2s ease;
    }
    
    .cart-counter.pulse {
        transform: scale(1.3);
    }
    
    /* Botón añadir al carrito */
    .add-to-cart.added {
        background-color: #4a7c59;
        color: white;
    }
    
    /* Animaciones de scroll */
    .anim-hidden {
        opacity: 0;
        transform: translateY(30px);
        transition: opacity 0.6s ease, transform 0.8s ease;
    }
    
    .anim-visible {
        opacity: 1;
        transform: translateY(0);
    }
`;


document.head.appendChild(styleElement);