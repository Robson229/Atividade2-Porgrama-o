function mostrarAlerta(mensagem, tipo = 'sucesso') {
    const alerta = document.getElementById('alerta');
    const texto = document.getElementById('alerta-texto');

    alerta.className = `alerta ${tipo}`;
    texto.textContent = mensagem;
    alerta.style.display = 'block';

    setTimeout(() => {
        alerta.style.display = 'none';
    }, 3000);
}


function mostrarToast(mensagem) {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.classList.add('toast');
    toast.textContent = mensagem;
    container.appendChild(toast);

    setTimeout(() => toast.classList.add('show'), 10);
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 400);
    }, 3000);
}


const modal = document.getElementById('modal');
const fechar = document.querySelector('.fechar');
const confirmar = document.getElementById('confirmar');
const cancelar = document.getElementById('cancelar');

function abrirModal() {
    modal.style.display = 'flex';
}
function fecharModal() {
    modal.style.display = 'none';
}


fechar.addEventListener('click', fecharModal);
cancelar.addEventListener('click', fecharModal);
confirmar.addEventListener('click', () => {
    mostrarToast('Cadastro enviado com sucesso!');
    mostrarAlerta('Cadastro enviado com sucesso!', 'sucesso');
    fecharModal();
    document.querySelector('form').reset();
});


const form = document.querySelector('form');
form.addEventListener('submit', (e) => {
    e.preventDefault();
    abrirModal();
});
