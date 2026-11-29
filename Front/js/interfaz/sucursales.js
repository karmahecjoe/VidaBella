// Sincroniza la sucursal en menú, contacto y formulario.
function RenderBranches() {
    $('#branchesGrid').innerHTML = branches.map((b, i) => `<article class="branch ${i === currentBranch ? 'active' : ''}">
        <div class="branch-photo">
        <img src="assets/sucursales/${b.asset}.jpg" alt="${Escapar(b.name)}">
        </div>
        <div class="branch-body">
        <div class="eyebrow">0${i + 1} / ${b.currency}</div>
        <h3>${Escapar(b.name)}</h3>
        <p>${Escapar(b.city)}</p>
        <button class="button outline branch-select" data-select-branch="${i}" aria-pressed="${i === currentBranch}">${i === currentBranch ? Traducir('✓ Sucursal seleccionada', '✓ Selected location', '✓ 선택한 지점') : Traducir('Ver menú en ' + b.currency, 'View menu in ' + b.currency, b.currency + ' 메뉴 보기')}</button>
        <button class="button outline" data-branch="${i}">${Texto('book')} ↗</button>
        </div>
        </article>`).join('');
}
function RenderContact() {
    const b = branches[+$('#contactBranch').value];
    $('#contactDetails').innerHTML = `<p>${Escapar(b.city)}</p>
        <p><a href="mailto:${b.email}">${b.email}</a>
        </p>
        <p>WhatsApp: ${b.phone}</p>
        <small class="muted">${Traducir('Datos de ejemplo de la base de datos.', 'Example database contact details.', '예시 연락처입니다.')}</small>`;
}
function SetBranch(i, go) {
    if (!branches[i])
        return;
    currentBranch = i;
    try {
        store.Guardar('branch', i);
    }
    catch (error) {
        Toast(error.message);
    }
    ;
    ['headerBranch', 'currencyBranch', 'reserveBranch', 'contactBranch'].forEach(id => $('#' + id).value = String(i));
    UpdateCapacity();
    RenderMenu();
    RenderBranches();
    RenderContact();
    if (go)
        $(go).scrollIntoView({ behavior: 'smooth' });
}
