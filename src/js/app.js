document.addEventListener('DOMContentLoaded', () => {
    // 1. Populate Content
    renderTimeline();
    renderCharacters();
    renderTheory();
    renderChapters();
    renderPrompt();

    // 2. Setup Go Game
    setupGoGame();

    // 3. Glitch Effect Randomizer
    setInterval(randomGlitch, 3000);
});

// --- Rendering Functions ---

function renderTimeline() {
    const container = document.getElementById('timeline-render');
    if (!container) return;
    siteData.timeline.forEach((item, index) => {
        const div = document.createElement('div');
        div.className = 'timeline-item';
        div.innerHTML = `
            <div class="timeline-year">${item.year}</div>
            <h3 class="timeline-title">${item.title}</h3>
            <p>${item.description}</p>
        `;
        container.appendChild(div);
    });
}

function renderCharacters() {
    const container = document.getElementById('characters-render');
    if (!container) return;
    siteData.characters.forEach(char => {
        const div = document.createElement('div');
        div.className = 'char-card';
        div.innerHTML = `
            <div class="char-img" style="background-image: url('${char.image}')"></div>
            <div class="char-content">
                <div class="char-role">${char.role}</div>
                <h3>${char.name}</h3>
                <p>${char.description}</p>
            </div>
        `;
        container.appendChild(div);
    });
}

function renderTheory() {
    const container = document.getElementById('theory-content');
    if (!container) return;
    let html = '<ul>';
    siteData.theory.points.forEach(point => {
        html += `<li>${point}</li>`;
    });
    html += '</ul>';
    container.innerHTML = html;
}

function renderChapters() {
    const container = document.getElementById('chapters-render');
    if (!container) return;
    siteData.chapters.forEach((chapter, index) => {
        const div = document.createElement('div');
        div.className = 'chapter-item';
        div.innerHTML = `
            <div class="chapter-title">${chapter.title}</div>
            <p>${chapter.content}</p>
        `;
        container.appendChild(div);
    });
}

function renderPrompt() {
    const promptArea = document.getElementById('mega-prompt-text');
    if (!promptArea) return;
    promptArea.innerText = siteData.megaPrompt;

    const copyBtn = document.getElementById('copy-prompt-btn');
    if (copyBtn) {
        copyBtn.addEventListener('click', () => {
            navigator.clipboard.writeText(siteData.megaPrompt).then(() => {
                const originalText = copyBtn.innerHTML;
                copyBtn.innerText = "הועתק! ✅";
                setTimeout(() => copyBtn.innerHTML = originalText, 2000);
            });
        });
    }
}

function randomGlitch() {
    const titles = document.querySelectorAll('.glitch');
    titles.forEach(title => {
        if(Math.random() > 0.8) {
            title.style.textShadow = `${Math.random() * 5 - 2.5}px ${Math.random() * 5 - 2.5}px red`;
            setTimeout(() => title.style.textShadow = 'none', 100);
        }
    });
}

// --- Go Game Logic (Simple 7x7) ---

function setupGoGame() {
    const modal = document.getElementById('go-game-modal');
    const btn = document.querySelector('.game-btn');
    const span = document.querySelector('.close-modal');
    const boardEl = document.getElementById('go-board');
    const resetBtn = document.getElementById('reset-game');
    const playerInfo = document.getElementById('current-player');

    if (!modal || !btn) return;

    let boardState = []; // 7x7 board
    let currentPlayer = 'black';

    // Open/Close Modal
    btn.onclick = () => {
        modal.style.display = "flex";
        initBoard();
    }
    span.onclick = () => modal.style.display = "none";
    window.onclick = (event) => {
        if (event.target == modal) modal.style.display = "none";
    }

    resetBtn.onclick = initBoard;

    function initBoard() {
        boardState = Array(7).fill().map(() => Array(7).fill(null));
        currentPlayer = 'black';
        if (playerInfo) playerInfo.innerText = "שחור";

        // Performance optimization: Create grid structure once
        if (boardEl.children.length === 0) {
            createBoardGrid();
        }

        updateBoardView();
    }

    function createBoardGrid() {
        boardEl.innerHTML = '';
        for (let r = 0; r < 7; r++) {
            for (let c = 0; c < 7; c++) {
                const cell = document.createElement('div');
                cell.className = 'cell';
                cell.dataset.r = r;
                cell.dataset.c = c;
                boardEl.appendChild(cell);
            }
        }

        // Performance optimization: Event delegation
        boardEl.addEventListener('click', (e) => {
            const cell = e.target.closest('.cell');
            if (cell) {
                const r = parseInt(cell.dataset.r);
                const c = parseInt(cell.dataset.c);
                makeMove(r, c);
            }
        });
    }

    function updateBoardView() {
        // Performance optimization: Only update stones, keep cells
        const cells = boardEl.children;
        for (let r = 0; r < 7; r++) {
            for (let c = 0; c < 7; c++) {
                const index = r * 7 + c;
                if (index >= cells.length) break;

                const cell = cells[index];
                const stoneType = boardState[r][c];
                const existingStone = cell.firstElementChild;

                if (stoneType) {
                    if (!existingStone) {
                        const stone = document.createElement('div');
                        stone.className = `stone ${stoneType}`;
                        cell.appendChild(stone);
                    } else if (!existingStone.classList.contains(stoneType)) {
                        existingStone.className = `stone ${stoneType}`;
                    }
                } else {
                    if (existingStone) {
                        existingStone.remove();
                    }
                }
            }
        }
    }

    function makeMove(r, c) {
        if (boardState[r][c]) return; // Occupied

        // Temporary place stone to check captures and suicide
        boardState[r][c] = currentPlayer;

        const opponent = currentPlayer === 'black' ? 'white' : 'black';
        const captured = checkCaptures(opponent); // Did we capture opponent?

        // Suicide check: if we didn't capture, and we have no liberties, move is illegal
        if (captured.length === 0) {
             const group = getGroup(r, c, currentPlayer);
             if (countLiberties(group) === 0) {
                 // Illegal move (suicide)
                 boardState[r][c] = null; // Revert
                 alert("מהלך לא חוקי: התאבדות");
                 return;
             }
        }

        // Apply captures
        captured.forEach(pos => boardState[pos.r][pos.c] = null);

        // Switch Turn
        currentPlayer = opponent;
        if (playerInfo) playerInfo.innerText = currentPlayer === 'black' ? "שחור" : "לבן";

        updateBoardView();

        // Simple AI response
        if (currentPlayer === 'white') {
            setTimeout(aiMove, 500);
        }
    }

    function aiMove() {
        // AI tries to play valid move
        let moves = [];
        for(let r=0; r<7; r++)
            for(let c=0; c<7; c++)
                if(!boardState[r][c]) moves.push({r,c});

        // Try random moves until valid
        while(moves.length > 0) {
            const idx = Math.floor(Math.random() * moves.length);
            const move = moves[idx];

            // Check legality (no suicide)
            boardState[move.r][move.c] = 'white';
            const captured = checkCaptures('black');
            let isSuicide = false;
            if (captured.length === 0) {
                const group = getGroup(move.r, move.c, 'white');
                if (countLiberties(group) === 0) isSuicide = true;
            }

            boardState[move.r][move.c] = null; // Revert test

            if (!isSuicide) {
                // Execute move
                // Note: calling makeMove again would trigger recursion, so we manually do it or refactor.
                // Refactoring makeMove to split logic would be cleaner, but for now:
                // We just call the logic block directly or simulate click?
                // Let's copy logic to keep safe.
                boardState[move.r][move.c] = 'white';
                captured.forEach(pos => boardState[pos.r][pos.c] = null);

                currentPlayer = 'black';
                if (playerInfo) playerInfo.innerText = "שחור";
                updateBoardView();
                return;
            } else {
                moves.splice(idx, 1);
            }
        }
    }

    function checkCaptures(color) {
        // Check all groups of 'color' and remove if 0 liberties
        // Returns list of captured positions
        let captured = [];
        let visited = new Set();

        for(let r=0; r<7; r++) {
            for(let c=0; c<7; c++) {
                if(boardState[r][c] === color && !visited.has(`${r},${c}`)) {
                    const group = getGroup(r, c, color);
                    group.forEach(p => visited.add(`${p.r},${p.c}`));

                    if(countLiberties(group) === 0) {
                        captured.push(...group);
                    }
                }
            }
        }
        return captured;
    }

    function getGroup(r, c, color) {
        let group = [];
        let queue = [{r,c}];
        let visited = new Set([`${r},${c}`]);

        // BFS to find connected stones
        let head = 0;
        while(head < queue.length) {
            let curr = queue[head++];
            group.push(curr);

            [[0,1], [0,-1], [1,0], [-1,0]].forEach(([dr, dc]) => {
                let nr = curr.r + dr, nc = curr.c + dc;
                if(nr >=0 && nr<7 && nc>=0 && nc<7) {
                    if(boardState[nr][nc] === color && !visited.has(`${nr},${nc}`)) {
                        visited.add(`${nr},${nc}`);
                        queue.push({r:nr, c:nc});
                    }
                }
            });
        }
        return group;
    }

    function countLiberties(group) {
        let liberties = 0;
        let visitedLibs = new Set();

        group.forEach(stone => {
            [[0,1], [0,-1], [1,0], [-1,0]].forEach(([dr, dc]) => {
                let nr = stone.r + dr, nc = stone.c + dc;
                if(nr >=0 && nr<7 && nc>=0 && nc<7) {
                    if(boardState[nr][nc] === null && !visitedLibs.has(`${nr},${nc}`)) {
                        visitedLibs.add(`${nr},${nc}`);
                        liberties++;
                    }
                }
            });
        });
        return liberties;
    }
}
