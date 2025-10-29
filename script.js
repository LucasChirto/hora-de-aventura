// 1. VARIÁVEIS GLOBAIS - ESSENCIAIS PARA O FUNCIONAMENTO DO JOGO
let playerDeck = [];
let opponentDeck = [];
let playerCard;
let opponentCard;
let playerScore = 0;
let opponentScore = 0;
let round = 1;
const maxScore = 5; 
let winSound = document.getElementById('win-sound');
let loseSound = document.getElementById('lose-sound');

const cards = [
  { nome: "Canyon", casta: "Hero", ataque: 80, defesa: 60, magia: 90, velocidade: 30, imagem: "canyon.png" }, 
  { nome: "Mordomo Menta", casta: "Buntler", ataque: 60, defesa: 6, magia: 60, velocidade: 20, imagem: "mento.png" }, 
  { nome: "Gunter", casta: "MerKingdom", ataque: 0, defesa: 30, magia: 86, velocidade: 60, imagem: "gunter.png" }, 
  { nome: "Nepty", casta: "Companiom/Tech", ataque: 55, defesa: 80, magia: 40, velocidade: 0, imagem: "nepty.png" }, 
  { nome: "Tiffany", casta: "Munonoid", ataque: 60, defesa: 50, magia: 95, velocidade: 40, imagem: "tiffany.png" }, 
  { nome: "James Baxter", casta: "Horse", ataque: 60, defesa: 60, magia: 0, velocidade: 50, imagem: "james baxter.png" }, 
  { nome: "Elefante Psíquico ", casta: "Cosmic", ataque: 150, defesa: 145, magia: 160, velocidade: 170, imagem: "elevante.png" }, 
  { nome: "Lemongrab", casta: "Lemon Kingdom", ataque: 65, defesa: 55, magia: 40, velocidade: 35, imagem: "lemongrab.png" }, 
  { nome: "Samambaia", casta: "Gram", ataque: 45, defesa: 40, magia: 85, velocidade: 50, imagem: "grama.png" }, 
  { nome: "Billy", casta: "Hero", ataque: 90, defesa: 70, magia: 20, velocidade: 65, imagem: "Billy.png" }, 
  { nome: "Hunson Abadeer", casta: "Nightosphere", ataque: 95, defesa: 80, magia: 90, velocidade: 55, imagem: "Hunson Abadeer.png" }, 
  { nome: "Prismo", casta: "Cosmic", ataque: 60, defesa: 60, magia: 100, velocidade: 70, imagem: "prismo.png" }, 
  { nome: "Marceline", casta: "Nightosphere/Vampire", ataque: 90, defesa: 75, magia: 85, velocidade: 60, imagem: "marceline.png" }, 
  { nome: "Lich", casta: "Cosmic/Undead", ataque: 100, defesa: 100, magia: 100, velocidade: 10, imagem: "lich.png" }, 
  { nome: "Finn, o Humano", casta: "Hero", ataque: 85, defesa: 80, magia: 20, velocidade: 75, imagem: "Finn_The_Human.png" }, 
  { nome: "Jake, o Cão", casta: "Magic/Elastic", ataque: 70, defesa: 85, magia: 60, velocidade: 90, imagem: "jake.png" }, 
  { nome: "Rei Gelado", casta: "Ice Kingdom", ataque: 50, defesa: 40, magia: 95, velocidade: 30, imagem: "rei_gelado.png" }, 
  { nome: "Princesa Caroço", casta: "Lump Space", ataque: 20, defesa: 10, magia: 70, velocidade: 5, imagem: "caroço.jpg" }, 
  { nome: "Lady Íris", casta: "Royal/Rainbow", ataque: 40, defesa: 50, magia: 80, velocidade: 95, imagem: "lady iris.png" }, 
  { nome: "BMO", casta: "Companion/Tech", ataque: 5, defesa: 95, magia: 45, velocidade: 50, imagem: "bmo.png" }, 
  { nome: "O Caracol", casta: "Cosmic/Curse", ataque: 0, defesa: 0, magia: 1000, velocidade: 1, imagem: "caracol.png" }, 
  { nome: "Princesa de Fogo", casta: "Fire Kingdom", ataque: 75, defesa: 60, magia: 80, velocidade: 40, imagem: "fogo.png" }, 
  { nome: "Pricesa Jujuba", casta: "Candy Kingdom", ataque: 100, defesa: 50, magia: 30, velocidade: 15, imagem: "jujuba.png" }, 
  { nome: "Maja", casta: "Magic", ataque: 65, defesa: 55, magia: 98, velocidade: 40, imagem: "maja.png" }, 
  { nome: "Homem Banana", casta: "Citizen", ataque: 35, defesa: 40, magia: 10, velocidade: 30, imagem: "homem_banana.png" }, 
  { nome: "Canelinha", casta: "Candy Kingdom", ataque: 55, defesa: 70, magia: 15, velocidade: 35, imagem: "canelinha.png" }, 
  { nome: "Coruja Cósmica", casta: "Cosmic", ataque: 90, defesa: 70, magia: 100, velocidade: 80, imagem: "coruja.png" }, 
  { nome: "Urso da Festa", casta: "Party God", ataque: 80, defesa: 45, magia: 60, velocidade: 80, imagem: "festas.png" }, 
  { nome: "Shoko", casta: "Spirit/Hero", ataque: 120, defesa: 70, magia: 60, velocidade: 130, imagem: "shoko.png" }, 
  { nome: "GobGrodGrobGlob", casta: "Cosmic", ataque: 95, defesa: 85, magia: 75, velocidade: 50, imagem: "grod.png" }, 
  { nome: "Místico", casta: "Wizard", ataque: 45, defesa: 35, magia: 90, velocidade: 70, imagem: "mistico.png" }, 
  { nome: "Tromba", casta: "Citizen", ataque: 25, defesa: 65, magia: 5, velocidade: 10, imagem: "tromba.png" }
];

// 2. Mapeamento de ícones e rótulos
const attributeIcons = {
    ataque: { icon: '⚔️', label: 'Ataque' },
    defesa: { icon: '🛡️', label: 'Defesa' },
    magia: { icon: '✨', label: 'Magia' },
    velocidade: { icon: '⚡', label: 'Velocidade' }
};

// 4. FUNÇÕES DE CONTROLE DE BOTÕES
function disableControls() {
  const buttons = document.querySelectorAll('#controls button');
  buttons.forEach(button => {
    button.disabled = true;
  });
}
// 4B. FUNÇÃO PARA EXIBIR O MANUAL DO JOGO
function showManual() {
  const manualText = `
    Bem-vindo à Guerra de Cartas!
    
    COMO JOGAR:
    1. A cada rodada, você e o oponente sacam uma carta.
    2. Você deve escolher um dos 4 atributos (Ataque, Defesa, Magia, Velocidade) da sua carta.
    3. O valor do seu atributo escolhido é comparado ao mesmo atributo da carta do oponente.
    
    REGRAS DE VITÓRIA:
    * Quem tiver o MAIOR valor no atributo escolhido vence a rodada e ganha 1 ponto.
    * Em caso de EMPATE, o valor do atributo MAGIA decide o vencedor! Quem tiver a Magia maior, vence o desempate.
    * O jogo termina quando um jogador atinge 5 pontos ou quando um baralho se esgota.
    
    * Boa sorte e divirta-se!
  `;
  alert(manualText);
}

function enableControls() {
  const buttons = document.querySelectorAll('#controls button');
  buttons.forEach(button => {
    button.disabled = false;
  });
}

// 5. GERENCIAMENTO DE BARALHOS
function dealDecks() {
  // 1. Embaralha todas as cartas
  const shuffledCards = cards.sort(() => 0.5 - Math.random());
  
  // 2. Divide em dois baralhos iguais
  const half = Math.ceil(shuffledCards.length / 2);
  playerDeck = shuffledCards.slice(0, half);
  opponentDeck = shuffledCards.slice(half);
  
  // Reseta os placares e rodadas
  playerScore = 0;
  opponentScore = 0;
  round = 1;
}

// 6. ATUALIZA A CONTAGEM DE CARTAS
function updateDeckCounts() {
    const deckCountDiv = document.getElementById('deck-counts');
    if (deckCountDiv) {
        deckCountDiv.innerHTML = `
            <p>Cartas restantes:</p>
            <p>Seu Baralho: <span class="player-deck-count">${playerDeck.length}</span></p>
            <p>Oponente: <span class="opponent-deck-count">${opponentDeck.length}</span></p>
        `;
    }
}

// 7. EXIBIÇÃO DA CARTA (COM ÍCONES, IMAGEM E DESTAQUE TOP-VALUE)
function displayCard(elementId, card) {
  const cardDiv = document.getElementById(elementId);
  const isPlayer = elementId === 'player-card' ? 'player' : 'opponent';
  
  // -------------------------------------------------------------------
  // NOVO: LÓGICA PARA APLICAR A COR DE FUNDO BASEADA NA CASTA
  // -------------------------------------------------------------------
  
  
  const currentClasses = Array.from(cardDiv.classList);
  currentClasses.forEach(c => {
      if (c.startsWith('card-casta-')) {
          cardDiv.classList.remove(c);
      }
  });
  
 
  const castaClass = 'card-casta-' + castaRaw.replace(/[\/\s]/g, '-');
  
  if (card.nome !== "???") {
      cardDiv.classList.add(castaClass);
  } else {
      cardDiv.classList.add('card-casta-default'); 
  }
  
  // ----------------------------------------------------
  // LÓGICA PARA ENCONTRAR O ATRIBUTO DE MAIOR VALOR
  // ----------------------------------------------------
  let topAttribute = null;
  let topValue = -1;
  const attributesToCompare = ['ataque', 'defesa', 'magia', 'velocidade'];
  
  for (const attr of attributesToCompare) {
      if (typeof card[attr] === 'number' && card[attr] > topValue) { 
          topValue = card[attr];
          topAttribute = attr;
      }
  }
  // ----------------------------------------------------
  
  // Geração do HTML da Imagem (USA images/${card.imagem})
  // O caminho 'images/' é adicionado aqui.
  const cardImageHTML = card.imagem && card.imagem !== '?'
    ? `<div class="card-image-container"><img src="images/${card.imagem}" alt="${card.nome}" class="card-image"></div>`
    : `<div class="card-image-container"><div class="card-placeholder">?</div></div>`; 

  cardDiv.innerHTML = `
    <h3>${card.nome}</h3>
    
    ${cardImageHTML} <p>Casta: ${card.casta}</p>
    
    ${attributesToCompare.map(attr => {
        // Adiciona a classe 'top-value' se for o maior atributo da carta
        const topClass = (attr === topAttribute) ? 'top-value' : '';
        
        return `
            <div class="card-attribute ${topClass}" id="${attr}-${isPlayer}">
                ${attributeIcons[attr].icon} ${attributeIcons[attr].label}: ${card[attr]}
            </div>
        `;
    }).join('')}
  `;
}

// 8. INÍCIO DA RODADA (SACA CARTA DO TOPO DO BARALHO)
function drawCards() {
  if (playerDeck.length === 0) {
    return;
  }
  
  enableControls(); 
  
  playerCard = playerDeck[0];
  opponentCard = opponentDeck[0];
  
  // Limpeza visual (remove efeitos de rodada anterior)
  document.getElementById('player-card').classList.remove('winner');
  document.getElementById('opponent-card').classList.remove('winner');
  document.querySelectorAll('.highlight').forEach(el => el.classList.remove('highlight')); 
  
  // Exibe a carta do jogador
  displayCard('player-card', playerCard);
  
  // NOVO: Adiciona a classe card-back antes de exibir o "?"
  const opponentCardDiv = document.getElementById('opponent-card');
  opponentCardDiv.classList.add('card-back');
  
  // Exibe o verso (carta oculta) do oponente
  displayCard('opponent-card', { nome: "???", casta: "???", ataque: "?", defesa: "?", magia: "?", velocidade: "?", imagem: "?" });
  
  document.getElementById('result').innerText = "";
  
  updateDeckCounts(); 
}

// 9. LÓGICA DA RODADA (COM REGRA DE DESEMPATE E REMOÇÃO DE CARTAS)
function playTurn(attribute) {
  disableControls();
  
  // Limpa destaques visuais por segurança
  document.querySelectorAll('.highlight').forEach(el => el.classList.remove('highlight'));
  
  document.getElementById('opponent-card').classList.remove('card-back');
  
  displayCard('opponent-card', opponentCard); // Revela a carta do oponente
  const playerValue = playerCard[attribute];
  const opponentValue = opponentCard[attribute];
  let result = "";

  const playerCardDiv = document.getElementById('player-card');
  const opponentCardDiv = document.getElementById('opponent-card');

  // Adicionamos o destaque ao atributo escolhido!
  document.getElementById(`${attribute}-player`).classList.add('highlight');
  document.getElementById(`${attribute}-opponent`).classList.add('highlight');
  
  // Remove o destaque de vencedor da rodada anterior (se houver)
  playerCardDiv.classList.remove('winner');
  opponentCardDiv.classList.remove('winner');

  if (playerValue > opponentValue) {
    // Venceu
    result = "Você venceu a rodada!";
    playerScore++;
    playerCardDiv.classList.add('winner');
    if (winSound) winSound.play(); 
  } else if (playerValue < opponentValue) {
    // Perdeu
    result = "Você perdeu a rodada!";
    opponentScore++;
    opponentCardDiv.classList.add('winner');
    if (loseSound) loseSound.play(); 
  } else {
    // EMPATE - Aplicamos a Regra de Desempate (Magia)
    
    // Destacamos o atributo de desempate (Magia)
    document.getElementById(`magia-player`).classList.add('highlight');
    document.getElementById(`magia-opponent`).classList.add('highlight');
    
    const playerTiebreaker = playerCard['magia'];
    const opponentTiebreaker = opponentCard['magia'];
    
    if (playerTiebreaker > opponentTiebreaker) {
      result = "Empate! Mas a sua Magia foi superior e você venceu o desempate!";
      playerScore++;
      playerCardDiv.classList.add('winner');
      if (winSound) winSound.play(); 
    } else if (opponentTiebreaker > playerTiebreaker) {
      result = "Empate! Mas a Magia do oponente foi superior e você perdeu o desempate!";
      opponentScore++;
      opponentCardDiv.classList.add('winner');
      if (loseSound) loseSound.play(); 
    } else {
      // Duplo Empate (Atributo escolhido + Magia)
      result = "Empate total! Ninguém pontuou.";
    }
  }

  // Removendo as cartas jogadas do topo de cada baralho
  playerDeck.shift(); 
  opponentDeck.shift(); 
  
  round++;
  updateScoreboard();
  document.getElementById('result').innerText = result;

  // Verifica o fim do jogo (por placar OU por baralho vazio)
  if (playerScore >= maxScore || opponentScore >= maxScore || playerDeck.length === 0) {
    let finalMessage = "";
    
    if (playerScore >= maxScore) {
        finalMessage = "🎉 Você venceu o jogo por pontuação!";
    } else if (opponentScore >= maxScore) {
        finalMessage = "💀 Você perdeu o jogo por pontuação!";
    } else if (playerDeck.length === 0) {
        // Se ambos os baralhos acabaram, verifica quem tem mais pontos
        if (playerScore > opponentScore) {
             finalMessage = "🎉 Baralhos acabaram! Você venceu o jogo por ter mais pontos!";
        } else if (opponentScore > playerScore) {
             finalMessage = "💀 Baralhos acabaram! Você perdeu o jogo por ter menos pontos!";
        } else {
             finalMessage = "Empate de pontos! O jogo termina sem vencedor claro.";
        }
    }
    
    setTimeout(() => {
      alert(finalMessage);
      resetGame();
    }, 1000);
  } else {
    // Continua para a próxima rodada
    setTimeout(drawCards, 2000);
  }
}

// 10. ATUALIZAÇÃO DO PLACAR
function updateScoreboard() {
  document.getElementById('scoreboard').innerHTML = `
    <p>Rodada: ${round}</p>
    
    <p>Seu placar: <span class="player-score">${playerScore}</span></p>
    
    <p>Placar do oponente: <span class="opponent-score">${opponentScore}</span></p>
  `;
  updateDeckCounts(); 
}
// 11. REINÍCIO DO JOGO
function resetGame() {
  dealDecks(); 
  drawCards();
  updateScoreboard();
  document.getElementById('result').innerText = "";
}

// --- Lógica da Tela Inicial ---

// Função para iniciar o jogo
function startGame() {
  document.getElementById('start-screen').classList.add('hidden'); 
  document.getElementById('game-container').classList.remove('hidden'); 
  
  // Reinicia o jogo
  resetGame(); 
}

// Event Listener para o botão de começar
document.getElementById('start-button').addEventListener('click', startGame);