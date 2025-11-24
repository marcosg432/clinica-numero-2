// ===== FORMULÁRIO DE AGENDAMENTO =====

// Máscaras de input
document.addEventListener('DOMContentLoaded', function() {
    // Máscara para CPF
    const cpfInput = document.getElementById('cpf');
    if (cpfInput) {
        cpfInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length <= 11) {
                value = value.replace(/(\d{3})(\d)/, '$1.$2');
                value = value.replace(/(\d{3})(\d)/, '$1.$2');
                value = value.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
                e.target.value = value;
            }
        });
    }

    // Máscara para telefone
    const telefoneInput = document.getElementById('telefone');
    if (telefoneInput) {
        telefoneInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length <= 11) {
                if (value.length <= 10) {
                    value = value.replace(/(\d{2})(\d)/, '($1) $2');
                    value = value.replace(/(\d{4})(\d)/, '$1-$2');
                } else {
                    value = value.replace(/(\d{2})(\d)/, '($1) $2');
                    value = value.replace(/(\d{5})(\d)/, '$1-$2');
                }
                e.target.value = value;
            }
        });
    }

    // Data mínima para agendamento (hoje)
    const dataInput = document.getElementById('preferenciaData');
    if (dataInput) {
        const hoje = new Date().toISOString().split('T')[0];
        dataInput.setAttribute('min', hoje);
    }

    // Mostrar campo "outro tratamento" quando selecionado
    const tratamentoSelect = document.getElementById('tratamento');
    const outroTratamentoGroup = document.getElementById('outroTratamentoGroup');
    
    if (tratamentoSelect && outroTratamentoGroup) {
        tratamentoSelect.addEventListener('change', function() {
            if (this.value === 'outro') {
                outroTratamentoGroup.style.display = 'block';
                document.getElementById('outroTratamento').setAttribute('required', 'required');
            } else {
                outroTratamentoGroup.style.display = 'none';
                document.getElementById('outroTratamento').removeAttribute('required');
            }
        });
    }

    // Submissão do formulário
    const form = document.getElementById('appointmentForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Validação adicional
            if (!form.checkValidity()) {
                form.reportValidity();
                return;
            }

            // Coletar dados do formulário
            const formData = new FormData(form);
            const dados = {};
            formData.forEach((value, key) => {
                dados[key] = value;
            });

            // Simular envio (aqui você integraria com um backend)
            console.log('Dados do agendamento:', dados);

            // Mostrar mensagem de sucesso
            showSuccessMessage();
            
            // Limpar formulário
            form.reset();
        });
    }
});

function showSuccessMessage() {
    // Criar mensagem de sucesso
    const messageDiv = document.createElement('div');
    messageDiv.className = 'success-message';
    messageDiv.innerHTML = `
        <div class="success-content">
            <i class="fas fa-check-circle"></i>
            <h3>Solicitação Enviada com Sucesso!</h3>
            <p>Recebemos sua solicitação de agendamento. Nossa equipe entrará em contato em breve para confirmar a data e horário da sua consulta.</p>
            <button onclick="this.parentElement.parentElement.remove()" class="btn-primary">Fechar</button>
        </div>
    `;
    
    document.body.appendChild(messageDiv);
    
    // Remover após 5 segundos
    setTimeout(() => {
        if (messageDiv.parentElement) {
            messageDiv.remove();
        }
    }, 5000);
}

