document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('formLogin');
    const emailInput = document.getElementById('email');
    const senhaInput = document.getElementById('senha');
    if (!form || !emailInput || !senhaInput) return;

    const validarEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    const validarSenha = (senha) => senha.trim().length >= 8;

    function limparErros() {
        [emailInput, senhaInput].forEach((input) => {
            input.classList.remove('input-error');
            input.removeAttribute('aria-invalid');
            input.removeAttribute('aria-describedby');
        });
        document.querySelectorAll('.error-msg').forEach((element) => element.remove());
    }

    function exibirErro(input, mensagem) {
        input.classList.add('input-error');
        const erro = document.createElement('span');
        erro.id = `${input.id}-error`;
        erro.className = 'error-msg';
        erro.setAttribute('role', 'alert');
        erro.textContent = mensagem;
        input.setAttribute('aria-invalid', 'true');
        input.setAttribute('aria-describedby', erro.id);
        input.insertAdjacentElement('afterend', erro);
    }

    form.addEventListener('submit', (event) => {
        limparErros();
        let valido = true;
        let primeiroCampo = null;

        if (!validarEmail(emailInput.value)) {
            exibirErro(emailInput, 'Insira um e-mail válido.');
            valido = false;
            primeiroCampo = primeiroCampo || emailInput;
        }

        if (!validarSenha(senhaInput.value)) {
            exibirErro(senhaInput, 'A senha precisa ter no mínimo 8 caracteres.');
            valido = false;
            primeiroCampo = primeiroCampo || senhaInput;
        }

        if (!valido) {
            event.preventDefault();
            primeiroCampo?.focus();
        } else {
            const botao = form.querySelector('button[type="submit"]');
            if (botao) {
                botao.disabled = true;
                botao.textContent = 'Entrando...';
            }
        }
    });
});