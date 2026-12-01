// Cambia los textos visibles de la página.
function SetLanguage() {
    lang = $('#language').value;
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-t]').forEach(el => el.innerHTML = Texto(el.dataset.t));
    RenderMenu();
    RenderBranches();
    RenderContact();
    UpdateAccount();
    ShowSlide(slideIndex, false);
}
