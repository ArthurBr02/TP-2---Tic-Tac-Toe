// Initialisation des variables pour le jeu
const player1Icon = "🦔";
const player2Icon = "🐗";

let gameState;
let currentPlayer = 1;
let cases;
let victory = false;

setupGame();
victoryWorker();

function nextMove(event) {
    // Récupération de la case cliquée
    let target = event.target;
    let id = Number(target.id);

    // On regarde si la case est déjà cochée
    if (gameState[id] || victory) {
        if (!victory) alert('La case ' + (id+1) + " est indisponible.");
        return;
    }

    gameState[id] = getCurrentIcon();
    updateInterface();

    if(checkVictory()) {
        // On enregistre le scoreboard
        let sb = getScoreboard();

        sb[currentPlayer] += 1;
        setScoreboard(sb);

        return;
    }

    nextPlayer();
}

function getCurrentIcon() {
    return currentPlayer === 1 ? player1Icon : player2Icon;
}

function nextPlayer() {
    currentPlayer = currentPlayer === 1 ? 2 : 1;
}

function updateInterface() {
    cases.forEach(_case => {
        let id = Number(_case.id);

        // Mise à jour de toutes les cases
        let content = document.createElement("span");
        content.textContent = gameState[id];

        // Mise à jour de l'interface
        let children = Array.from(_case.children);
        if (children.length > 0) children.forEach(c => c.remove());

        _case.appendChild(content);

        // Mise à jour du texte concernant le joueur actuel
        let currentPlayer = document.querySelector("#actualite");
        currentPlayer.textContent = "À toi de jouer, " + getCurrentIcon() + "!";
    });
}

function setupGame() {
    gameState = new Array(9).fill(null);

    // Récupération des cases
    cases = document.querySelectorAll(".case-sympa");

    // Création de l'événement sur chaque case
    cases.forEach(_case => {
        _case.addEventListener('click', nextMove);
    });

    updateScoreboard();

    // Mise à jour du texte concernant le joueur actuel
    let actualite = document.querySelector("#actualite");
    actualite.textContent = "À toi de jouer, " + getCurrentIcon() + "!";
}

function resetGame() {
    currentPlayer = 1;
    setupGame();
    updateInterface();
    document.querySelector('#game').classList.remove('victory');
    document.querySelector('#rejouer').classList.remove('victory-button');
}

function checkVictory() {
    // On vérifie si un joueur a gagné

    // Joueur 1
    let player1Victory = checkRows(player1Icon) || checkColumns(player1Icon) || checkDiagonals(player1Icon);
    if (player1Victory) updateVictory(1);

    // Joueur 2
    let player2Victory = checkRows(player2Icon) || checkColumns(player2Icon) || checkDiagonals(player2Icon);
    if (player2Victory) updateVictory(2);

    return player1Victory || player2Victory;
}

function checkRows(playerIcon) {
    // Row 1: 0, 1, 2
    // Row 2: 3, 4, 5
    // Row 3: 6, 7, 8

    return (gameState[0] === playerIcon && gameState[1] === playerIcon && gameState[2] === playerIcon) ||
            (gameState[3] === playerIcon && gameState[4] === playerIcon && gameState[5] === playerIcon) ||
            (gameState[6] === playerIcon && gameState[7] === playerIcon && gameState[8] === playerIcon);
}

function checkColumns(playerIcon) {
    // Column 1: 0, 3, 6
    // Column 2: 1, 4, 7
    // Column 3: 2, 5, 8

    return (gameState[0] === playerIcon && gameState[3] === playerIcon && gameState[6] === playerIcon) ||
            (gameState[1] === playerIcon && gameState[4] === playerIcon && gameState[7] === playerIcon) ||
            (gameState[2] === playerIcon && gameState[5] === playerIcon && gameState[8] === playerIcon);
}

function checkDiagonals(playerIcon) {
    // Diagonal 1: 0, 4, 8
    // Diagonal 2: 2, 4, 6

    return (gameState[0] === playerIcon && gameState[4] === playerIcon && gameState[8] === playerIcon) ||
            (gameState[2] === playerIcon && gameState[4] === playerIcon && gameState[6] === playerIcon);
    
}

function updateVictory(player) {
    let actualite = document.querySelector("#actualite");
    actualite.textContent = "Le joueur " + getCurrentIcon() + " a gagné!";

    document.querySelector('#game').classList.add('victory');
    document.querySelector('#rejouer').classList.add('victory-button');

    updateScoreboard();
}

let colors = [0, 0, 0];

let sign = "+";

function victoryWorker() {
    setInterval(() => {
        victory = document.querySelector('#game').classList.contains('victory');

        if (victory) {
            // Gestion de la couleur du body
            let maxRandom = 128 * currentPlayer - 1;
            let r = colors[0];
            let g = colors[1];
            let b = colors[2];

            let step = 2;

            if (sign === "+") {
                r += step;
                if (r > maxRandom) {
                    r = maxRandom;
                    g += step;
                    
                    if (g > maxRandom) {
                        g = maxRandom;
                        b += step;

                        if (b > maxRandom) {
                            b = maxRandom;
                            sign = "-";
                        }
                    }
                }
            } else {
                r -= step;
                if (r < 0) {
                    r = 0;
                    g -= step;
                    
                    if (g < 0) {
                        g = 0;
                        b -= step;

                        if (b < 0) {
                            b = 0;
                            sign = "+";
                        }
                    }
                }
            }

            colors = [r, g, b];

            document.body.style.backgroundColor = "rgb(" + r + ", " + g + ", " + b + ")";
        } else {
            document.body.style.backgroundColor = "white";
        }
    }, 10);

    setInterval(() => {
        // Gestion de la position du bouton rejouer
        let element = document.querySelector('.victory-button');

        if (element) {
            let maxWidth = screen.availWidth;
            let maxHeight = screen.availHeight;

            let height = Math.random() * maxHeight;
            let width = Math.random() * maxWidth;

            console.log(element.style.top, element.style.left);

            element.style.top = height + "px";
            element.style.left = width + "px";
        }
    }, 1000);
}

function getScoreboard() {
    let sb = localStorage.getItem("scoreboard");
    if (!sb) {
        sb = {};
        sb[1] = 0;
        sb[2] = 0;
    } else {
        sb = JSON.parse(sb)
    }
    return sb;
}

function setScoreboard(sb) {
    localStorage.setItem("scoreboard", JSON.stringify(sb));
    updateScoreboard();
}

function updateScoreboard() {
    // Ajout de l'icône de chaque joueur dans la page
    let sb = getScoreboard();
    let presentationElement = document.querySelector("#presentation-joueurs");
    presentationElement.innerHTML = "<p>Joueur 1: " + player1Icon + " - " + sb[1] + " victoire(s)</p><p>Joueur 2: " + player2Icon + " - " + sb[2] + " victoire(s)</p>"
}