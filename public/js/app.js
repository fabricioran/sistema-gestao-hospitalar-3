document.addEventListener('DOMContentLoaded', () => {
    const search = document.querySelector('#buscaAgendamento');
    if (search) {
        search.addEventListener('input', () => {
            const term = search.value.trim().toLowerCase();
            document.querySelectorAll('table tbody tr').forEach((row) => {
                row.style.display = term
                    ? (row.textContent.toLowerCase().includes(term) ? '' : 'none')
                    : '';
            });
        });
    }

    const phone = document.querySelector('#telefone');
    if (phone) {
        phone.addEventListener('input', () => {
            let value = phone.value.replace(/\D/g, '').slice(0, 11);
            value = value.replace(/^(\d{2})(\d)/, '($1) $2');
            value = value.replace(/(\d{5})(\d)/, '$1-$2');
            phone.value = value;
        });
    }

    const cpf = document.querySelector('#cpf');
    if (cpf) {
        cpf.addEventListener('input', () => {
            cpf.value = cpf.value.replace(/\D/g, '').replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d{1,2})$/, '$1-$2').slice(0, 14);
        });
    }

    const appointmentSearch = document.getElementById('buscaAgendamento');
    const searchStatus = document.getElementById('statusBusca');
    if (appointmentSearch && searchStatus) {
        appointmentSearch.addEventListener('input', () => {
            const term = appointmentSearch.value.trim();
            const rows = Array.from(document.querySelectorAll('table tbody tr'))
                .filter((row) => !row.classList.contains('empty-row'));
            const visibleCount = rows.filter((row) => row.style.display !== 'none').length;
            searchStatus.textContent = term
                ? `${visibleCount} ${visibleCount === 1 ? 'agendamento encontrado' : 'agendamentos encontrados'}.`
                : '';
        });
    }
});
