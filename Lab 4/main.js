const grids = document.querySelectorAll('.cards-grid');
const box = document.getElementById('box');
const form = document.querySelector('.order-form');

let picked = {
    soup: null,
    main: null,
    drink: null
};

const titles = {
    soup: 'Суп',
    main: 'Главное блюдо',
    drink: 'Напиток'
};

function drawCards() {
    grids.forEach(g => {
        const cat = g.dataset.cat;
        const list = dishes
            .filter(d => d.category === cat)
            .sort((a, b) => a.name.localeCompare(b.name));

        list.forEach(d => {
            const card = document.createElement('div');
            card.className = 'card';
            card.dataset.dish = d.keyword;
            card.innerHTML = `
                <img src="${d.image}" alt="${d.name}">
                <p class="price">${d.price}₽</p>
                <p class="name">${d.name}</p>
                <p class="weight">${d.count}</p>
                <button>Добавить</button>
            `;

            card.querySelector('button').addEventListener('click', () => {
                pickDish(d, card);
            });

            g.appendChild(card);
        });
    });
}

function pickDish(d, card) {
    const grid = card.closest('.cards-grid');
    grid.querySelectorAll('.card').forEach(c => c.classList.remove('selected'));
    card.classList.add('selected');

    picked[d.category] = d;
    document.getElementById('in-' + d.category).value = d.keyword;

    drawBox();
}

function drawBox() {
    const chosen = Object.values(picked).filter(Boolean);

    if (chosen.length === 0) {
        box.innerHTML = '<p>Ничего не выбрано</p>';
        return;
    }

    let html = '';
    let sum = 0;

    ['soup', 'main', 'drink'].forEach(cat => {
        const d = picked[cat];
        html += `<h4>${titles[cat]}</h4>`;
        if (d) {
            html += `<p>${d.name} ${d.price}₽</p>`;
            sum += d.price;
        } else {
            html += `<p>${cat === 'drink' ? 'Напиток не выбран' : 'Блюдо не выбрано'}</p>`;
        }
    });

    html += `<div class="total"><h4>Стоимость заказа</h4><p>${sum}₽</p></div>`;
    box.innerHTML = html;
}

form.addEventListener('reset', () => {
    picked = { soup: null, main: null, drink: null };
    document.querySelectorAll('.card').forEach(c => c.classList.remove('selected'));
    document.querySelectorAll('input[type="hidden"]').forEach(i => i.value = '');
    box.innerHTML = '<p>Ничего не выбрано</p>';
});

drawCards();