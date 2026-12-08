const API_URL = '/api/usuarios';

const form = document.querySelector('form');
const nome = document.getElementById('nome');
const email = document.getElementById('email');
const senha = document.getElementById('senha');

form.addEventListener('submit', async (evento) => {
    evento.preventDefault();

    const dados = {
        nome: nome.value.trim(),
        email: email.value.trim(),
        senha: senha.value,
        isadmin: false
    };

    try {
        const resposta = await fetch('http://localhost:3000/api/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(dados)
        });

        const resultado = await resposta.json();
        if (!resposta.ok) throw new Error(resultado.mensagem || 'Erro ao enviar dados');
    } catch (erro) {
        console.error(erro.message);
    }
});