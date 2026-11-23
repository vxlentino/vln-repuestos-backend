const modal = document.getElementById('confirm-modal');
const modalTitle = document.getElementById('modal-title');
const modalText = document.getElementById('modal-text');
const btnCancel = document.getElementById('modal-cancel');
const btnConfirm = document.getElementById('modal-confirm');

let pendingId = null;
let pendingAction = null;

document.querySelectorAll('.btn-toggle-status').forEach(btn => {
    btn.addEventListener('click', () => {
        pendingId = btn.dataset.id;
        pendingAction = btn.dataset.action;
        const nombre = btn.dataset.nombre;

        if (pendingAction === 'desactivar') {
            modalTitle.textContent = 'Desactivar producto';
            modalText.textContent = `¿Estás seguro de desactivar "${nombre}"? Dejará de mostrarse en el tótem.`;
        } else {
            modalTitle.textContent = 'Reactivar producto';
            modalText.textContent = `¿Estás seguro de reactivar "${nombre}"? Volverá a mostrarse en el tótem.`;
        }

        modal.classList.remove('hidden');
    });
});

btnCancel.addEventListener('click', () => {
    modal.classList.add('hidden');
    pendingId = null;
    pendingAction = null;
});

btnConfirm.addEventListener('click', async () => {
    if (!pendingId || !pendingAction) return;

    const url = pendingAction === 'desactivar'
        ? `/api/products/${pendingId}`
        : `/api/products/${pendingId}/activate`;
    const method = pendingAction === 'desactivar' ? 'DELETE' : 'PATCH';

    try {
        const res = await fetch(url, { method });
        if (res.ok) {
            window.location.reload();
        } else {
            alert('No se pudo actualizar el estado del producto.');
        }
    } catch (error) {
        alert('Error de conexión con el servidor.');
    }
});