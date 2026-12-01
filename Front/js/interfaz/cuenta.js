/*
 * INTERFAZ DE CUENTA
 * ------------------
 * Construye los formularios de registro, inicio de sesión, perfil y reservas.
 * La comunicación con el servidor se delega a CuentaServicio y ReservaServicio.
 */

/**
 * Actualiza el texto del botón de cuenta según el usuario autenticado.
 */
function UpdateAccount() {
    const botonCuenta = $('#accountBtn');

    botonCuenta.textContent = user
        ? `${Traducir('Hola', 'Hi', '안녕하세요')}, ${user.name.split(' ')[0]}`
        : Texto('account');
}

/**
 * Abre el formulario de registro o inicio de sesión.
 * El servicio se encarga de enviar los datos a la API.
 */
function Auth(register = false) {
    const titulo = register
        ? Traducir('Crear cuenta', 'Create account', '계정 만들기')
        : Traducir('Iniciar sesión', 'Sign in', '로그인');

    const descripcion = register
        ? Traducir(
            'Regístrate para consultar y administrar tus solicitudes de reserva.',
            'Create an account to review and manage your reservation requests.',
            '예약 요청을 확인하고 관리하려면 계정을 만드세요.'
        )
        : Traducir(
            'Accede a tu cuenta para consultar tus reservas y tus datos.',
            'Sign in to review your reservations and profile details.',
            '예약 내역과 프로필 정보를 확인하려면 로그인하세요.'
        );

    OpenModal(`
        <section class="auth-layout" aria-labelledby="authTitle">
            <aside class="auth-aside">
                <div class="auth-brand-mark">
                    <img src="assets/marca/mascota.svg" alt="">
                </div>

                <span class="eyebrow">BUENAVIDA / CUENTA</span>
                <h3>${Traducir(
                    'Tu próxima buena experiencia empieza aquí.',
                    'Your next good experience starts here.',
                    '다음의 좋은 경험이 여기서 시작됩니다.'
                )}</h3>
                <p>${Traducir(
                    'Guarda tus datos y mantén tus solicitudes de reserva organizadas.',
                    'Keep your details handy and your reservation requests organized.',
                    '정보를 저장하고 예약 요청을 편리하게 관리하세요.'
                )}</p>

                <ul class="auth-benefits">
                    <li>${Traducir('Consulta tus reservas.', 'Review your reservations.', '예약 내역 확인')}</li>
                    <li>${Traducir('Actualiza tus datos.', 'Update your details.', '정보 업데이트')}</li>
                    <li>${Traducir('Elige tu sucursal favorita.', 'Choose your preferred location.', '선호 지점 선택')}</li>
                </ul>
            </aside>

            <form class="modal-form auth-form" id="authForm">
                <div class="auth-form-heading">
                    <span class="eyebrow gold">${register
                        ? Traducir('NUEVO CLIENTE', 'NEW CUSTOMER', '신규 고객')
                        : Traducir('BIENVENIDO DE NUEVO', 'WELCOME BACK', '다시 오신 것을 환영합니다')}</span>
                    <h3 id="authTitle">${titulo}</h3>
                    <p class="muted">${descripcion}</p>
                </div>

                ${register ? `
                    <label>
                        ${Traducir('Nombre completo', 'Full name', '이름')}
                        <input
                            name="name"
                            type="text"
                            required
                            maxlength="100"
                            autocomplete="name"
                            placeholder="${Traducir('Tu nombre y apellido', 'Your first and last name', '이름과 성')}"
                        >
                    </label>

                    <label>
                        ${Traducir('Teléfono', 'Phone', '전화번호')}
                        <input
                            name="phone"
                            type="tel"
                            maxlength="20"
                            autocomplete="tel"
                            placeholder="${Traducir('Número de contacto', 'Contact number', '연락처')}"
                        >
                    </label>
                ` : ''}

                <label>
                    ${Traducir('Correo electrónico', 'Email address', '이메일')}
                    <input
                        type="email"
                        name="email"
                        required
                        maxlength="150"
                        autocomplete="email"
                        placeholder="correo@ejemplo.com"
                    >
                </label>

                <label>
                    ${Traducir('Contraseña', 'Password', '비밀번호')}
                    <input
                        type="password"
                        name="password"
                        minlength="6"
                        required
                        autocomplete="${register ? 'new-password' : 'current-password'}"
                        placeholder="${Traducir('Mínimo 6 caracteres', 'At least 6 characters', '6자 이상')}"
                    >
                </label>

                <button class="button full auth-submit" type="submit">
                    ${register
                        ? Traducir('Crear mi cuenta', 'Create my account', '계정 만들기')
                        : Traducir('Iniciar sesión', 'Sign in', '로그인')}
                </button>

                <p class="auth-form-footer">
                    ${register
                        ? Traducir('¿Ya tienes una cuenta?', 'Already have an account?', '이미 계정이 있으신가요?')
                        : Traducir('¿Todavía no tienes una cuenta?', 'Do not have an account yet?', '아직 계정이 없으신가요?')}
                    <button
                        type="button"
                        class="modal-switch"
                        data-auth="${register ? 'login' : 'register'}"
                    >
                        ${register
                            ? Traducir('Inicia sesión', 'Sign in', '로그인')
                            : Traducir('Regístrate', 'Create one', '가입하기')}
                    </button>
                </p>
            </form>
        </section>
    `, register ? 'register' : 'login');

    $('#authForm').addEventListener('submit', async evento => {
        evento.preventDefault();

        const formulario = evento.currentTarget;
        const botonEnviar = formulario.querySelector('button[type="submit"]');

        if (botonEnviar) {
            botonEnviar.disabled = true;
        }

        try {
            user = await cuentaServicio.IniciarSesion(
                new FormData(formulario),
                register
            );

            // Los perfiles internos se redirigen desde CuentaServicio.
            if (user && user.rol !== 'Cliente') {
                return;
            }

            UpdateAccount();
            CloseModal();

            if (pending) {
                const reservaPendiente = pending;
                pending = null;
                await SaveReservation(reservaPendiente);
            } else {
                await Account();
            }
        } catch (error) {
            Toast(error.message);

            if (botonEnviar) {
                botonEnviar.disabled = false;
            }
        }
    });
}

/**
 * Muestra los datos del cliente y consulta sus reservas en la API.
 */
async function Account() {
    if (!user) {
        Auth();
        return;
    }

    OpenModal(`
        <section class="account-panel">
            <div class="account-loading">
                <span class="eyebrow gold">BUENAVIDA / CLIENTE</span>
                <h3>${Traducir('Mi cuenta', 'My account', '내 계정')}</h3>
                <p class="muted">${Traducir(
                    'Consultando tus reservas...',
                    'Loading your reservations...',
                    '예약 정보를 불러오는 중...'
                )}</p>
            </div>
        </section>
    `, 'account');

    let reservas = [];

    try {
        const resultado = await reservaServicio.Listar(user);
        reservas = Array.isArray(resultado)
            ? resultado.filter(reserva => reserva.email === user.email)
            : [];
    } catch (error) {
        Toast(error.message);
    }

    OpenModal(`
        <section class="account-panel">
            <header class="account-panel-heading">
                <div>
                    <span class="eyebrow gold">BUENAVIDA / CLIENTE</span>
                    <h3>${Traducir('Mi cuenta', 'My account', '내 계정')}</h3>
                </div>
                <span class="account-avatar" aria-hidden="true">
                    ${Escapar(user.name.charAt(0).toUpperCase())}
                </span>
            </header>

            <div class="account-user-card">
                <strong>${Escapar(user.name)}</strong>
                <span>${Escapar(user.email)}</span>
                <small>${Escapar(user.phone || Traducir('Teléfono no registrado', 'No phone registered', '등록된 전화번호 없음'))}</small>
            </div>

            <div class="account-actions">
                <button class="button outline" type="button" data-edit-profile>
                    ${Traducir('Editar mis datos', 'Edit my details', '내 정보 수정')}
                </button>
                <button class="button outline" type="button" data-logout>
                    ${Traducir('Cerrar sesión', 'Sign out', '로그아웃')}
                </button>
            </div>

            <section class="account-reservations">
                <div class="account-section-heading">
                    <div>
                        <span class="eyebrow gold">${Traducir('TU ACTIVIDAD', 'YOUR ACTIVITY', '내 활동')}</span>
                        <h3>${Traducir('Mis reservas', 'My reservations', '내 예약')}</h3>
                    </div>
                    <span class="reservation-count">${reservas.length}</span>
                </div>

                ${reservas.length
                    ? reservas.map(reserva => `
                        <article class="reservation-card">
                            <div class="reservation-card-top">
                                <span class="status ${Escapar((reserva.status || 'pendiente').toLowerCase())}">
                                    ${Escapar(reserva.status || 'Pendiente')}
                                </span>
                                <span class="reservation-location">
                                    ${Escapar(branches[reserva.branch]?.name || 'Sucursal')}
                                </span>
                            </div>

                            <strong>${Escapar(reserva.date)} · ${Escapar(reserva.time)}</strong>
                            <span>
                                ${Escapar(reserva.guests)} ${Texto('guests')}
                                ${reserva.meal ? ` · ${Escapar(reserva.meal)}` : ''}
                            </span>

                            ${reserva.status !== 'Cancelada' ? `
                                <div class="reservation-card-actions">
                                    <button
                                        class="button outline small"
                                        type="button"
                                        data-cancel="${Escapar(reserva.id)}"
                                    >
                                        ${Traducir('Cancelar solicitud', 'Cancel request', '예약 취소')}
                                    </button>
                                </div>
                            ` : ''}
                        </article>
                    `).join('')
                    : `
                        <div class="account-empty-state">
                            <span aria-hidden="true">✦</span>
                            <p>${Traducir(
                                'Todavía no tienes reservas registradas.',
                                'You do not have any reservations yet.',
                                '아직 등록된 예약이 없습니다.'
                            )}</p>
                        </div>
                    `
                }
            </section>

            <button class="button full" type="button" data-new>
                ${Texto('book')}
            </button>
        </section>
    `, 'account');
}

/**
 * Permite editar el nombre y el teléfono del perfil.
 * La API actual solicita confirmar la contraseña para guardar cambios.
 */
function EditProfile() {
    OpenModal(`
        <section class="profile-panel">
            <div class="profile-panel-heading">
                <span class="eyebrow gold">BUENAVIDA / PERFIL</span>
                <h3>${Traducir('Mis datos', 'My profile', '내 프로필')}</h3>
                <p class="muted">${Traducir(
                    'Mantén actualizada tu información de contacto.',
                    'Keep your contact information up to date.',
                    '연락처 정보를 최신 상태로 유지하세요.'
                )}</p>
            </div>

            <form class="modal-form" id="profileForm">
                <label>
                    ${Traducir('Nombre completo', 'Full name', '이름')}
                    <input
                        name="name"
                        type="text"
                        maxlength="100"
                        required
                        value="${Escapar(user.name)}"
                        autocomplete="name"
                    >
                </label>

                <label>
                    ${Traducir('Teléfono', 'Phone', '전화번호')}
                    <input
                        name="phone"
                        type="tel"
                        maxlength="20"
                        value="${Escapar(user.phone)}"
                        autocomplete="tel"
                    >
                </label>

                <label>
                    ${Traducir('Confirma tu contraseña', 'Confirm your password', '비밀번호 확인')}
                    <input
                        name="password"
                        type="password"
                        minlength="6"
                        required
                        autocomplete="current-password"
                    >
                </label>

                <button class="button full" type="submit">
                    ${Traducir('Guardar cambios', 'Save changes', '변경 저장')}
                </button>
            </form>
        </section>
    `, 'profile');

    $('#profileForm').onsubmit = async evento => {
        evento.preventDefault();

        const formulario = evento.currentTarget;
        const datos = new FormData(formulario);
        const botonEnviar = formulario.querySelector('button[type="submit"]');

        if (botonEnviar) {
            botonEnviar.disabled = true;
        }

        try {
            user = await cuentaServicio.ActualizarPerfil(user, datos);
            UpdateAccount();
            await Account();
        } catch (error) {
            Toast(error.message);

            if (botonEnviar) {
                botonEnviar.disabled = false;
            }
        }
    };
}
