const overlay = document.createElement("div");
overlay.classList.add("overlay");
document.body.appendChild(overlay);

function adicionarJogador() {
  let nome = document.getElementById("nome").value;
  let numero = document.getElementById("numero").value;
  let idade = document.getElementById("idade").value;
  let altura = document.getElementById("altura").value;
  let posicao = document.getElementById("posicao").value;
  let nacionalidade = document.getElementById("nacionalidade").value;
  let imagem = document.getElementById("imagem").value;

  if (nome == "" || numero == "" || idade == "" || altura == "" || posicao == "" || nacionalidade == "" || imagem == "") {
    alert("Preencha todos os campos !");
    return;
  }

  let container = document.getElementById("containerJogadores");

  let novoCard = document.createElement("div");
  novoCard.classList.add("card");

  novoCard.innerHTML = `
    <img class="imgJogador" src="${imagem}" alt="jogador">
    <h2 class="nome">Nome:${nome}</h2>
    <p class="numero">Número:${numero}</p>
    <p class="idade">Idade:${idade}</p>
    <p class="altura">Altura:${altura}</p>
    <p class="posicao">Posição:${posicao}</p>
    <p class="nacionalidade">Nacionalidade:${nacionalidade}</p>

    <div class="info-extra">
      <p>-Jogador criado pelo usuário-</p>
    </div>
  `;

  container.appendChild(novoCard);

  ativarCard(novoCard);
}
   function ativarCard(card) {
  card.addEventListener("click", () => {

    // remove de todas
    document.querySelectorAll(".card").forEach(c => {
      c.classList.remove("ativa");
    });

    // ativa clicada
    card.classList.add("ativa");
    overlay.classList.add("ativo");

    // blur no fundo
  
  });
} 
document.querySelectorAll(".card").forEach(card => {
  ativarCard(card);

  // adiciona info extra (se não tiver)
  if (!card.querySelector(".info-extra")) {
    const extra = document.createElement("div");
    extra.classList.add("info-extra");
    extra.innerHTML = "<p>Informações extras do jogador ⭐</p>";
    card.appendChild(extra);
  }
});
overlay.addEventListener("click", () => {
  document.querySelectorAll(".card").forEach(c => {
    c.classList.remove("ativa");
  });

  overlay.classList.remove("ativo");
  document.getElementById("containerJogadores").classList.remove("blur");
});
// lista de imagens
const uniformes = [
  "Uni1-removebg-preview.png",
  "Uni2-removebg-preview.png",
  "Uni3-removebg-preview.png",
  "Uni4-removebg-preview.png"
];

let indiceAtual = 0;

function mostrarUniformes() {
  document.getElementById("containerJogadores").style.display = "none";
  document.querySelector(".formulario").style.display = "none";
  document.getElementById("uniformesSection").style.display = "block";
}

function proximoUniforme() {
  indiceAtual++;

  if (indiceAtual >= uniformes.length) {
    indiceAtual = 0;
  }

  document.getElementById("imgUniforme").src = uniformes[indiceAtual];
}

function voltarUniforme() {
  indiceAtual--;

  if (indiceAtual < 0) {
    indiceAtual = uniformes.length - 1;
  }

  document.getElementById("imgUniforme").src = uniformes[indiceAtual];
}
function voltarJogadores() {
  document.getElementById("uniformesSection").style.display = "none";

  document.getElementById("containerJogadores").style.display = "flex";
  document.querySelector(".formulario").style.display = "block";
}
function irHome() {
  // esconde uniformes
  document.getElementById("uniformesSection").style.display = "none";

  // mostra jogadores
  document.getElementById("containerJogadores").style.display = "flex";

  // mostra formulário
  document.querySelector(".formulario").style.display = "block";

  // garante que overlay feche se estiver aberto
  if (typeof overlay !== "undefined") {
    overlay.classList.remove("ativo");
  }

  // remove destaque de qualquer carta aberta
  document.querySelectorAll(".card").forEach(c => {
    c.classList.remove("ativa");
  });

  // remove blur
  document.getElementById("containerJogadores").classList.remove("blur");
}
function abrirModal() {
    document.getElementById("modal-jogadores").style.display = "flex";
}

function fecharModal() {
    event.preventDefault(); // impede o comportamento do href
    document.getElementById("modal-jogadores").style.display = "none";
}

window.onclick = function(event) {
    const modal = document.getElementById("modal-jogadores");
    if (event.target === modal) {
        modal.style.display = "none";
    }
}
