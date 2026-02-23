//função do FPS
window.onload = function () {
  this.setInterval(principal, 1000 / 30);
};

function desenhar() {
  //campo
  areaDesenho.fillStyle = "#FF7F7F";
  areaDesenho.fillRect(0, 0, larguraCampo, alturaCampo);

  //linha
  areaDesenho.fillStyle = "#000000ff";
  areaDesenho.fillRect(
    larguraCampo / 2 - espessuraRede / 2,
    0,
    espessuraRede,
    alturaCampo
  );

  //bola
  areaDesenho.fillRect(
    posicaoBolaX - diametroBola / 2,
    posicaoBolaY - diametroBola / 2,
    diametroBola,
    diametroBola
  );
  posicaoBolaX += velocidadeX;
  posicaoBolaY += velocidadeY;

  //Raquete 1
  areaDesenho.fillRect(0, posicaoJogador1, espessuraRaquete, alturaRaquete);

  //Raquete 2
  areaDesenho.fillRect(
    larguraCampo - espessuraRaquete,
    posicaoJogador2,
    espessuraRaquete,
    alturaRaquete
  );
  //pontuação
  areaDesenho.fillText("Jogador 1: " + pontuacaoJogador1 + " pontos", 100, 100);
  areaDesenho.fillText(
    "Jogador 1: " + pontuacaoJogador2 + " pontos",
    larguraCampo - 200,
    100
  );
}

function principal() {
  desenhar();
  calcular();
}

const folhaDesenho = document.getElementById("folha");
const areaDesenho = folhaDesenho.getContext("2d");

const larguraCampo = 600;
const alturaCampo = 500;
const espessuraRede = 5;

let diametroBola = 10;

let velocidadeX = (velocidadeY = 5);
let posicaoBolaX = (posicaoBolaY = 10);

let posicaoJogador1 = (posicaoJogador2 = 40);
let espessuraRaquete = 5;
let alturaRaquete = 50;
let efeitoRaquete = 0.4;
let velocidadeJogador2 = 5;
let diferencaY;

let pontuacaoJogador1 = (pontuacaoJogador2 = 0);

folhaDesenho.addEventListener("mousemove", function (e) {
  posicaoJogador1 = e.clientY - alturaRaquete / 2;
});

function calcular() {
  //Lateral superior
  if (posicaoBolaY < 0 && velocidadeY < 0) {
    velocidadeY *= -1;
  }
  //lateral inferior
  if (posicaoBolaY > alturaCampo && velocidadeY > 0) {
    velocidadeY *= -1;
  }

  //colisão na raquete e pontuação: jogador 1
  if (posicaoBolaX < 0) {
    if (
      posicaoBolaY > posicaoJogador1 &&
      posicaoBolaY < posicaoJogador1 + alturaRaquete
    ) {
      //Rebater a bola
      velocidadeX *= -1;
      diferencaY = posicaoBolaY - (posicaoJogador1 + alturaRaquete / 2);
      velocidadeY = diferencaY * efeitoRaquete;
    } else {
      //somar pontos: jogador 2
      pontuacaoJogador2++;
      //colocar a bola no centro
      recomeçar();
    }
  }
  //colisão na raquete e pontuação: jogador 2
  if (posicaoBolaX > larguraCampo) {
    //rebater a bola
    if (
      posicaoBolaY > posicaoJogador2 &&
      posicaoBolaY < posicaoJogador2 + alturaRaquete
    ) {
      velocidadeX *= -1;
      diferencaY = posicaoBolaY - (posicaoJogador2 + alturaRaquete / 2);
      velocidadeY = diferencaY * efeitoRaquete;
    } else {
      //somar pontos: jogador 1
      pontuacaoJogador1++;

      //colocar a bola no centro
      recomeçar();
    }
  }

  //Atualiza a posição do jogador 2
  if (posicaoJogador2 + alturaRaquete / 2 < posicaoBolaY) {
    posicaoJogador2 += velocidadeJogador2;
  } else {
    posicaoJogador2 -= velocidadeJogador2;
  }
}
function recomeçar() {
  posicaoJogador2 -= velocidadeJogador2;
  posicaoBolaX = larguraCampo / 2;
  posicaoBolaY = alturaCampo / 2;
  velocidadeX *= -1;
  velocidadeY = 3;
}
