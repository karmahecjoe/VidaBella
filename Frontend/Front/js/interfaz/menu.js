// Renderizado del catálogo y sus filtros.
const FormatearPrecio = (plato, sucursal) => plato.ObtenerPrecio(sucursal, lang);
const ImagenPlato = plato => plato.ObtenerImagen();

function RenderDish(d, b) {
    return `<article class="dish ${d.EsEspecialidad() ? 'local-dish' : ''}">
        <div class="dish-image">
        <img loading="lazy" src="${ImagenPlato(d)}" alt="${Escapar(d.name[IndiceIdioma()])}">${d.EsEspecialidad() ? `<span class="dish-ribbon">✦ ${Traducir('Exclusivo de ' + b.name, 'Only in ' + b.name, b.name + ' 한정')}</span>` : ''}</div>
        <div class="dish-info">
        <h3>${Escapar(d.name[IndiceIdioma()])}</h3>
        <p>${Escapar(d.desc[IndiceIdioma()])}</p>
        <div class="dish-bottom">
        <span class="price">${FormatearPrecio(d, b)}</span>
        <button class="icon-button" data-dish="${d.id}" aria-label="${Escapar(d.name[IndiceIdioma()])}">↗</button>
        </div>
        </div>
        </article>`;
}

function RenderMenu() {
    const cats = [
        ['all', Traducir('Todos', 'All', '전체')],
        ['local', Traducir('Especialidades de sucursal', 'Branch specialties', '지점 특선')],
        ['tacos', Traducir('Tacos', 'Tacos', '타코')],
        ['principales', Traducir('Platos fuertes', 'Main dishes', '메인 요리')],
        ['bebidas', Traducir('Bebidas', 'Drinks', '음료')]
    ];

    $('#filters').innerHTML = cats.map(([id, nombre]) =>
        `<button class="chip ${id === filter ? 'active' : ''}" data-filter="${id}" aria-pressed="${id === filter}">${nombre}</button>`
    ).join('');

    const index = +$('#currencyBranch').value;
    const sucursal = branches[index];
    $('#activeLocation').textContent = '● ' + sucursal.name + ' · ' + sucursal.currency;

    const local = dishes.filter(d => d.DisponibleEn(index) && d.EsEspecialidad());
    const common = dishes.filter(d => !d.EsEspecialidad());
    const showLocal = filter === 'all' || filter === 'local';

    $('#localMenu').hidden = !showLocal;
    $('#localTitle').textContent = Traducir(
        'México se encuentra con ' + sucursal.name,
        'Mexico meets ' + sucursal.name,
        '멕시코와 ' + sucursal.name + '의 만남'
    );
    $('#localSubtitle').textContent = Traducir(
        'Tres especialidades inspiradas en los sabores de esta ciudad.',
        'Three specialties inspired by the flavours of this city.',
        '이 도시의 맛에서 영감을 받은 세 가지 특선 메뉴.'
    );
    $('#localGrid').innerHTML = showLocal
        ? (local.length
            ? local.map(plato => RenderDish(plato, sucursal)).join('')
            : `<p class="muted">${Traducir('No hay especialidades disponibles para esta sucursal.', 'No branch specialties are available for this location.', '이 지점에는 특선 메뉴가 없습니다.')}</p>`)
        : '';

    const shown = filter === 'all'
        ? common
        : filter === 'local'
            ? []
            : [...common, ...local].filter(plato => plato.cat === filter);

    $('#classicMenu').hidden = filter === 'local';
    $('#classicTitle').textContent = filter === 'all'
        ? Traducir('Los clásicos de la casa', 'House classics', '하우스 클래식')
        : cats.find(cat => cat[0] === filter)?.[1] || '';
    $('#classicCount').textContent = shown.length + ' ' + Traducir('opciones', 'options', '가지');
    $('#menuGrid').innerHTML = shown.length
        ? shown.map(plato => RenderDish(plato, sucursal)).join('')
        : `<p class="muted">${Traducir('No hay platos disponibles en esta categoría.', 'No dishes are available in this category.', '이 카테고리에는 메뉴가 없습니다.')}</p>`;

    $('#menuGrid').scrollLeft = 0;
    $('#localGrid').scrollLeft = 0;
}
