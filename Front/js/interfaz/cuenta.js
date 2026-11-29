// Formularios, cuenta de cliente e historial de reservas consultado en la API.
function UpdateAccount() {
    $('#accountBtn').textContent = user ? `${Traducir('Hola', 'Hi', '안녕하세요')}, ${user.name.split(' ')[0]}` : Texto('account');
}

function Auth(register = false) {
    OpenModal(`<form class="modal-form" id="authForm">
        <h3>${register ? Traducir('Crear cuenta', 'Create account', '계정 만들기') : Traducir('Iniciar sesión', 'Sign in', '로그인')}</h3>
        <p class="muted">${Traducir('Tu cuenta se registra y verifica mediante el servicio de BuenaVida.', 'Your account is registered and verified by BuenaVida.', 'BuenaVida 서비스를 통해 계정을 등록하고 확인합니다.')}</p>${register ? `<label>${Traducir('Nombre completo', 'Full name', '이름')}<input name="name" required maxlength="100" autocomplete="name">
        </label>
        <label>${Traducir('Teléfono', 'Phone', '전화번호')}<input name="phone" maxlength="20" autocomplete="tel">
        </label>` : ''}<label>${Traducir('Correo electrónico', 'Email', '이메일')}<input type="email" name="email" required maxlength="150" autocomplete="email">
        </label>
        <label>${Traducir('Contraseña', 'Password', '비밀번호')}<input type="password" name="password" minlength="6" required autocomplete="${register ? 'new-password' : 'current-password'}">
        </label>
        <button class="button full">${register ? Traducir('Registrarse', 'Register', '가입') : Traducir('Ingresar', 'Sign in', '로그인')}</button>
        <button type="button" class="modal-switch" data-auth="${register ? 'login' : 'register'}">${register ? Traducir('Ya tengo cuenta', 'Already have an account', '이미 계정이 있습니다') : Traducir('Crear una cuenta', 'Create an account', '계정 만들기')}</button>
        </form>`, register ? 'register' : 'login');

    $('#authForm').addEventListener('submit', async e => {
        e.preventDefault();
        const formulario = e.currentTarget;
        const boton = formulario.querySelector('button[type="submit"], button:not([type])');
        if (boton)
            boton.disabled = true;

        try {
            user = await cuentaServicio.IniciarSesion(new FormData(formulario), register);
            UpdateAccount();
            CloseModal();

            if (pending) {
                const reservaPendiente = pending;
                pending = null;
                await SaveReservation(reservaPendiente);
            }
            else {
                await Account();
            }
        }
        catch (error) {
            Toast(error.message);
            if (boton)
                boton.disabled = false;
        }
    });
}

async function Account() {
    if (!user)
        return Auth();

    OpenModal(`<div class="modal-form"><h3>${Traducir('Mi cuenta', 'My account', '내 계정')}</h3><p class="muted">${Traducir('Consultando tus reservas...', 'Loading your reservations...', '예약 정보를 불러오는 중...')}</p></div>`, 'account');

    let rs;
    try {
        rs = await reservaServicio.Listar(user);
    }
    catch (error) {
        Toast(error.message);
        rs = [];
    }

    OpenModal(`<h3>${Traducir('Mi cuenta', 'My account', '내 계정')}</h3>
        <p class="muted">${Escapar(user.name)} · ${Escapar(user.email)}</p>
        <div class="actions">
        <button class="button outline" data-edit-profile>${Traducir('Editar datos', 'Edit profile', '프로필 수정')}</button>
        <button class="button outline" data-logout>${Traducir('Cerrar sesión', 'Sign out', '로그아웃')}</button>
        </div>
        <h3>${Traducir('Mis reservas', 'My reservations', '내 예약')}</h3>${rs.length ? rs.map(r => `<article class="reservation-card">
        <span class="status ${Escapar(r.status.toLowerCase())}">${Escapar(r.status)}</span>
        <strong>${Escapar(branches[r.branch]?.name || 'Sucursal')} · ${Escapar(r.date)} · ${Escapar(r.time)}</strong>
        <span>${Escapar(r.guests)} ${Texto('guests')} · ${Escapar(r.meal || '')}</span>${r.status !== 'Cancelada' ? `<div class="actions">
        <button class="button outline small" data-edit="${Escapar(r.id)}">${Traducir('Modificar', 'Edit', '변경')}</button>
        <button class="button outline small" data-cancel="${Escapar(r.id)}">${Traducir('Cancelar', 'Cancel', '취소')}</button>
        </div>` : ''}</article>`).join('') : `<p class="muted">${Traducir('Todavía no tienes reservas.', 'No reservations yet.', '예약이 없습니다.')}</p>`}<button class="button full" data-new>${Texto('book')}</button>`, 'account');
}

function EditProfile() {
    OpenModal(`<form class="modal-form" id="profileForm">
        <h3>${Traducir('Mis datos', 'My profile', '내 프로필')}</h3>
        <label>${Traducir('Nombre', 'Name', '이름')}<input name="name" maxlength="100" required value="${Escapar(user.name)}">
        </label>
        <label>${Traducir('Teléfono', 'Phone', '전화번호')}<input name="phone" maxlength="20" value="${Escapar(user.phone)}">
        </label>
        <label>${Traducir('Confirma tu contraseña', 'Confirm your password', '비밀번호 확인')}<input name="password" type="password" minlength="6" required autocomplete="current-password">
        </label>
        <button class="button full">${Traducir('Guardar', 'Save', '저장')}</button>
        </form>`, 'profile');

    $('#profileForm').onsubmit = async e => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        const boton = e.currentTarget.querySelector('button[type="submit"], button:not([type])');
        if (boton) boton.disabled = true;
        try {
            user = await cuentaServicio.ActualizarPerfil(user, fd);
            UpdateAccount();
            await Account();
        }
        catch (error) {
            Toast(error.message);
            if (boton) boton.disabled = false;
        }
    };
}
