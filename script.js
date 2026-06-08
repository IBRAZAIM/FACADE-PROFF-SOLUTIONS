// === PRODUCT DATA ===
const products = [
    {
        id: 1, cat: 'entrance', badge: 'Хит продаж',
        title: 'Titan Fortis',
        price: '185 000 ₸',
        img: 'img/door1.png',
        specs: { steel: '2 мм', lock: 'Kale / Mottura', insulation: 'Минеральная вата 100мм', size: '960 × 2050 мм' },
        desc: 'Премиальная входная дверь с усиленной конструкцией. Двойной контур уплотнения обеспечивает полную тепло- и звукоизоляцию. Порошковая окраска с антивандальным покрытием.',
        features: ['Двойной замковый блок', 'Антивандальное покрытие', 'Терморазрыв', 'Скрытые петли', 'Магнитный уплотнитель']
    },
    {
        id: 2, cat: 'entrance', badge: 'Новинка',
        title: 'Guardian Elite',
        price: '245 000 ₸',
        img: 'img/door2.png',
        specs: { steel: '2.5 мм', lock: 'Cisa / Mottura', insulation: 'Пенополиуретан 120мм', size: '960 × 2050 мм' },
        desc: 'Топовая модель с тройным контуром уплотнения и терморазрывом. Итальянская фурнитура, биометрический замок. Максимальный класс взломостойкости.',
        features: ['Биометрический замок', 'Тройное уплотнение', 'Терморазрыв полного цикла', 'Класс взломостойкости IV', 'Декоративная МДФ-панель']
    },
    {
        id: 3, cat: 'entrance',
        title: 'Stealth Pro',
        price: '165 000 ₸',
        img: 'img/door3.png',
        specs: { steel: '1.8 мм', lock: 'Kale', insulation: 'Минеральная вата 80мм', size: '860 × 2050 мм' },
        desc: 'Элегантная входная дверь в минималистичном стиле. Скрытая коробка создаёт эффект «двери без наличников». Идеальна для современных интерьеров.',
        features: ['Скрытая коробка', 'Регулируемые петли', 'Двойное уплотнение', 'Порошковая покраска', 'Тихий замок']
    },
    {
        id: 4, cat: 'entrance', badge: 'Премиум',
        title: 'Royal Oak',
        price: '320 000 ₸',
        img: 'img/door4.png',
        specs: { steel: '3 мм', lock: 'Mottura 3-точки', insulation: 'Комбинированный 140мм', size: '1000 × 2100 мм' },
        desc: 'Дверь для эксклюзивных резиденций. Отделка натуральным дубом, итальянская фурнитура ручной работы. Индивидуальный дизайн под заказ.',
        features: ['Натуральный дуб', 'Итальянская фурнитура', 'Индивидуальный дизайн', '3-точечный замок', 'Усиленные петли 160кг']
    },
    {
        id: 5, cat: 'entrance',
        title: 'Arctic Shield',
        price: '210 000 ₸',
        img: 'img/door5.png',
        specs: { steel: '2 мм', lock: 'Kale / Cisa', insulation: 'Пенополиуретан 100мм', size: '960 × 2050 мм' },
        desc: 'Специальная модель для холодного климата. Полный терморазрыв предотвращает промерзание. Температура эксплуатации до -45°C.',
        features: ['Терморазрыв полного цикла', 'Эксплуатация до -45°C', 'Двойной контур', 'Утеплённая коробка', 'Магнитный порог']
    },
    {
        id: 6, cat: 'entrance', badge: 'Выбор дизайнеров',
        title: 'Loft Industrial',
        price: '195 000 ₸',
        img: 'img/door6.png',
        specs: { steel: '2 мм', lock: 'Kale', insulation: 'Минеральная вата 80мм', size: '960 × 2050 мм' },
        desc: 'Дверь в стиле лофт с эффектом состаренного металла. Декоративные элементы из кованого железа. Уникальный характер для каждого пространства.',
        features: ['Эффект состаренного металла', 'Кованые элементы', 'Уникальная текстура', 'Двойной замок', 'Усиленные петли']
    }
];

// === RENDER CATALOG ===
function renderCatalog(filter) {
    const grid = document.getElementById('catalogGrid');
    const filtered = filter === 'all' ? products : products.filter(p => p.cat === filter);
    grid.innerHTML = filtered.map((p, i) => `
        <div class="product-card" data-anim data-anim-delay="${(i % 3) + 1}" onclick="openProduct(${p.id})">
            <div class="product-card-img">
                <img src="${p.img}" alt="${p.title}" loading="lazy">
                ${p.badge ? `<div class="product-card-badge">${p.badge}</div>` : ''}
            </div>
            <div class="product-card-body">
                <div class="product-card-cat">Входные двери</div>
                <h3 class="product-card-title">${p.title}</h3>
                <div class="product-card-specs">
                    <span class="product-card-spec">🛡 Сталь ${p.specs.steel}</span>
                    <span class="product-card-spec">📐 ${p.specs.size}</span>
                </div>
                <div class="product-card-footer">
                    <div class="product-card-price">${p.price}</div>
                    <button class="product-card-action" aria-label="Подробнее">→</button>
                </div>
            </div>
        </div>
    `).join('');
    // Re-observe new cards
    grid.querySelectorAll('[data-anim]').forEach(el => animObserver.observe(el));
}

// === PRODUCT MODAL ===
function openProduct(id) {
    const p = products.find(x => x.id === id);
    if (!p) return;
    const modal = document.getElementById('productModal');
    document.getElementById('modalImg').src = p.img;
    document.getElementById('modalCat').textContent = 'Входные двери';
    document.getElementById('modalTitle').textContent = p.title;
    document.getElementById('modalPrice').textContent = p.price;
    document.getElementById('modalDesc').textContent = p.desc;

    document.getElementById('modalSpecs').innerHTML = `
        <div class="spec-row"><span>Толщина стали</span><span>${p.specs.steel}</span></div>
        <div class="spec-row"><span>Замковая система</span><span>${p.specs.lock}</span></div>
        <div class="spec-row"><span>Утепление</span><span>${p.specs.insulation}</span></div>
        <div class="spec-row"><span>Размер</span><span>${p.specs.size}</span></div>
    `;
    document.getElementById('modalFeatures').innerHTML = p.features.map(f => `<div class="mf-item">${f}</div>`).join('');

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    document.getElementById('productModal').classList.remove('active');
    document.body.style.overflow = '';
}

// === SCROLL ANIMATIONS ===
const animObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); } });
}, { threshold: 0.1 });

document.querySelectorAll('[data-anim]').forEach(el => animObserver.observe(el));

// === NAVBAR SCROLL ===
window.addEventListener('scroll', () => {
    document.querySelector('.navbar').classList.toggle('scrolled', window.scrollY > 50);
});

// === FILTER TABS ===
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderCatalog(btn.dataset.filter);
    });
});

// === BURGER MENU ===
const burger = document.querySelector('.burger');
const mobileMenu = document.querySelector('.mobile-menu');
if (burger && mobileMenu) {
    burger.addEventListener('click', () => {
        burger.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    });
    mobileMenu.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', () => {
            burger.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}

// === CLOSE MODAL ON BACKDROP ===
document.getElementById('productModal').addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeModal();
});

// === FORM SUBMIT ===
document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('button[type="submit"]');
    btn.textContent = '✓ Заявка отправлена!';
    btn.style.background = '#2ecc71';
    setTimeout(() => { btn.textContent = 'Отправить заявку'; btn.style.background = ''; }, 3000);
    e.target.reset();
});

// === INITIAL RENDER ===
renderCatalog('all');
