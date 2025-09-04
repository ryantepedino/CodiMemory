document.addEventListener('DOMContentLoaded', () => {

  // Carregamento dos cards
  const cardArray = [
    { name: 'ganhou',    img: './assets/img/ganhou.png' },
    { name: 'ganhou',    img: './assets/img/ganhou.png' },
    { name: 'direita',   img: './assets/img/direita.png' },
    { name: 'direita',   img: './assets/img/direita.png' },
    { name: 'tras',      img: './assets/img/tras.png' },
    { name: 'tras',      img: './assets/img/tras.png' },
    { name: 'correndo',  img: './assets/img/correndo.png' },
    { name: 'correndo',  img: './assets/img/correndo.png' },
    { name: 'pulo',      img: './assets/img/pulo.png' },
    { name: 'pulo',      img: './assets/img/pulo.png' },
    { name: 'esquerda',  img: './assets/img/esquerda.png' },
    { name: 'esquerda',  img: './assets/img/esquerda.png' }
  ];

  cardArray.sort(() => 0.5 - Math.random());

  const grid = document.querySelector('.grid');
  const resultDisplay = document.querySelector('#result');
  var cardsChosen = [];
  var cardsChosenId = [];
  var pares = [];

  // Criando a tela
  function createBoard() {
    for (let i = 0; i < cardArray.length; i++) {
      var card = document.createElement('img');
      card.setAttribute('src', './assets/img/card.png');  // corrigido
      card.setAttribute('data-id', i);
      card.addEventListener('click', flipCard);
      grid.appendChild(card);
    }
  }

  // Conferindo pares
  function checkforMatch() {
    var cards = document.querySelectorAll('img');
    const optionOneId = cardsChosenId[0];
    const optionTwoId = cardsChosenId[1];

    if (optionOneId == optionTwoId) {
      cards[optionOneId].setAttribute('src', './assets/img/card.png');
      cards[optionTwoId].setAttribute('src', './assets/img/card.png');
      alert("Você clicou na mesma imagem");
    } else if (cardsChosen[0] == cardsChosen[1]) {
      alert("Você conseguiu um par!");
      cards[optionOneId].setAttribute('src', './assets/img/white.png');
      cards[optionTwoId].setAttribute('src', './assets/img/white.png');
      cards[optionOneId].removeEventListener('click', flipCard);
      cards[optionTwoId].removeEventListener('click', flipCard);
      pares.push(cardsChosen);
    } else {
      cards[optionOneId].setAttribute('src', './assets/img/card.png');
      cards[optionTwoId].setAttribute('src', './assets/img/card.png');
      alert('Ops! Jogue novamente :)');
    }

    cardsChosen = [];
    cardsChosenId = [];
    resultDisplay.textContent = pares.length;

    if (pares.length == cardArray.length / 2) {
      resultDisplay.textContent = 'Parabéns! Você encontrou todos os pares!';
    }
  }

  // Virando cards
  function flipCard() {
    var cardId = this.getAttribute('data-id');
    cardsChosen.push(cardArray[cardId].name);
    cardsChosenId.push(cardId);
    this.setAttribute('src', cardArray[cardId].img);
    if (cardsChosen.length == 2) {
      setTimeout(checkforMatch, 500);
    }
  }

  createBoard();
});
