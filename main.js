/* VARIABLES Y TEMA PREMIUM */
:root {
    --primary: #121212;
    --accent: #c69214;
    --accent-hover: #a6790d;
    --bg-body: #ffffff;
    --bg-light: #f7f6f4;
    --card-bg: #ffffff;
    --text-main: #1d1d1f;
    --text-muted: #6e6e73;
    --border-color: #e5e5e7;
    --font-heading: 'Syne', sans-serif;
    --font-sans: 'Plus Jakarta Sans', sans-serif;
    --transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
    --shadow-sm: 0 4px 12px rgba(0,0,0,0.05);
    --shadow-lg: 0 20px 40px rgba(0,0,0,0.12);
}

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

html {
    scroll-behavior: smooth;
}

body {
    font-family: var(--font-sans);
    color: var(--text-main);
    background-color: var(--bg-body);
    line-height: 1.6;
    overflow-x: hidden;
}

.container {
    width: 90%;
    max-width: 1280px;
    margin: 0 auto;
}

.section {
    padding: 100px 0;
}

.bg-light { background-color: var(--bg-light); }
.text-center { text-align: center; }

/* BARRA DE ANUNCIOS */
.top-bar {
    background: var(--primary);
    color: #fff;
    font-size: 0.8rem;
    padding: 8px 0;
    text-align: center;
    letter-spacing: 0.5px;
}
.top-bar span { color: var(--accent); font-weight: 700; }

/* HEADER Y NAVEGACIÓN */
#header {
    position: sticky;
    top: 0;
    background: rgba(255, 255, 255, 0.9);
    backdrop-filter: blur(12px);
    z-index: 900;
    border-bottom: 1px solid var(--border-color);
    transition: var(--transition);
}

.header-content {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 80px;
}

.logo {
    font-family: var(--font-heading);
    font-size: 1.6rem;
    font-weight: 800;
    color: var(--primary);
    text-decoration: none;
    letter-spacing: -0.5px;
}
.logo span { color: var(--accent); }

#nav-menu ul {
    display: flex;
    list-style: none;
    gap: 32px;
}

#nav-menu a {
    text-decoration: none;
    color: var(--text-main);
    font-weight: 600;
    font-size: 0.95rem;
    transition: var(--transition);
    position: relative;
}

#nav-menu a:hover, #nav-menu a.active {
    color: var(--accent);
}

.header-actions {
    display: flex;
    align-items: center;
    gap: 16px;
}

.action-btn {
    background: none;
    border: none;
    font-size: 1.2rem;
    color: var(--text-main);
    cursor: pointer;
    position: relative;
    padding: 8px;
    transition: var(--transition);
}

.action-btn:hover { color: var(--accent); }

.cart-badge {
    position: absolute;
    top: 2px;
    right: 0;
    background: var(--accent);
    color: #fff;
    font-size: 0.7rem;
    font-weight: 700;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
}

.menu-toggle { display: none; }

/* HERO */
.hero {
    position: relative;
    height: 85vh;
    display: flex;
    align-items: center;
    overflow: hidden;
}

.hero-bg {
    position: absolute;
    top: 0; left: 0; width: 100%; height: 100%;
    background-size: cover;
    background-position: center;
    transform: scale(1.05);
    transition: transform 10s ease;
}

.hero:hover .hero-bg { transform: scale(1); }

.hero-overlay {
    position: absolute;
    top: 0; left: 0; width: 100%; height: 100%;
    background: linear-gradient(90deg, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.2) 100%);
}

.hero-container {
    position: relative;
    z-index: 2;
}

.hero-text {
    max-width: 600px;
    color: #fff;
}

.badge {
    background: var(--accent);
    color: #fff;
    padding: 6px 14px;
    font-size: 0.75rem;
    font-weight: 700;
    border-radius: 20px;
    letter-spacing: 1px;
}

.hero-text h1 {
    font-family: var(--font-heading);
    font-size: 3.8rem;
    line-height: 1.1;
    margin: 20px 0;
}

.hero-text p {
    font-size: 1.1rem;
    opacity: 0.9;
    margin-bottom: 30px;
}

.hero-buttons {
    display: flex;
    gap: 16px;
}

/* BOTONES */
.btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 14px 28px;
    border-radius: 50px;
    font-weight: 600;
    text-decoration: none;
    cursor: pointer;
    border: none;
    transition: var(--transition);
}

.btn-primary { background: var(--accent); color: #fff; }
.btn-primary:hover { background: var(--accent-hover); transform: translateY(-2px); }

.btn-glass { background: rgba(255,255,255,0.15); color: #fff; backdrop-filter: blur(8px); }
.btn-glass:hover { background: rgba(255,255,255,0.3); }

.btn-accent { background: var(--primary); color: #fff; }
.btn-accent:hover { background: #2a2a2a; }

.btn-block { width: 100%; justify-content: center; }

/* TRUST BAR */
.trust-bar {
    background: #fff;
    border-bottom: 1px solid var(--border-color);
    padding: 30px 0;
}

.trust-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 20px;
}

.trust-item {
    display: flex;
    align-items: center;
    gap: 16px;
}

.trust-item i {
    font-size: 1.8rem;
    color: var(--accent);
}

.trust-item h4 { font-size: 0.95rem; font-weight: 700; }
.trust-item p { font-size: 0.8rem; color: var(--text-muted); }

/* CATEGORÍAS GRID */
.section-header { margin-bottom: 50px; }
.sub-title { color: var(--accent); font-weight: 800; font-size: 0.8rem; letter-spacing: 2px; display: block; }
.sub-title.light { color: var(--accent); }
.section-header h2 { font-family: var(--font-heading); font-size: 2.5rem; margin-top: 5px; }

.categories-grid {
    display: grid;
    grid-template-columns: 2fr 1fr;
    grid-template-rows: repeat(2, 260px);
    gap: 20px;
}

.cat-card {
    position: relative;
    border-radius: 16px;
    overflow: hidden;
}

.cat-big { grid-row: span 2; }

.cat-card img {
    width: 100%; height: 100%;
    object-fit: cover;
    transition: transform 0.6s ease;
}

.cat-card:hover img { transform: scale(1.08); }

.cat-content {
    position: absolute;
    bottom: 0; left: 0; width: 100%;
    padding: 30px;
    background: linear-gradient(0deg, rgba(0,0,0,0.8) 0%, transparent 100%);
    color: #fff;
}

.cat-content h3 { font-family: var(--font-heading); font-size: 1.6rem; }
.cat-content p { font-size: 0.85rem; opacity: 0.8; margin-bottom: 12px; }
.cat-link { color: var(--accent); text-decoration: none; font-weight: 700; font-size: 0.9rem; }

/* FILTROS Y PRODUCTOS */
.filter-wrapper {
    display: flex;
    justify-content: center;
    gap: 12px;
    margin-bottom: 40px;
}

.filter-btn {
    background: #fff;
    border: 1px solid var(--border-color);
    padding: 10px 24px;
    border-radius: 30px;
    font-weight: 600;
    cursor: pointer;
    transition: var(--transition);
}

.filter-btn.active, .filter-btn:hover {
    background: var(--primary);
    color: #fff;
    border-color: var(--primary);
}

.products-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 30px;
}

.product-card {
    background: var(--card-bg);
    border-radius: 16px;
    overflow: hidden;
    border: 1px solid var(--border-color);
    transition: var(--transition);
    position: relative;
}

.product-card:hover {
    transform: translateY(-8px);
    box-shadow: var(--shadow-lg);
}

.p-img-box {
    position: relative;
    height: 280px;
    overflow: hidden;
}

.p-img-box img {
    width: 100%; height: 100%;
    object-fit: cover;
    transition: var(--transition);
}

.p-overlay {
    position: absolute;
    top: 0; left: 0; width: 100%; height: 100%;
    background: rgba(0,0,0,0.2);
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    opacity: 0;
    transition: var(--transition);
}

.product-card:hover .p-overlay { opacity: 1; }

.icon-btn {
    width: 44px; height: 44px;
    border-radius: 50%;
    background: #fff;
    border: none;
    color: var(--primary);
    font-size: 1.1rem;
    cursor: pointer;
    transition: var(--transition);
}

.icon-btn:hover { background: var(--accent); color: #fff; }

.p-details { padding: 20px; }
.p-cat { font-size: 0.75rem; color: var(--text-muted); text-transform: uppercase; font-weight: 700; }
.p-title { font-size: 1.1rem; font-weight: 700; margin: 4px 0; }
.p-price { font-size: 1.2rem; font-weight: 800; color: var(--primary); }

/* BANNER ARTESANÍA */
.craft-banner {
    background: var(--primary);
    color: #fff;
    padding: 100px 0;
}

.craft-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 60px;
    align-items: center;
}

.craft-img img {
    width: 100%;
    border-radius: 20px;
    box-shadow: var(--shadow-lg);
}

.craft-text h2 { font-family: var(--font-heading); font-size: 2.8rem; margin: 15px 0; }
.craft-list { list-style: none; margin: 24px 0 32px 0; }
.craft-list li { margin-bottom: 12px; display: flex; align-items: center; gap: 10px; }
.craft-list i { color: var(--accent); }

/* CARRITO SLIDE-OVER */
.cart-drawer {
    position: fixed;
    top: 0; right: -420px;
    width: 400px; height: 100vh;
    background: #fff;
    z-index: 1001;
    box-shadow: var(--shadow-lg);
    display: flex;
    flex-direction: column;
    transition: var(--transition);
}

.cart-drawer.open { right: 0; }

.cart-header {
    padding: 24px;
    border-bottom: 1px solid var(--border-color);
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.close-cart { background: none; border: none; font-size: 1.4rem; cursor: pointer; }

.cart-body {
    flex: 1;
    overflow-y: auto;
    padding: 24px;
}

.cart-item {
    display: flex;
    gap: 16px;
    margin-bottom: 20px;
    border-bottom: 1px solid var(--border-color);
    padding-bottom: 16px;
}

.cart-item img { width: 70px; height: 70px; object-fit: cover; border-radius: 8px; }
.cart-item-info { flex: 1; }
.cart-item-title { font-weight: 700; font-size: 0.95rem; }
.cart-item-price { color: var(--accent); font-weight: 800; }

.cart-footer {
    padding: 24px;
    border-top: 1px solid var(--border-color);
    background: var(--bg-light);
}

.total-row { display: flex; justify-content: space-between; font-size: 1.2rem; font-weight: 800; margin-bottom: 8px; }
.shipping-info { font-size: 0.75rem; color: var(--text-muted); margin-bottom: 16px; }

.cart-overlay {
    position: fixed;
    top: 0; left: 0; width: 100%; height: 100%;
    background: rgba(0,0,0,0.5);
    z-index: 1000;
    display: none;
}

.cart-overlay.show { display: block; }

/* MODAL DE VISTA RÁPIDA */
.modal {
    position: fixed;
    top: 0; left: 0; width: 100%; height: 100%;
    background: rgba(0,0,0,0.7);
    z-index: 1002;
    display: none;
    align-items: center;
    justify-content: center;
}

.modal.open { display: flex; }

.modal-content {
    background: #fff;
    width: 90%; max-width: 800px;
    border-radius: 20px;
    position: relative;
    overflow: hidden;
}

.modal-close {
    position: absolute;
    top: 20px; right: 20px;
    background: #fff; border: none;
    width: 36px; height: 36px; border-radius: 50%;
    cursor: pointer; z-index: 10;
    box-shadow: var(--shadow-sm);
}

.modal-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
}

.modal-img { height: 400px; object-fit: cover; width: 100%; }
.modal-info { padding: 40px; }

/* FOOTER */
#footer { background: var(--primary); color: #fff; padding-top: 80px; }
.footer-top { display: grid; grid-template-columns: 2fr 1fr 1fr 1.5fr; gap: 40px; padding-bottom: 60px; }
.footer-brand p { color: #aaa; margin: 16px 0; font-size: 0.9rem; }
.social-links { display: flex; gap: 16px; }
.social-links a { color: #fff; font-size: 1.2rem; }

.footer-col h4 { font-family: var(--font-heading); margin-bottom: 20px; font-size: 1.1rem; }
.footer-col ul { list-style: none; }
.footer-col li { margin-bottom: 10px; }
.footer-col a { color: #aaa; text-decoration: none; font-size: 0.9rem; }
.footer-col a:hover { color: var(--accent); }

.newsletter-form { display: flex; gap: 8px; margin-top: 16px; }
.newsletter-form input {
    flex: 1; padding: 12px; border-radius: 8px;
    border: 1px solid #333; background: #222; color: #fff;
}
.newsletter-form button {
    background: var(--accent); color: #fff; border: none;
    padding: 0 16px; border-radius: 8px; cursor: pointer;
}

.footer-bottom { border-top: 1px solid #222; padding: 24px 0; font-size: 0.85rem; color: #777; }
.flex-between { display: flex; justify-content: space-between; align-items: center; }
.payment-methods i { font-size: 1.5rem; margin-left: 12px; }

/* RESPONSIVE */
@media (max-width: 992px) {
    .categories-grid { grid-template-columns: 1fr; grid-template-rows: auto; }
    .cat-big { grid-row: auto; height: 300px; }
    .craft-grid { grid-template-columns: 1fr; }
    .footer-top { grid-template-columns: 1fr 1fr; }
}

@media (max-width: 768px) {
    .menu-toggle { display: block; }
    #nav-menu {
        position: absolute; top: 80px; left: 0; width: 100%;
        background: #fff; padding: 20px; border-bottom: 1px solid var(--border-color);
        display: none;
    }
    #nav-menu.show { display: block; }
    #nav-menu ul { flex-direction: column; gap: 16px; }
    .hero-text h1 { font-size: 2.5rem; }
    .cart-drawer { width: 100%; right: -100%; }
    .footer-top { grid-template-columns: 1fr; }
    .modal-grid { grid-template-columns: 1fr; }
    .modal-img { height: 250px; }
}