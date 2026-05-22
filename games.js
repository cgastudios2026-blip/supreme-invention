// Games Management
const GAMES = [
    {
        id: 'snake',
        name: 'Snake Game',
        description: 'Classic snake game. Use arrow keys to move.',
        icon: 'bxs-snake',
        difficulty: 'Medium'
    },
    {
        id: 'flappy',
        name: 'Flappy Bird',
        description: 'Navigate through pipes. Tap to flap!',
        icon: 'bxs-bird',
        difficulty: 'Hard'
    },
    {
        id: 'pong',
        name: 'Pong',
        description: 'Two-player paddle game. Classic arcade!',
        icon: 'bxs-cricket-ball',
        difficulty: 'Medium'
    },
    {
        id: 'tetris',
        name: 'Tetris',
        description: 'Stack blocks and clear lines.',
        icon: 'bxs-shape',
        difficulty: 'Hard'
    },
    {
        id: 'tictactoe',
        name: 'Tic Tac Toe',
        description: 'Play against AI opponent.',
        icon: 'bxs-grid',
        difficulty: 'Easy'
    },
    {
        id: 'memory',
        name: 'Memory Game',
        description: 'Match pairs of cards. Test your memory!',
        icon: 'bxs-brain',
        difficulty: 'Easy'
    },
    {
        id: 'breakout',
        name: 'Breakout',
        description: 'Break bricks with a paddle and ball.',
        icon: 'bxs-brick',
        difficulty: 'Medium'
    },
    {
        id: 'spaceshooter',
        name: 'Space Shooter',
        description: 'Shoot enemies from space. Arrow keys to move, Space to shoot.',
        icon: 'bxs-star',
        difficulty: 'Hard'
    },
    {
        id: '2048',
        name: '2048',
        description: 'Combine tiles to reach 2048!',
        icon: 'bxs-math',
        difficulty: 'Medium'
    }
];

document.addEventListener('DOMContentLoaded', () => {
    loadGames();
});

function loadGames() {
    const gamesGrid = document.getElementById('gamesGrid');
    if (!gamesGrid) return;
    
    gamesGrid.innerHTML = GAMES.map(game => `
        <div class="game-card" onclick="openGameModal('${game.id}')">
            <div class="game-card-header">
                <div class="game-icon">
                    <i class='bx ${game.icon}'></i>
                </div>
                <h3 class="game-title">${game.name}</h3>
                <p class="game-description">${game.description}</p>
            </div>
            <div class="game-card-body">
                <div class="game-meta">
                    <span><i class='bx bxs-bar-chart-alt'></i> ${game.difficulty}</span>
                    <span><i class='bx bxs-star'></i> 4.8/5</span>
                </div>
            </div>
            <div class="game-card-footer">
                <button class="btn btn-primary" style="width: 100%;">
                    <i class='bx bxs-play'></i> Play
                </button>
            </div>
        </div>
    `).join('');
}

let selectedGame = null;

function openGameModal(gameId) {
    selectedGame = GAMES.find(g => g.id === gameId);
    if (!selectedGame) return;
    
    const modal = document.getElementById('gameModal');
    const title = document.getElementById('modalGameTitle');
    const content = document.getElementById('modalGameContent');
    
    title.textContent = selectedGame.name;
    content.innerHTML = `
        <p>${selectedGame.description}</p>
        <div style="margin-top: 1rem; padding: 1rem; background: rgba(99, 102, 241, 0.1); border-radius: 0.5rem; border-left: 3px solid var(--primary-color);">
            <strong>Difficulty:</strong> ${selectedGame.difficulty}
        </div>
    `;
    
    modal.classList.add('active');
}

function closeGameModal() {
    const modal = document.getElementById('gameModal');
    modal.classList.remove('active');
}

function launchGame() {
    if (!selectedGame) return;
    
    // Create game iframe or load game page
    window.open(`games/${selectedGame.id}.html`, '_blank');
}

document.getElementById('gameModal')?.addEventListener('click', (e) => {
    if (e.target.id === 'gameModal') {
        closeGameModal();
    }
});
