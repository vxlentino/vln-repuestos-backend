const form = document.getElementById('editar-form');
const errorBox = document.getElementById('form-error');
const productId = form.dataset.id;

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    errorBox.classList.add('hidden');

    const data = {
        nombre: document.getElementById('nombre').value.trim(),
        categoria: document.getElementById('categoria').value,
        precio: Number(document.getElementById('precio').value),
        imagen: document.getElementById('imagen').value.trim()
    };

    try {
        const res = await fetch(`/api/products/${productId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        const result = await res.json();
        if (!res.ok) {
            errorBox.textContent = result.message || 'Error al actualizar el producto';
            errorBox.classList.remove('hidden');
            return;
        }

        window.location.href = '/dashboard';
    } catch (error) {
        errorBox.textContent = 'Error de conexión con el servidor';
        errorBox.classList.remove('hidden');
    }
});