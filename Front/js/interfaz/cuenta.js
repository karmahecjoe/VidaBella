// Formularios, cuenta de cliente e historial de solicitudes.
function UpdateAccount() {
    $('#accountBtn').textContent = user ? `${Traducir('Hola', 'Hi', '안녕하세요')}, ${user.name.split(' ')[0]}` : Texto('account');
}
function Auth(register = false) {
    OpenModal(`<form class="modal-form" id="authForm">
        <h3>${register ? Traducir('Crear cuenta', 'Create account', '계정 만들기') : Traducir('Iniciar sesión', 'Sign in', '로그인')}</h3>
        <p class="muted">${Traducir('Modo demostración: no se guardan contraseñas ni se verifica la identidad.', 'Demo mode: no password is saved and identity is not verified.', '데모 모드: 비밀번호 저장 및 인증 없음.')}</p>${register ? `<label>${Traducir('Nombre completo', 'Full name', '이름')}<input name="name" required maxlength="100" autocomplete="name">
        </label>
        <label>${Traducir('Teléfono', 'Phone', '전화번호')}<input name="phone" maxlength="20" autocomplete="tel">
        </label>` : ''}<label>${Traducir('Correo electrónico', 'Email', '이메일')}<input type="email" name="email" required maxlength="150" autocomplete="email">
        </label>
        <label>${Traducir('Contraseña de prueba', 'Demo password', '데모 비밀번호')}<input type="password" name="password" minlength="6" required autocomplete="${register ? 'new-password' : 'current-password'}">
        </label>
        <button class="button full">${register ? Traducir('Registrarse', 'Register', '가입') : Traducir('Ingresar', 'Sign in', '로그인')}</button>
        <button type="button" class="modal-switch" data-auth="${register ? 'login' : 'register'}">${register ? Traducir('Ya tengo cuenta', 'Already have an account', '이미 계정이 있습니다') : Traducir('Crear una cuenta', 'Create an account', '계정 만들기')}</button>
        </form>`, register ? 'register' : 'login');
    $('#authForm').addEventListener('submit', e => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget), email = String(fd.get('email')).trim().toLowerCase();
        try {
            user = cuentaServicio.IniciarSesion(fd, register);
        }
        catch (error) {
            Toast(error.message);
            return;
        }
        UpdateAccount();
        CloseModal();
        if (pending) {
            const p = pending;
            pending = null;
            SaveReservation(p);
        }
        else
            Account();
    });
}
function Account() {
    if (!user)
        return Auth();
    const rs = reservaServicio.Listar().filter(r => r.email === user.email);
    OpenModal(`<h3>${Traducir('Mi cuenta', 'My account', '내 계정')}</h3>
        <p class="muted">${Escapar(user.name)} · ${Escapar(user.email)}</p>
        <div class="actions">
        <button class="button outline" data-edit-profile>${Traducir('Editar datos', 'Edit profile', '프로필 수정')}</button>
        <button class="button outline" data-logout>${Traducir('Cerrar sesión', 'Sign out', '로그아웃')}</button>
        </div>
        <h3>${Traducir('Mis reservas', 'My reservations', '내 예약')}</h3>${rs.length ? rs.map(r => `<article class="reservation-card">
        <span class="status ${r.status.toLowerCase()}">${Escapar(r.status)}</span>
        <strong>${Escapar(branches[r.branch].name)} · ${Escapar(r.date)} · ${Escapar(r.time)}</strong>
        <span>${Escapar(r.guests)} ${Texto('guests')} · ${Escapar(r.meal)}</span>${r.status !== 'Cancelada' ? `<div class="actions">
        <button class="button outline small" data-edit="${r.id}">${Traducir('Modificar', 'Edit', '변경')}</button>
        <button class="button outline small" data-cancel="${r.id}">${Traducir('Cancelar', 'Cancel', '취소')}</button>
        </div>` : ''}</article>`).join('') : `<p class="muted">${Traducir('Todavía no tienes reservas.', 'No reservations yet.', '예약이 없습니다.')}</p>`}<button class="button full" data-new>${Texto('book')}</button>`, 'account');
}
function EditProfile() {
    OpenModal(`<form class="modal-form" id="profileForm">
        <h3>${Traducir('Mis datos', 'My profile', '내 프로필')}</h3>
        <label>${Traducir('Nombre', 'Name', '이름')}<input name="name" maxlength="100" required value="${Escapar(user.name)}">
        </label>
        <label>${Traducir('Teléfono', 'Phone', '전화번호')}<input name="phone" maxlength="20" value="${Escapar(user.phone)}">
        </label>
        <button class="button full">${Traducir('Guardar', 'Save', '저장')}</button>
        </form>`, 'profile');
    $('#profileForm').onsubmit = e => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        try {
            user = cuentaServicio.ActualizarPerfil(user, fd);
        }
        catch (error) {
            Toast(error.message);
            return;
        }
        UpdateAccount();
        Account();
    };
}
