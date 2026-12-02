document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.edit-agendamento-form').forEach((editForm) => {
        editForm.addEventListener('submit', () => {
            const botao = editForm.querySelector('button[type="submit"]');
            if (botao) {
                botao.disabled = true;
                botao.textContent = '...';
            }
        });
    });

    const form = document.getElementById('formPaciente');
    const cpf = document.getElementById('cpf');
    const telefone = document.getElementById('telefone');

    if (cpf) {
        cpf.addEventListener('input', () => {
            let valor = cpf.value.replace(/\D/g, '').slice(0, 11);
            valor = valor.replace(/(\d{3})(\d)/, '$1.$2');
            valor = valor.replace(/(\d{3})(\d)/, '$1.$2');
            valor = valor.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
            cpf.value = valor;
        });
    }

    if (telefone) {
        telefone.addEventListener('input', () => {
            let valor = telefone.value.replace(/\D/g, '').slice(0, 11);
            valor = valor.replace(/^(\d{2})(\d)/, '($1) $2');
            valor = valor.length > 13
                ? valor.replace(/(\d{5})(\d{4})$/, '$1-$2')
                : valor.replace(/(\d{4})(\d{4})$/, '$1-$2');
            telefone.value = valor;
        });
    }

    function cpfValido(valor) {
        const limpa = valor.replace(/\D/g, '');
        if (limpa.length !== 11 || /^(\d)\1{10}$/.test(limpa)) return false;
        const calcular = (base) => {
            let soma = 0;
            for (let i = 0; i < base; i++) soma += Number(limpa[i]) * (base + 1 - i);
            const resto = (soma * 10) % 11;
            return resto === 10 ? 0 : resto;
        };
        return calcular(9) === Number(limpa[9]) && calcular(10) === Number(limpa[10]);
    }

    function exibirErro(input, mensagem) {
        if (!input) return;
        input.classList.add('input-error');
        input.setAttribute('aria-invalid', 'true');
        const erro = document.getElementById(`err-${input.id}`);
        if (erro) erro.textContent = mensagem;
    }

    function limparErros() {
        form?.querySelectorAll('.input-error').forEach((input) => {
            input.classList.remove('input-error');
            input.removeAttribute('aria-invalid');
        });
        form?.querySelectorAll('.error-msg').forEach((erro) => erro.textContent = '');
    }

    if (form) {
        form.addEventListener('submit', (event) => {
            limparErros();
            let valido = true;
            let primeiroCampo = null;

            const camposObrigatorios = [
                ['nome', 'Digite o nome completo.'],
                ['especialidade', 'Selecione a especialidade.'],
                ['data', 'Selecione a data.'],
                ['hora', 'Selecione o horário.'],
            ];

            camposObrigatorios.forEach(([id, mensagem]) => {
                const input = document.getElementById(id);
                if (input && !input.value.trim()) {
                    exibirErro(input, mensagem);
                    valido = false;
                    primeiroCampo ||= input;
                }
            });

            if (cpf && !cpfValido(cpf.value)) {
                exibirErro(cpf, 'Informe um CPF válido.');
                valido = false;
                primeiroCampo ||= cpf;
            }

            const email = document.getElementById('email');
            if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
                exibirErro(email, 'Informe um e-mail válido.');
                valido = false;
                primeiroCampo ||= email;
            }

            if (!valido) {
                event.preventDefault();
                primeiroCampo?.focus();
            } else {
                const botao = form.querySelector('button[type="submit"]');
                if (botao) {
                    botao.disabled = true;
                    botao.textContent = 'Salvando...';
                }
            }
        });
    }

});
