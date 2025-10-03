// Initialisation des variables pour le jeu
const player1Icon = "🦔";
const player2Icon = "🐗";

let gameState;
let currentPlayer = 1;
let cases;
let victory = false;

let size = Number(prompt("Taille de la grille:", 3));

generateGrid(size);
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

    if(checkVictory(id)) {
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
    gameState = new Array(size*size).fill(null);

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

function checkVictory(targetId) {
    // On vérifie si un joueur a gagné

    // Joueur 1
    let player1Victory = checkRows(player1Icon, targetId) || checkColumns(player1Icon, targetId) || checkDiagonals(player1Icon, targetId);
    if (player1Victory) updateVictory(1);

    // Joueur 2
    let player2Victory = checkRows(player2Icon, targetId) || checkColumns(player2Icon, targetId) || checkDiagonals(player2Icon, targetId);
    if (player2Victory) updateVictory(2);

    return player1Victory || player2Victory;
}

function checkRows(playerIcon, targetId) {
    // Je vérifie si targetId -1 et -2, -1 et +1, +1 et +2 sont égaux à l'icône passée en paramètre

    let gridSize = size * size;

    // -1, -2
    if (targetId - 2 >= 0) {
        if (gameState[targetId] === playerIcon && 
            gameState[targetId - 1] === playerIcon && 
            gameState[targetId - 2] === playerIcon) return true;
    }

    // -1, +1
    if (targetId - 1 >= 0 && targetId + 1 <= gridSize - 1) {
        if (gameState[targetId] === playerIcon && 
            gameState[targetId - 1] === playerIcon && 
            gameState[targetId + 1] === playerIcon) return true;
    }

    // +1, +2
    if (targetId + 2 <= gridSize - 1) {
        if (gameState[targetId] === playerIcon && 
            gameState[targetId + 1] === playerIcon && 
            gameState[targetId + 2] === playerIcon) return true;
    }

    return false;
}

function checkColumns(playerIcon, targetId) {
    // Je vérifie si targetId -1 * size et -2 * size, -1 * size et +1 * size, +1 * size et +2 * size sont égaux à l'icône passée en paramètre

    let gridSize = size * size;

    // -1, -2
    if (targetId - 2*size >= 0) {
        if (gameState[targetId] === playerIcon && 
            gameState[targetId - 1*size] === playerIcon && 
            gameState[targetId - 2*size] === playerIcon) return true;
    }

    // -1, +1
    if (targetId - 1*size >= 0 && targetId + 1*size <= gridSize - 1) {
        if (gameState[targetId] === playerIcon && 
            gameState[targetId - 1*size] === playerIcon && 
            gameState[targetId + 1*size] === playerIcon) return true;
    }

    // +1, +2
    if (targetId + 2*size <= gridSize - 1) {
        if (gameState[targetId] === playerIcon && 
            gameState[targetId + 1*size] === playerIcon && 
            gameState[targetId + 2*size] === playerIcon) return true;
    }

    return false;
}

function checkDiagonals(playerIcon, targetId) {
    // Pour depuis en haut à gauche à en bas à droite, on regarde targetId + size + 1 et targetId + 2*(size+1), 
    // targetId + size + 1 et targetId - size - 1, 
    // targetId - size - 1 et targetId - 2*(size + 1)
    
    let gridSize = size * size;

    // +1, +2
    if (targetId + 2*(size+1) <= gridSize - 1) {
        if (gameState[targetId] === playerIcon && 
            gameState[targetId + size + 1] === playerIcon && 
            gameState[targetId + 2*(size+1)] === playerIcon) return true;
    }

    // -1, +1
    if (targetId - size - 1 >= 0 && targetId + size + 1 <= gridSize - 1) {
        if (gameState[targetId] === playerIcon && 
            gameState[targetId + size + 1] === playerIcon && 
            gameState[targetId - size - 1] === playerIcon) return true;
    }

    // -1, -2
    if (targetId - 2*(size+1) >= 0) {
        if (gameState[targetId] === playerIcon && 
            gameState[targetId - size - 1] === playerIcon && 
            gameState[targetId - 2*(size+1)] === playerIcon) return true;
    }
    
    // Pour depuis en haut à droite à en bas à gauche, on regarde targetId + size - 1 et targetId + 2*(size-1), 
    // targetId + size - 1 et targetId - size + 1, 
    // targetId - size + 1 et targetId - 2*(size - 1)
    if (targetId + 2*(size-1) <= gridSize - 1) {
        if (gameState[targetId] === playerIcon && 
            gameState[targetId + size - 1] === playerIcon && 
            gameState[targetId + 2*(size-1)] === playerIcon) return true;
    }

    // -1, +1
    if (targetId - size - 1 >= 0 && targetId + size + 1 <= gridSize - 1) {
        if (gameState[targetId] === playerIcon && 
            gameState[targetId + size - 1] === playerIcon && 
            gameState[targetId - size + 1] === playerIcon) return true;
    }

    // -1, -2
    if (targetId - 2*(size+1) >= 0) {
        if (gameState[targetId] === playerIcon && 
            gameState[targetId - size + 1] === playerIcon && 
            gameState[targetId - 2*(size-1)] === playerIcon) return true;
    }


    return false;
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

function generateGrid(size) {
    let grille = document.querySelector('#grille');

    let id = 0;

    for (let colId = 0; colId < size; colId++) {
        let column = document.createElement("div");
        column.classList = 'flex flex-row';
        column.id = "col_" + colId;

        for (let caseId = 0; caseId < size; caseId++) {
            let _case = document.createElement('div');
            _case.id = id;
            _case.classList = "case-sympa";
            _case.title = "Case " + (id + 1);

            id++;

            column.appendChild(_case);
        }

        grille.appendChild(column);
    }
}