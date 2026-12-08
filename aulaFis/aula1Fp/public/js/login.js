document.querySelector(".card").addEventListener("submit", async (e) => {
  e.preventDefault();

  const btn = document.querySelector("#btnCD");
  const dados = {
    nome: document.querySelector("#nome").value.trim(),
    email: document.querySelector("#email").value.trim(),
    senha: document.querySelector("#senha").value,
    isAdmin: false,
  };

  btn.disabled = true;
  //evita que o usuario click mais que uma vez para evitar que faça mais de um cadastro >:)

  try {
    const res = await fetch("http://localhost:3000/api/usuarios/cadastrar", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dados),
    });

    const texto = await res.text();
    let data = {};
    try {
      data = JSON.parse(texto);
    } catch {
      data = { mensagem: texto };
    }

    if (!res.ok) {
        //o res da a resposta do fetch que diz se http que deu certo no status 
      alert(data.info || data.mensagem || data || "Erro ao cadastrar");
      return;
    }

    localStorage.setItem("usuario", JSON.stringify(data));
    alert("Cadastrado com sucesso!");
    e.target.reset();
  } catch (erro) {
    console.error("Detalhe do erro:", erro);
    alert("Erro: " + erro.message);
  } finally {
    btn.disabled = false;
  }
});

//target limpa todos os campo 
//btn disabled = false é reativa bo boton para que o usuario posa utilizar denovo

//essa parte foi feito com muita ia ent bota que o login n foi feito + eu tinha que tentar e comprender ele XD
