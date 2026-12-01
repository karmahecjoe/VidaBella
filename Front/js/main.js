/*
 * PUNTO DE ENTRADA DEL FRONTEND
 * ----------------------------
 * Este archivo conecta los eventos de la página con los módulos de interfaz.
 * Los modelos, datos y servicios se cargan antes desde index.html.
 */

/**
 * Configura el diálogo reutilizable para cuenta, reservas y detalle de productos.
 */
function ConfigurarDialogo() {
    $('#closeModal').addEventListener('click', CloseModal);

    modal.addEventListener('click', evento => {
        if (evento.target === modal) {
            CloseModal();
        }
    });
}

/**
 * Configura el selector de idioma, las sucursales y el menú adaptable.
 */
function ConfigurarNavegacion() {
    $('#accountBtn').addEventListener('click', Account);
    $('#language').addEventListener('change', SetLanguage);

    ['headerBranch', 'currencyBranch', 'contactBranch', 'reserveBranch'].forEach(id => {
        $('#' + id).addEventListener('change', evento => {
            SetBranch(Number(evento.target.value));
        });
    });

    const botonMenu = $('.hamb');
    const navegacion = $('#nav');

    botonMenu.addEventListener('click', () => {
        const estaAbierto = navegacion.classList.toggle('open');

        botonMenu.setAttribute('aria-expanded', String(estaAbierto));
        botonMenu.setAttribute(
            'aria-label',
            estaAbierto ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'
        );
    });

    navegacion.addEventListener('click', evento => {
        if (evento.target.closest('a, button')) {
            navegacion.classList.remove('open');
            botonMenu.setAttribute('aria-expanded', 'false');
            botonMenu.setAttribute('aria-label', 'Abrir menú de navegación');
        }
    });

    // Cierra el menú móvil si el usuario hace clic fuera de la cabecera.
    document.addEventListener('click', evento => {
        const clicDentroDelMenu = evento.target.closest('#nav, .hamb');

        if (!clicDentroDelMenu && navegacion.classList.contains('open')) {
            navegacion.classList.remove('open');
            botonMenu.setAttribute('aria-expanded', 'false');
            botonMenu.setAttribute('aria-label', 'Abrir menú de navegación');
        }
    });
}

/**
 * Configura el formulario principal de reservas.
 * Si el visitante no ha iniciado sesión, guarda la solicitud pendiente
 * en memoria y abre el formulario de acceso.
 */
function ConfigurarFormularioReservas() {
    const formulario = $('#reserveForm');

    formulario.elements.date.min = Today();

    formulario.addEventListener('submit', async evento => {
        evento.preventDefault();

        const reserva = ReadReservation(evento.currentTarget);

        if (!ValidateReservation(reserva)) {
            Toast('Verifica los datos');
            return;
        }

        if (!user) {
            pending = reserva;
            Auth();
            return;
        }

        await SaveReservation(reserva);
    });
}

/**
 * Activa los filtros del catálogo.
 */
function ConfigurarFiltrosMenu() {
    $('#filters').addEventListener('click', evento => {
        const botonFiltro = evento.target.closest('[data-filter]');

        if (!botonFiltro) {
            return;
        }

        filter = botonFiltro.dataset.filter;
        RenderMenu();
    });

    $('#prevDish').addEventListener('click', () => {
        $('#menuGrid').scrollBy({
            left: -$('#menuGrid').clientWidth * 0.8,
            behavior: 'smooth'
        });
    });

    $('#nextDish').addEventListener('click', () => {
        $('#menuGrid').scrollBy({
            left: $('#menuGrid').clientWidth * 0.8,
            behavior: 'smooth'
        });
    });
}

/**
 * Abre el detalle de un producto seleccionado en el catálogo.
 */
function ConfigurarDetalleProductos() {
    $('#menu').addEventListener('click', evento => {
        const botonDetalle = evento.target.closest('[data-dish]');

        if (!botonDetalle) {
            return;
        }

        const plato = dishes.find(item => item.id === Number(botonDetalle.dataset.dish));

        if (!plato || !plato.DisponibleEn(currentBranch)) {
            return;
        }

        OpenModal(`
            <div class="product-detail">
                <img
                    class="modal-photo"
                    src="${ImagenPlato(plato)}"
                    alt="${Escapar(plato.name[IndiceIdioma()])}"
                >

                <div class="modal-form">
                    <span class="eyebrow gold">BUENAVIDA / MENÚ</span>
                    <h3>${Escapar(plato.name[IndiceIdioma()])}</h3>
                    <p>${Escapar(plato.desc[IndiceIdioma()])}</p>
                    <strong class="price">
                        ${FormatearPrecio(plato, branches[Number($('#currencyBranch').value)])}
                    </strong>
                    <p class="muted">
                        ${Traducir(
                            'Consulta al personal sobre ingredientes y alérgenos.',
                            'Ask staff about ingredients and allergens.',
                            '알레르기 유발 성분은 직원에게 문의하세요.'
                        )}
                    </p>
                    <button class="button full" type="button" data-new>
                        ${Texto('book')}
                    </button>
                </div>
            </div>
        `, 'dish');
    });
}

/**
 * Maneja las tarjetas de sucursales y los botones para cambiar de ubicación.
 */
function ConfigurarTarjetasSucursales() {
    $('#branchesGrid').addEventListener('click', evento => {
        const botonReservar = evento.target.closest('[data-branch]');
        const botonSeleccionar = evento.target.closest('[data-select-branch]');

        if (botonReservar) {
            SetBranch(Number(botonReservar.dataset.branch), '#reservas');
        }

        if (botonSeleccionar) {
            SetBranch(Number(botonSeleccionar.dataset.selectBranch), '#menu');
        }
    });
}

/**
 * Centraliza las acciones de los botones que se generan dentro del diálogo.
 */
function ConfigurarAccionesDialogo() {
    body.addEventListener('click', async evento => {
        const boton = evento.target.closest('button');

        if (!boton) {
            return;
        }

        if (boton.hasAttribute('data-auth')) {
            Auth(boton.dataset.auth === 'register');
            return;
        }

        if (boton.hasAttribute('data-account')) {
            await Account();
            return;
        }

        if (boton.hasAttribute('data-edit-profile')) {
            EditProfile();
            return;
        }

        if (boton.hasAttribute('data-new')) {
            CloseModal();
            $('#reservas').scrollIntoView({ behavior: 'smooth' });
            return;
        }

        if (boton.hasAttribute('data-logout')) {
            try {
                cuentaServicio.CerrarSesion();
                user = null;
                pending = null;
                UpdateAccount();
                CloseModal();
            } catch (error) {
                Toast(error.message);
            }

            return;
        }

        if (boton.hasAttribute('data-cancel')) {
            await CancelarReservaDesdeCuenta(boton.dataset.cancel);
        }
    });
}

/**
 * Busca la reserva seleccionada, confirma la acción y solicita su cancelación.
 */
async function CancelarReservaDesdeCuenta(idReserva) {
    try {
        const reservas = await reservaServicio.Listar(user);
        const reserva = reservas.find(item => String(item.id) === String(idReserva));

        if (!reserva) {
            Toast('No se encontró la reserva seleccionada.');
            return;
        }

        const confirmar = confirm(Traducir(
            '¿Cancelar esta solicitud?',
            'Cancel this request?',
            '예약을 취소하시겠습니까?'
        ));

        if (!confirmar) {
            return;
        }

        await reservaServicio.Cancelar(reserva.id);
        await Account();
    } catch (error) {
        Toast(error.message);
    }
}

/**
 * Activa las animaciones de entrada cuando el navegador las admite.
 * Respeta la preferencia del sistema para reducir el movimiento.
 */
function ConfigurarAnimacionesDeEntrada() {
    const prefiereMovimientoReducido = matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!('IntersectionObserver' in window) || prefiereMovimientoReducido) {
        return;
    }

    document.documentElement.classList.add('js');

    const observador = new IntersectionObserver(
        entradas => {
            entradas.forEach(entrada => {
                if (entrada.isIntersecting) {
                    entrada.target.classList.add('visible');
                    observador.unobserve(entrada.target);
                }
            });
        },
        { threshold: 0.12 }
    );

    document.querySelectorAll('.reveal').forEach(elemento => {
        observador.observe(elemento);
    });
}

/**
 * Carga el catálogo desde la API y prepara el estado inicial de la página.
 */
async function InicializarBuenaVida() {
    ConfigurarDialogo();
    ConfigurarNavegacion();
    ConfigurarFormularioReservas();
    ConfigurarFiltrosMenu();
    ConfigurarDetalleProductos();
    ConfigurarTarjetasSucursales();
    ConfigurarAccionesDialogo();
    ConfigurarAnimacionesDeEntrada();

    UpdateAccount();

    try {
        await CargarCatalogo();
    } catch (error) {
        Toast(error.message);
    }

    SetBranch(currentBranch);
}

// Los scripts tienen atributo defer, por lo que el DOM ya está disponible aquí.
InicializarBuenaVida();
