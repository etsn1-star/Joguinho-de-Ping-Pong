const folhaDesenho = document.getElementById("folha");
const areaDesenho = folhaDesenho.getContext("2d");

const larguraCampo = 600;
const alturaCampo = 500;
const espessuraRede = 5;

let diametroBola = 10;

let velocidadeX = (velocidadeY = 5);
let posicaoBolaX = (posicaoBolaY = 10);

let posicaoJogador1 = (posicaoJogador2 = 40);
let espessuraRaquete1 = 5;
let espessuraRaquete2 = 5;
let alturaRaqueteJogador1 = (alturaRaqueteJogador2 = 50);
let efeitoRaquete1 = 0.4;
let efeitoRaquete2 = 0.4;
let velocidadeJogador2 = 5; //mudança breve
let diferencaY;
let jogador1 = (jogador2 = 0);

let permissaoDesenho = [];

//variaveis da probabilidade e eventos
let posicaoEventoX = (posicaoEventoY = 10);
const diametroEvento = 10;
let velocidadeEventoX = (velocidadeEventoY = 2);
let contarTF;

let pontuacaoJogador1 = (pontuacaoJogador2 = 0);

let ligar = [];

let eventosPosicao = [
  { x: 10, y: 10 },
  { x: 10, y: 10 },
  { x: 10, y: 10 },
];
let temporizador = [
  { contarSegundos: 0 },
  { contarSegundos: 0 },
  { contarSegundos: 0 },
  { contarSegundos: 0 },
  { contarSegundos: 0 },
  { contarSegundos: 0 },
];

let amostra = [
  { porcentagem: 0.15, numeroEvento: 1 },
  { porcentagem: 0.99, numeroEvento: 2 },
  { porcentagem: 0.1, numeroEvento: 3 },
];

folhaDesenho.addEventListener("mousemove", function (e) {
  posicaoJogador1 = e.clientY - alturaRaqueteJogador1 / 2;
});

//função do FPS
window.onload = function () {
  this.setInterval(principal, 1000 / 30);
  //função do intervalo de probabilidade
  this.setInterval(aleatorio, 10000);
};

//função de probabilidade
function probabilidade(percentualArray, teste) {
  let chance = Math.random();
  console.log(chance);
  console.log(
    eventosPosicao[percentualArray].x +
      " e " +
      eventosPosicao[percentualArray].y +
      "evento" +
      teste,
  );
  if (chance < amostra[percentualArray].porcentagem) {
    ligar[percentualArray] = amostra[percentualArray].numeroEvento;
    permissaoDesenho[percentualArray] = true;
  }
}
function afetarBola(
  escolherEfeito,
  escolherJogador,
  diametroBolaEv,
  velocidadeXEv,
  velocidadeYEv,
  espessuraRaqueteEv,
  efeitoRaqueteEv,
  alturaRaqueteEv,
) {
  switch (escolherEfeito) {
    case 1:
      if (escolherJogador == jogador1) {
        efeitoRaquete1 = efeitoRaqueteEv;
      } else if (jogador2 == 2) {
        efeitoRaquete2 = efeitoRaqueteEv;
      }
      break;
    case 2:
      if (escolherJogador == jogador1) {
        espessuraRaquete1 = espessuraRaqueteEv;
      } else if (jogador2 == 2) {
        espessuraRaquete2 = espessuraRaqueteEv;
      }
      break;
    case 3:
      console.log("Entrei no switch");
      if (jogador1 == 1) {
        alturaRaqueteJogador1 = alturaRaqueteEv;
        console.log("mudei a altura da raquete");
      } else if (jogador2 == 2) {
        alturaRaqueteJogador2 = alturaRaqueteEv;
      }
      break;
    case 4:
      velocidadeY = velocidadeYEv;
      break;
    case 5:
      velocidadeX = velocidadeXEv;
      break;
    case 6:
      diametroBola = diametroBolaEv;
      break;
  }
}
function desafetarBola(
  escolherEfeito,
  escolherJogador,
  velocidade1,
  velocidade2,
) {
  switch (escolherEfeito) {
    case 1:
      if (escolherJogador == jogador1) {
        ((efeitoRaquete1 = 0), 4);
      } else if (jogador2 == 2) {
        ((efeitoRaquete2 = 0), 4);
      }
      break;
    case 2:
      if (escolherJogador == jogador1) {
        espessuraRaquete1 = 5;
      } else if (jogador2 == 2) {
        espessuraRaquete2 = 5;
      }
      break;
    case 3:
      if (jogador1 == 1) {
        alturaRaqueteJogador1 = 50;
      } else if (jogador2 == 2) {
        alturaRaqueteJogador2 = 50;
      }
      break;
    case 4:
      if ((velocidadeY = +velocidadeY)) {
        velocidadeY = velocidade2;
      } else {
        velocidadeY = -velocidade2;
      }
      break;
    case 5:
      if ((velocidadeX = +velocidadeX)) {
        velocidadeX = velocidade1;
      } else {
        velocidadeX = -velocidade1;
      }
      break;
    case 6:
      diametroBola = 10;
      break;
  }
}

//função dos eventos
//LEMBRE-SE DE COLOCAR OUTRAS VÁRIAVEIS ALÉM DA ALTURA DA RAQUETE
function eventos(
  tempoArray1,
  tempoArray2,
  escolherEfeito,
  cor,
  array,
  array1,
  array2,
  tempoLimite,
  numeroEvento,
  diametroBolaEv,
  velocidadeXEv,
  velocidadeYEv,
  espessuraRaqueteEv,
  efeitoRaqueteEv,
  alturaRaqueteEv,
) {
  let velocidade1 = velocidadeX;
  let velocidade2 = velocidadeY;
  let condicao = false;

  for (let i = 0; i < ligar.length; i++) {
    if (ligar[i] == numeroEvento) {
      condicao = true;
    }
  }

  if (condicao == true && posicaoBolaX < eventosPosicao[array].y) {
    if (posicaoJogador2 + alturaRaqueteJogador2 / 2 < eventosPosicao[array].y) {
      posicaoJogador2 += velocidadeJogador2;
    } else {
      posicaoJogador2 -= velocidadeJogador2;
    }
  }
  if (
    (condicao == true && permissaoDesenho[array1] == true) ||
    (condicao == true && permissaoDesenho[array2] == true)
  ) {
    desenharEvento(array, cor);
  }
  //colisão com a laterial inferior e superior
  if (eventosPosicao[array].y > alturaCampo || eventosPosicao[array].y < 0) {
    velocidadeEventoY *= -1;
  }

  //colisão com o lado direito
  if (
    eventosPosicao[array].x > larguraCampo &&
    !(
      eventosPosicao[array].y > posicaoJogador2 &&
      eventosPosicao[array].y < posicaoJogador2 + alturaRaqueteJogador2
    )
  ) {
    velocidadeEventoX *= -1;
  } else if (
    eventosPosicao[array].x >= larguraCampo &&
    eventosPosicao[array].y > posicaoJogador2 &&
    eventosPosicao[array].y < posicaoJogador2 + alturaRaqueteJogador2
  ) {
    jogador2 = 2;
    afetarBola(
      escolherEfeito,
      2,
      diametroBolaEv,
      velocidadeXEv,
      velocidadeYEv,
      espessuraRaqueteEv,
      efeitoRaqueteEv,
      alturaRaqueteEv,
    );
    contarTF = true;
    //remoção do evento
    areaDesenho.clearRect(
      eventosPosicao[array].x - diametroEvento / 2,
      eventosPosicao[array].y - diametroEvento / 2,
      diametroEvento,
      diametroEvento,
    );
    permissaoDesenho[array1] = false;
    eventosPosicao[array].x = eventosPosicao[array].y = 10;
  }

  //colisão com o lado esquerdo
  if (
    eventosPosicao[array].x < 0 &&
    !(
      eventosPosicao[array].y > posicaoJogador1 &&
      eventosPosicao[array].y < posicaoJogador1 + alturaRaqueteJogador1
    )
  ) {
    velocidadeEventoX *= -1;
  }

  //captura do evento
  else if (
    eventosPosicao[array].x <= 0 &&
    eventosPosicao[array].y > posicaoJogador1 &&
    eventosPosicao[array].y < posicaoJogador1 + alturaRaqueteJogador1
  ) {
    jogador1 = 1;
    console.log("afetado" + jogador1);
    //voce parou aqui modificando as alturas das raquetes;;;;;;;;;;;;;;;;;;;;;;;;;;;;

    afetarBola(
      escolherEfeito,
      1,
      diametroBolaEv,
      velocidadeXEv,
      velocidadeYEv,
      espessuraRaqueteEv,
      efeitoRaqueteEv,
      alturaRaqueteEv,
    );
    console.log({
      escolherEfeito,
      diametroBolaEv,
      velocidadeXEv,
      velocidadeYEv,
      espessuraRaqueteEv,
      efeitoRaqueteEv,
      alturaRaqueteEv,
    });
    contarTF = true;

    //remoção do evento
    areaDesenho.clearRect(
      eventosPosicao[array].x - diametroEvento / 2,
      eventosPosicao[array].y - diametroEvento / 2,
      diametroEvento,
      diametroEvento,
    );
    permissaoDesenho[array2] = false;
    eventosPosicao[array].x = eventosPosicao[array].y = 10;
  }

  if (contarTF == true && jogador1 == 1) {
    temporizador[tempoArray1].contarSegundos++;
  } else if (contarTF == true && jogador2 == 2) {
    temporizador[tempoArray2].contarSegundos++;
  }
  if (temporizador[tempoArray1].contarSegundos > tempoLimite && jogador1 == 1) {
    //reiniciar variáveis
    temporizador[tempoArray1].contarSegundos = 0;

    desafetarBola(escolherEfeito, 1, velocidade1, velocidade2);

    contarTF = false;
    //remover o evento
    for (let i = 0; i < ligar.length; i++) {
      if (ligar[i] == numeroEvento) {
        ligar.splice(i, 1);
      }
    }
    jogador1 = 0;
  } else if (
    temporizador[tempoArray2].contarSegundos > tempoLimite &&
    jogador2 == 2
  ) {
    //reiniciar variáveis
    temporizador[tempoArray2].contarSegundos = 0;

    desafetarBola(escolherEfeito, 2, velocidade1, velocidade2);

    contarTF = false;
    for (let i = 0; i < ligar.length; i++) {
      if (ligar[i] == numeroEvento) {
        ligar.splice(i, 1);
      }
    }
    jogador2 = 0;
  }
}

function desenharEvento(array, cor) {
  areaDesenho.fillStyle = cor;

  //desenha o quadrado do evento
  areaDesenho.fillRect(
    eventosPosicao[array].x - diametroEvento / 2,
    eventosPosicao[array].y - diametroEvento / 2,
    diametroEvento,
    diametroEvento,
  );
  //faz o evento andar
  eventosPosicao[array].x += velocidadeEventoX;
  eventosPosicao[array].y += velocidadeEventoY;
}

//função de desenhar o campo:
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
    alturaCampo,
  );

  //bola
  areaDesenho.fillRect(
    posicaoBolaX - diametroBola / 2,
    posicaoBolaY - diametroBola / 2,
    diametroBola,
    diametroBola,
  );
  posicaoBolaX += velocidadeX;
  posicaoBolaY += velocidadeY;

  //Raquete 1
  areaDesenho.fillRect(
    0,
    posicaoJogador1,
    espessuraRaquete1,
    alturaRaqueteJogador1,
  );

  //Raquete 2
  areaDesenho.fillRect(
    larguraCampo - espessuraRaquete2,
    posicaoJogador2,
    espessuraRaquete2,
    alturaRaqueteJogador2,
  );
  //pontuação
  areaDesenho.fillText("Jogador 1: " + pontuacaoJogador1 + " pontos", 100, 100);
  areaDesenho.fillText(
    "Jogador 2: " + pontuacaoJogador2 + " pontos",
    larguraCampo - 200,
    100,
  );
}

//função de realocar a bola
function bolaCentro() {
  posicaoBolaX = larguraCampo / 2;
  posicaoBolaY = alturaCampo / 2;
  velocidadeX *= -1;
  velocidadeY = 3;
}

//função que comanda a interação bola-Raquete
function bolaRaquete() {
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
      posicaoBolaY < posicaoJogador1 + alturaRaqueteJogador1
    ) {
      //Rebater a bola
      velocidadeX *= -1;
      diferencaY = posicaoBolaY - (posicaoJogador1 + alturaRaqueteJogador1 / 2);
      velocidadeY = diferencaY * efeitoRaquete1;
    } else {
      //somar pontos: jogador 2
      pontuacaoJogador2++;
      //colocar a bola no centro
      bolaCentro();
    }
  }
  //colisão na raquete e pontuação: jogador 2
  if (posicaoBolaX > larguraCampo) {
    //rebater a bola
    if (
      posicaoBolaY > posicaoJogador2 &&
      posicaoBolaY < posicaoJogador2 + alturaRaqueteJogador2
    ) {
      velocidadeX *= -1;
      diferencaY = posicaoBolaY - (posicaoJogador2 + alturaRaqueteJogador2 / 2);
      velocidadeY = diferencaY * efeitoRaquete2;
    } else {
      //somar pontos: jogador 1
      pontuacaoJogador1++;

      //colocar a bola no centro
      bolaCentro();
    }
  }

  //Atualiza a posição do jogador 2
  if (posicaoJogador2 + alturaRaqueteJogador2 / 2 < posicaoBolaY) {
    posicaoJogador2 += velocidadeJogador2;
  } else {
    posicaoJogador2 -= velocidadeJogador2;
  }
}

//começo do programa
function principal() {
  desenhar();
  bolaRaquete();
  //#ADEBB3
  eventos(
    0,
    1,
    3,
    "#ADEBB3",
    0,
    1,
    0,
    900,
    amostra[0].numeroEvento,
    diametroBola,
    velocidadeX,
    velocidadeY,
    espessuraRaquete1,
    efeitoRaquete1,
    150,
  );
  eventos(
    2,
    3,
    6,
    "#FF0000",
    1,
    2,
    1,
    1800,
    amostra[1].numeroEvento,
    20,
    velocidadeX,
    velocidadeY,
    espessuraRaquete1,
    efeitoRaquete1,
    alturaRaqueteJogador1,
  );
  eventos(
    4,
    5,
    1,
    "#800080",
    2,
    3,
    2,
    450,
    amostra[2].numeroEvento,
    diametroBola,
    velocidadeX,
    velocidadeY,
    espessuraRaquete1,
    1,
    alturaRaqueteJogador1,
  );
}

//fundir essa função com a do evento para passar como parametros
function aleatorio() {
  probabilidade(0, 1);
  probabilidade(1, 2);
  probabilidade(2, 3);
}
