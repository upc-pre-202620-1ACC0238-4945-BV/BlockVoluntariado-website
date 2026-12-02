document.addEventListener('DOMContentLoaded', () => {
    const year = document.getElementById('currentYear');

    if (year) {
        year.textContent = new Date().getFullYear();
    }

    console.info('BlockVoluntariado Landing Page cargada.');
});

// Ventana de descarga de aplicaciones
document.addEventListener('DOMContentLoaded', () => {
    const dialog = document.querySelector(
        '#downloadDialog[data-download-modal]'
    );

    if (!dialog) return;

    let trigger = null;

    document.querySelectorAll('[data-open-download]').forEach(button => {
        button.addEventListener('click', event => {
            event.preventDefault();
            trigger = button;

            if (!dialog.open) {
                dialog.showModal();
            }
        });
    });

    // Cerrar al presionar fuera de la ventana
    dialog.addEventListener('click', event => {
        if (event.target !== dialog) return;

        const rect = dialog.getBoundingClientRect();

        if (
            event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom
        ) {
            dialog.close();
        }
    });

    dialog.addEventListener('close', () => {
        if (trigger && trigger.getClientRects().length) {
            trigger.focus();
        } else {
            document.getElementById('menuBtn')?.focus();
        }
    });
});