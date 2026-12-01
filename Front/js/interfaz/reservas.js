// Validación y presentación de las solicitudes de reserva conectadas a la API.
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

async function SaveReservation(r) {
    if (!ValidateReservation(r)) {
        Toast(Traducir('Verifica los datos de la reserva.', 'Check reservation details.', '예약 정보를 확인하세요.'));
        return;
    }

    const boton = $('#reserveForm').querySelector('button[type="submit"]');
    if (boton)
        boton.disabled = true;

    try {
        await reservaServicio.Crear(r, user, Today());
    }
    catch (error) {
        Toast(error.message);
        if (boton)
            boton.disabled = false;
        return;
    }

    $('#reserveForm').reset();
    $('#reserveBranch').value = String(currentBranch);
    UpdateCapacity();
    $('#reserveMsg').textContent = Traducir('Solicitud enviada al restaurante. Estado: pendiente.', 'Request sent to the restaurant. Status: pending.', '레스토랑으로 요청이 전송되었습니다. 상태: 대기.');
    if (boton)
        boton.disabled = false;

    OpenModal(`<div class="modal-form">
        <div class="gold reservation-success-icon" aria-hidden="true">✓</div>
        <h3>${Traducir('¡Solicitud recibida!', 'Request received!', '요청 완료!')}</h3>
        <p>${Escapar(branches[r.branch].name)} · ${Escapar(r.date)} · ${Escapar(r.time)} · ${r.guests} ${Texto('guests')}</p>
        <span class="status">Pendiente</span>
        <p class="muted">${Traducir('Tu solicitud fue registrada por el restaurante.', 'Your request was registered by the restaurant.', '레스토랑에 요청이 등록되었습니다.')}</p>
        <button class="button full" data-account>${Texto('account')}</button>
        </div>`, 'success');
}

async function EditReservation(id) {
    let lista;
    try {
        lista = await reservaServicio.Listar(user);
    }
    catch (error) {
        Toast(error.message);
        return;
    }

    const r = lista.find(x => String(x.id) === String(id) && x.status !== 'Cancelada');
    if (!r)
        return;

    OpenModal(`<form class="modal-form" id="editForm">
        <h3>${Traducir('Modificar reserva', 'Edit reservation', '예약 변경')}</h3>
        <input type="hidden" name="branch" value="${r.branch}">
        <p>${Escapar(branches[r.branch]?.name || '')}</p>
        <label>${Texto('date')}<input name="date" type="date" min="${Today()}" value="${Escapar(r.date)}" required>
        </label>
        <label>${Texto('time')}<input name="time" type="time" value="${Escapar(r.time)}" required>
        </label>
        <label>${Texto('guests')}<input name="guests" type="number" min="1" max="${branches[r.branch]?.max || 20}" value="${r.guests}" required>
        </label>
        <input type="hidden" name="meal" value="${Escapar(r.meal)}">
        <label>${Texto('allergies')}<textarea name="allergies" maxlength="255">${Escapar(r.allergies)}</textarea>
        </label>
        <button class="button full">${Traducir('Guardar cambios', 'Save changes', '변경 저장')}</button>
        </form>`, 'edit');

    $('#editForm').onsubmit = async e => {
        e.preventDefault();
        const updated = ReadReservation(e.currentTarget);
        if (!ValidateReservation(updated))
            return Toast('Datos inválidos');
        try {
            await reservaServicio.Modificar(id, updated, user, Today());
        }
        catch (error) {
            Toast(error.message);
        }
    };
}
