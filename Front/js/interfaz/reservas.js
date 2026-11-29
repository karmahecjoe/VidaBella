// Validación y presentación de las solicitudes de reserva.
function UpdateCapacity() {
    const f = $('#reserveForm'), max = branches[+f.elements.branch.value].max;
    f.elements.guests.max = max;
    if (+f.elements.guests.value > max)
        f.elements.guests.value = max;
}
function ReadReservation(form) {
    return Reserva.DesdeFormulario(form);
}
function ValidateReservation(r) {
    return r.Validar(branches, Today());
}
function SaveReservation(r) {
    if (!ValidateReservation(r)) {
        Toast(Traducir('Verifica los datos de la reserva.', 'Check reservation details.', '예약 정보를 확인하세요.'));
        return;
    }
    try {
        reservaServicio.Crear(r, user, Today());
    }
    catch (error) {
        Toast(error.message);
        return;
    }
    $('#reserveForm').reset();
    $('#reserveBranch').value = String(currentBranch);
    UpdateCapacity();
    $('#reserveMsg').textContent = Traducir('Solicitud guardada en este navegador. Estado: pendiente.', 'Request saved in this browser. Status: pending.', '요청이 브라우저에 저장되었습니다. 상태: 대기.');
    OpenModal(`<div class="modal-form">
        <div class="gold" style="font-size:48px">✓</div>
        <h3>${Traducir('¡Solicitud recibida!', 'Request received!', '요청 완료!')}</h3>
        <p>${Escapar(branches[r.branch].name)} · ${Escapar(r.date)} · ${Escapar(r.time)} · ${r.guests} ${Texto('guests')}</p>
        <span class="status">Pendiente</span>
        <p class="muted">${Traducir('Demostración local. No se ha realizado una reserva real.', 'Local demo. No real booking has been made.', '로컬 데모이며 실제 예약은 아닙니다.')}</p>
        <button class="button full" data-account>${Texto('account')}</button>
        </div>`, 'success');
}
function EditReservation(id) {
    const r = reservaServicio.Listar().find(x => x.id === id && x.email === user?.email && x.status !== 'Cancelada');
    if (!r)
        return;
    OpenModal(`<form class="modal-form" id="editForm">
        <h3>${Traducir('Modificar reserva', 'Edit reservation', '예약 변경')}</h3>
        <input type="hidden" name="branch" value="${r.branch}">
        <p>${Escapar(branches[r.branch].name)}</p>
        <label>${Texto('date')}<input name="date" type="date" min="${Today()}" value="${Escapar(r.date)}" required>
        </label>
        <label>${Texto('time')}<input name="time" type="time" value="${Escapar(r.time)}" required>
        </label>
        <label>${Texto('guests')}<input name="guests" type="number" min="1" max="${branches[r.branch].max}" value="${r.guests}" required>
        </label>
        <input type="hidden" name="meal" value="${Escapar(r.meal)}">
        <label>${Texto('allergies')}<textarea name="allergies" maxlength="255">${Escapar(r.allergies)}</textarea>
        </label>
        <button class="button full">${Traducir('Guardar cambios', 'Save changes', '변경 저장')}</button>
        </form>`, 'edit');
    $('#editForm').onsubmit = e => {
        e.preventDefault();
        const updated = ReadReservation(e.currentTarget);
        if (!ValidateReservation(updated))
            return Toast('Datos inválidos');
        try {
            reservaServicio.Modificar(id, updated, user, Today());
            Account();
        }
        catch (error) {
            Toast(error.message);
        }
    };
}
