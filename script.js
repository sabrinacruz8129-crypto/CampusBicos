// Navegação entre seções
function irPara(secao) {
    // Esconde todas as seções
    const sections = document.querySelectorAll('.section');
    sections.forEach(s => s.classList.remove('active'));

    // Mostra a seção selecionada
    document.getElementById(secao).classList.add('active');
    window.scrollTo(0, 0);
}

// Função para cadastrar
function cadastrar() {
    let usuario = document.getElementById("novoUsuario").value;
    let senha = document.getElementById("novaSenha").value;

    if (!usuario || !senha) {
        alert("Por favor, preencha todos os campos!");
        return;
    }

    localStorage.setItem("usuario", usuario);
    localStorage.setItem("senha", senha);

    alert("Conta criada com sucesso!");
    document.getElementById("novoUsuario").value = "";
    document.getElementById("novaSenha").value = "";
    irPara('login');
}

// Função para fazer login
function login() {
    let usuario = document.getElementById("usuario").value;
    let senha = document.getElementById("senha").value;

    let usuarioSalvo = localStorage.getItem("usuario");
    let senhaSalva = localStorage.getItem("senha");

    if (usuario === usuarioSalvo && senha === senhaSalva) {
        localStorage.setItem("logado", "true");
        localStorage.setItem("usuarioLogado", usuario);
        alert("Login realizado com sucesso!");
        document.getElementById("usuario").value = "";
        document.getElementById("senha").value = "";
        atualizarNavegacao();
        irPara('vagas');
    } else {
        alert("Usuário ou senha incorretos!");
    }
}

// Função para candidatar
function candidatar(vaga) {
    if (localStorage.getItem("logado") !== "true") {
        alert("Você precisa fazer login primeiro!");
        irPara('login');
        return;
    }

    alert("Candidatura enviada para: " + vaga);
}

// Função para sair (logout)
function sair() {
    localStorage.removeItem("logado");
    localStorage.removeItem("usuarioLogado");
    alert("Logout realizado com sucesso!");
    atualizarNavegacao();
    irPara('home');
}

// Atualizar navegação baseado em login
function atualizarNavegacao() {
    const linkLogin = document.getElementById('linkLogin');
    const logado = localStorage.getItem("logado") === "true";

    if (logado) {
        const usuario = localStorage.getItem("usuarioLogado");
        linkLogin.textContent = `Olá, ${usuario}`;
        linkLogin.onclick = sair;
    } else {
        linkLogin.textContent = "Login";
        linkLogin.onclick = () => irPara('login');
    }
}

// Verificar login ao carregar a página
window.addEventListener('load', function() {
    atualizarNavegacao();
    
    // Se está logado mas tenta acessar home, redireciona para vagas
    if (localStorage.getItem("logado") === "true") {
        irPara('vagas');
    } else {
        irPara('home');
    }
});