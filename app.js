const board = document.getElementById('game-board');
const scoreElement = document.getElementById('score');
const restartBtn = document.getElementById('restart-btn');

// TODO: Reemplaza estos enlaces por las rutas de tus imágenes de personajes de Roblox.
// Ejemplo: 'imagenes/bacon.png', 'imagenes/noob.png', etc.
const robloxCharacters = [
    'https://robohash.org/roblox1?set=set3',
    'https://robohash.org/roblox2?set=set3',
    'https://robohash.org/roblox3?set=set3',
    'https://robohash.org/roblox4?set=set3',
    'https://robohash.org/roblox5?set=set3',
    'https://robohash.org/roblox6?set=set3',
    'https://robohash.org/roblox7?set=set3',
    'https://robohash.org/roblox8?set=set3'
];

let cards = [...robloxCharacters, ...robloxCharacters]; // Duplicamos para hacer las parejas
let flippedCards = [];
let matchedPairs = 0;

// Función para mezclar las cartas (Fisher-Yates shuffle)
function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

// Iniciar o reiniciar el tablero
function createBoard() {
    board.innerHTML = '';
    shuffle(cards);
    flippedCards = [];
    matchedPairs = 0;
    scoreElement.textContent = matchedPairs;

    cards.forEach((imageUrl) => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.dataset.value = imageUrl;

        // Crear la imagen dentro de la carta
        const img = document.createElement('img');
        img.src = imageUrl;
        card.appendChild(img);

        card.addEventListener('click', flipCard);
        board.appendChild(card);
    });
}

// Voltear la carta
function flipCard() {
    // Evitar que se volteen más de 2 o hacer clic en una ya volteada
    if (flippedCards.length === 2 || this.classList.contains('flipped')) {
        return;
    }

    this.classList.add('flipped');
    flippedCards.push(this);

    if (flippedCards.length === 2) {
        checkMatch();
    }
}

// Comprobar si hay coincidencia
function checkMatch() {
    const [card1, card2] = flippedCards;

    if (card1.dataset.value === card2.dataset.value) {
        // ¡Coinciden!
        matchedPairs++;
        scoreElement.textContent = matchedPairs;
        flippedCards = [];

        if (matchedPairs === 8) {
            setTimeout(() => alert('¡Felicidades! Encontraste todos los personajes de Roblox.'), 500);
        }
    } else {
        // No coinciden, se voltean de nuevo tras 1 segundo
        setTimeout(() => {
            card1.classList.remove('flipped');
            card2.classList.remove('flipped');
            flippedCards = [];
        }, 1000);
    }
}

// Evento para el botón de reiniciar
restartBtn.addEventListener('click', createBoard);

// Inicializar el juego al cargar
createBoard();