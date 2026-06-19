document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('formCadastro');
    const inputCpf = document.getElementById('cpf');
    const inputNascimento = document.getElementById('nascimento');
    const inputCelular = document.getElementById('celular');

    // Máscara para o CPF (000.000.000-00)
    inputCpf.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');
        value = value.replace(/(\d{3})(\d)/, '$1.$2');
        value = value.replace(/(\d{3})(\d)/, '$1.$2');
        value = value.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
        e.target.value = value;
    });

    // Máscara para Data de Nascimento (DD/MM/AAAA)
    inputNascimento.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');
        value = value.replace(/(\d{2})(\d)/, '$1/$2');
        value = value.replace(/(\d{2})(\d)/, '$1/$2');
        e.target.value = value;
    });

    // Máscara para Celular ((00) 00000-0000)
    inputCelular.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');
        value = value.replace(/^(\d{2})(\d)/g, '($1) $2');
        value = value.replace(/(\d{5})(\d)/, '$1-$2');
        e.target.value = value;
    });

    // Intercepta o envio do formulário para validação simples
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Verifica se os campos HTML obrigatórios estão preenchidos
        if (!form.checkValidity()) {
            alert('Por favor, preencha todos os campos obrigatórios corretamente.');
            return;
        }

        // Se passar na validação, simula o envio correto
        alert('Cadastro realizado com sucesso! Avançando para o próximo passo.');
        form.reset();
    });
});
