const campoEmail = document.getElementById('email');
const campoSenha = document.getElementById('senha');
const campoConfirmSenha = document.getElementById('confirmsenha');
const button = document.getElementById('botao');
const validacao = document.getElementById('mensagem-erro')

function confirmarCampos() {

    if (campoEmail.value === '' || campoSenha.value === '' || campoConfirmSenha.value === '') {
        validacao.textContent = "Preencha todos os campos!";
        validacao.style.color = "red";
    }

    else if (campoSenha.value !== campoConfirmSenha.value) {
        validacao.textContent = "As senhas não conferem!";
        validacao.style.color = "red";
    }

    else {

         validacao.textContent = "Enviando dados...";
        validacao.style.color = "blue";
     
    const usuario = {
        email: campoEmail.value,
        senha: campoSenha.value
    };

fetch('http://localhost:3000/cadastro', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(usuario)
})
.then(async res => {
    const dados = await res.json();
    
    if (!res.ok) {
       
        validacao.textContent = dados.mensagem;
        validacao.style.color = "red";
    } else {
       
        validacao.textContent = dados.mensagem;
        validacao.style.color = "green";
    }
})
.catch(err => {
    validacao.textContent = "Erro de conexão";
});


}

    }


button.addEventListener('click', (e) => {
    e.preventDefault();
    confirmarCampos();
});



