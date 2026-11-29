// Estado compartido de la interfaz y utilidades de presentación.
const $ = (s, root = document) => root.querySelector(s);
const es = {};
document.querySelectorAll('[data-t]').forEach(el => {
    if (!(el.dataset.t in es))
        es[el.dataset.t] = el.innerHTML;
});
let lang = 'es', filter = 'all', modalView = '';
const IndiceIdioma = () => ({
    es: 0, en: 1, ko: 2
}[lang]);
const Traducir = (a, b, c) => [a, b, c][IndiceIdioma()];
const Texto = k => translations[lang]?.[k] ?? es[k] ?? k;
const Escapar = s => String(s ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[c]));
let user = cuentaServicio.ObtenerSesion();
let pending = null;
let currentBranch = Number(store.Obtener('branch', 0));
if (!branches[currentBranch])
    currentBranch = 0;
const modal = $('#modal'), body = $('#modalBody');
function OpenModal(html, view) {
    body.innerHTML = html;
    modalView = view;
    if (!modal.open)
        modal.showModal();
}
function CloseModal() {
    if (modal.open)
        modal.close();
    modalView = '';
}
let toastTimer;
function Toast(s) {
    $('#toast').textContent = s;
    $('#toast').classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => $('#toast').classList.remove('show'), 3200);
}
function Today() {
    let d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
