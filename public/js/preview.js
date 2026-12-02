document.addEventListener('submit', (event) => {
    const form = event.target;
    if (!(form instanceof HTMLFormElement) || !form.hasAttribute('data-preview-form')) return;

    event.preventDefault();
    event.stopPropagation();
    window.alert('Esta é uma pré-visualização estática. Os dados não são enviados nem salvos.');
}, true);
