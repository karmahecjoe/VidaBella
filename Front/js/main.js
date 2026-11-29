// Enlaza los eventos de la página después de cargar los controladores.
$('#closeModal').onclick = CloseModal;
modal.addEventListener('click', e => {
    if (e.target === modal)
        CloseModal();
});
$('#accountBtn').onclick = Account;
$('#language').onchange = SetLanguage;
['headerBranch', 'currencyBranch', 'contactBranch', 'reserveBranch'].forEach(id => $('#' + id).onchange = e => SetBranch(+e.target.value));
$('#reserveForm').elements.date.min = Today();
$('#reserveForm').onsubmit = async e => {
    e.preventDefault();
    let r = ReadReservation(e.currentTarget);
    if (!ValidateReservation(r)) {
        Toast('Verifica los datos');
        return;
    }
    if (!user) {
        pending = r;
        Auth();
    }
    else
        await SaveReservation(r);
};
$('#filters').addEventListener('click', e => {
    const b = e.target.closest('[data-filter]');
    if (b) {
        filter = b.dataset.filter;
        RenderMenu();
    }
});
$('#menu').addEventListener('click', e => {
    const b = e.target.closest('[data-dish]');
    if (!b)
        return;
    const d = dishes.find(x => x.id === +b.dataset.dish);
    if (!d || !d.DisponibleEn(currentBranch))
        return;
    OpenModal(`<img class="modal-photo" src="${ImagenPlato(d)}" alt="${Escapar(d.name[IndiceIdioma()])}">
        <div class="modal-form">
        <h3>${Escapar(d.name[IndiceIdioma()])}</h3>
        <p>${Escapar(d.desc[IndiceIdioma()])}</p>
        <strong class="price">${FormatearPrecio(d, branches[+$('#currencyBranch').value])}</strong>
        <p class="muted">${Traducir('Consulta al personal sobre ingredientes y alérgenos.', 'Ask staff about ingredients and allergens.', '알레르기 유발 성분은 직원에게 문의하세요.')}</p>
        <button class="button full" data-new>${Texto('book')}</button>
        </div>`, 'dish');
});
$('#branchesGrid').addEventListener('click', e => {
    const b = e.target.closest('[data-branch]'), pick = e.target.closest('[data-select-branch]');
    if (b)
        SetBranch(+b.dataset.branch, '#reservas');
    if (pick) {
        SetBranch(+pick.dataset.selectBranch, '#menu');
    }
});
$('#prevDish').onclick = () => $('#menuGrid').scrollBy({ left: -$('#menuGrid').clientWidth * .8, behavior: 'smooth' });
$('#nextDish').onclick = () => $('#menuGrid').scrollBy({ left: $('#menuGrid').clientWidth * .8, behavior: 'smooth' });
body.addEventListener('click', async e => {
    const b = e.target.closest('button');
    if (!b)
        return;
    if (b.hasAttribute('data-auth'))
        Auth(b.dataset.auth === 'register');
    if (b.hasAttribute('data-account'))
        await Account();
    if (b.hasAttribute('data-edit-profile'))
        EditProfile();
    if (b.hasAttribute('data-new')) {
        CloseModal();
        $('#reservas').scrollIntoView({ behavior: 'smooth' });
    }
    if (b.hasAttribute('data-logout')) {
        try {
            cuentaServicio.CerrarSesion();
        }
        catch (error) {
            Toast(error.message);
            return;
        }
        user = null;
        pending = null;
        UpdateAccount();
        CloseModal();
    }
    if (b.hasAttribute('data-edit'))
        await EditReservation(b.dataset.edit);
    if (b.hasAttribute('data-cancel')) {
        try {
            const reservas = await reservaServicio.Listar(user);
            const reserva = reservas.find(item => String(item.id) === String(b.dataset.cancel));
            if (reserva && confirm(Traducir('¿Cancelar esta solicitud?', 'Cancel this request?', '예약을 취소하시겠습니까?'))) {
                await reservaServicio.Cancelar(reserva.id, user);
                await Account();
            }
        }
        catch (error) {
            Toast(error.message);
        }
    }
});
$('.hamb').onclick = () => {
    const open = $('#nav').classList.toggle('open');
    $('.hamb').setAttribute('aria-expanded', String(open));
};
$('#nav').addEventListener('click', e => {
    if (e.target.closest('a,button')) {
        $('#nav').classList.remove('open');
        $('.hamb').setAttribute('aria-expanded', 'false');
    }
});
(async function InicializarBuenaVida() {
    UpdateAccount();
    try {
        await CargarCatalogo();
    }
    catch (error) {
        Toast(error.message);
    }
    SetBranch(currentBranch);
})();
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.classList.add('js');
    const observer = new IntersectionObserver(entries => entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.classList.add('visible');
            observer.unobserve(e.target);
        }
    }), { threshold: .12 });
    document.querySelectorAll('.reveal').forEach(e => observer.observe(e));
}
