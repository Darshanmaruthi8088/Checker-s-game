// Game State
const gameState = {
  mode: null, // 'friend' or 'computer'
  currentSlide: 'modeSlide',
  player1: {
    name: 'Player 1',
    emoji: '😎',
    color: '#ef4444',
    message: 'Ready to win!',
    pieces: 12
  },
  player2: {
    name: 'Player 2',
    emoji: '🤖',
    color: '#3b82f6',
    message: 'Let\'s play!',
    pieces: 12
  },
  aiDifficulty: null,
  board: [],
  currentPlayer: 1,
  selectedPiece: null,
  validMoves: [],
  mustJump: false,
  gameOver: false,
  chatMessages: []
};

// Initialize the game
function init() {
  setupModeSelection();
  setupPlayer1Form();
  setupPlayer2Form();
  setupChatSystem();
  setupGameBoard();
}

// Mode Selection
function setupModeSelection() {
  const modeButtons = document.querySelectorAll('.mode-btn');
  modeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      gameState.mode = btn.dataset.mode;
      navigateToSlide('player1Slide');
    });
  });
}

// Player 1 Form Setup
function setupPlayer1Form() {
  const nameInput = document.getElementById('player1Name');
  const emojiButtons = document.querySelectorAll('#player1Emoji .emoji-btn');
  const colorButtons = document.querySelectorAll('#player1Color .color-btn');
  const messageInput = document.getElementById('player1Message');
  const continueBtn = document.getElementById('player1Continue');

  // Default selections
  emojiButtons[0].classList.add('selected');
  colorButtons[0].classList.add('selected');

  emojiButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      emojiButtons.forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      gameState.player1.emoji = btn.dataset.emoji;
    });
  });

  colorButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      colorButtons.forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      gameState.player1.color = btn.dataset.color;
    });
  });

  continueBtn.addEventListener('click', () => {
    const name = nameInput.value.trim();
    if (!name) {
      alert('Please enter your name!');
      return;
    }
    gameState.player1.name = name;
    gameState.player1.message = messageInput.value.trim() || 'Ready to win!';
    navigateToSlide('player2Slide');
    setupPlayer2SlideForMode();
  });
}

// Player 2 Form Setup
function setupPlayer2Form() {
  const nameInput = document.getElementById('player2Name');
  const emojiButtons = document.querySelectorAll('#player2Emoji .emoji-btn');
  const colorButtons = document.querySelectorAll('#player2Color .color-btn');
  const messageInput = document.getElementById('player2Message');
  const difficultyButtons = document.querySelectorAll('.difficulty-btn');
  const continueBtn = document.getElementById('player2Continue');

  emojiButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      emojiButtons.forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      gameState.player2.emoji = btn.dataset.emoji;
    });
  });

  colorButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      colorButtons.forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      gameState.player2.color = btn.dataset.color;
    });
  });

  difficultyButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      difficultyButtons.forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      gameState.aiDifficulty = btn.dataset.difficulty;
    });
  });

  continueBtn.addEventListener('click', () => {
    if (gameState.mode === 'friend') {
      const name = nameInput.value.trim();
      if (!name) {
        alert('Please enter your name!');
        return;
      }
      gameState.player2.name = name;
      gameState.player2.message = messageInput.value.trim() || 'Let\'s play!';
    } else {
      if (!gameState.aiDifficulty) {
        alert('Please select AI difficulty!');
        return;
      }
      gameState.player2.name = 'Computer';
      gameState.player2.emoji = '🤖';
      gameState.player2.message = 'Calculating moves...';
    }
    startGame();
  });
}

function setupPlayer2SlideForMode() {
  const title = document.getElementById('player2Title');
  const nameLabel = document.getElementById('player2NameLabel');
  const emojiGroup = document.getElementById('player2EmojiGroup');
  const colorGroup = document.getElementById('player2ColorGroup');
  const messageGroup = document.getElementById('player2MessageGroup');
  const aiGroup = document.getElementById('aiDifficultyGroup');
  const emojiButtons = document.querySelectorAll('#player2Emoji .emoji-btn');
  const colorButtons = document.querySelectorAll('#player2Color .color-btn');

  if (gameState.mode === 'computer') {
    title.textContent = 'AI Setup';
    nameLabel.textContent = 'AI Difficulty';
    emojiGroup.style.display = 'none';
    colorGroup.style.display = 'none';
    messageGroup.style.display = 'none';
    aiGroup.style.display = 'block';
    document.getElementById('player2Name').style.display = 'none';
  } else {
    title.textContent = 'Player 2 Setup';
    nameLabel.textContent = 'Your Name';
    emojiGroup.style.display = 'block';
    colorGroup.style.display = 'block';
    messageGroup.style.display = 'block';
    aiGroup.style.display = 'none';
    document.getElementById('player2Name').style.display = 'block';
    
    // Set default selections for player 2 (different from player 1)
    emojiButtons.forEach(b => b.classList.remove('selected'));
    emojiButtons[1].classList.add('selected');
    gameState.player2.emoji = emojiButtons[1].dataset.emoji;
    
    colorButtons.forEach(b => b.classList.remove('selected'));
    colorButtons[1].classList.add('selected');
    gameState.player2.color = colorButtons[1].dataset.color;
  }
}

// Navigation
function navigateToSlide(slideId) {
  const currentSlide = document.querySelector('.slide.active');
  const nextSlide = document.getElementById(slideId);
  
  if (currentSlide) {
    currentSlide.classList.remove('active');
  }
  
  setTimeout(() => {
    nextSlide.classList.add('active');
    gameState.currentSlide = slideId;
  }, 100);
}

// Start Game
function startGame() {
  navigateToSlide('gameSlide');
  updatePlayerProfiles();
  initializeBoard();
  renderBoard();
  updateTurnIndicator();
}

function updatePlayerProfiles() {
  document.getElementById('player1Avatar').textContent = gameState.player1.emoji;
  document.getElementById('player1DisplayName').textContent = gameState.player1.name;
  document.getElementById('player1DisplayMessage').textContent = gameState.player1.message;
  document.getElementById('player1Score').textContent = gameState.player1.pieces;
  
  document.getElementById('player2Avatar').textContent = gameState.player2.emoji;
  document.getElementById('player2DisplayName').textContent = gameState.player2.name;
  document.getElementById('player2DisplayMessage').textContent = gameState.player2.message;
  document.getElementById('player2Score').textContent = gameState.player2.pieces;
}

// Board Setup
function setupGameBoard() {
  const board = document.getElementById('board');
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const square = document.createElement('div');
      square.classList.add('square');
      square.classList.add((row + col) % 2 === 0 ? 'light' : 'dark');
      square.dataset.row = row;
      square.dataset.col = col;
      
      if ((row + col) % 2 !== 0) {
        square.classList.add('playable');
        square.addEventListener('click', handleSquareClick);
      }
      
      board.appendChild(square);
    }
  }
}

function initializeBoard() {
  gameState.board = [];
  for (let row = 0; row < 8; row++) {
    gameState.board[row] = [];
    for (let col = 0; col < 8; col++) {
      gameState.board[row][col] = null;
    }
  }
  
  // Place Player 1 pieces (bottom)
  for (let row = 5; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      if ((row + col) % 2 !== 0) {
        gameState.board[row][col] = { player: 1, king: false };
      }
    }
  }
  
  // Place Player 2 pieces (top)
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 8; col++) {
      if ((row + col) % 2 !== 0) {
        gameState.board[row][col] = { player: 2, king: false };
      }
    }
  }
  
  gameState.currentPlayer = 1;
  gameState.selectedPiece = null;
  gameState.validMoves = [];
  gameState.mustJump = false;
  gameState.gameOver = false;
  gameState.player1.pieces = 12;
  gameState.player2.pieces = 12;
}

function renderBoard() {
  const squares = document.querySelectorAll('.square.playable');
  squares.forEach(square => {
    const row = parseInt(square.dataset.row);
    const col = parseInt(square.dataset.col);
    const piece = gameState.board[row][col];
    
    // Clear existing piece
    square.innerHTML = '';
    square.classList.remove('selected', 'valid-move', 'valid-jump');
    
    // Add piece if exists
    if (piece) {
      const pieceDiv = document.createElement('div');
      pieceDiv.classList.add('piece');
      if (piece.king) {
        pieceDiv.classList.add('king');
      }
      pieceDiv.style.backgroundColor = piece.player === 1 ? gameState.player1.color : gameState.player2.color;
      square.appendChild(pieceDiv);
    }
  });
  
  updateScores();
}

function updateScores() {
  document.getElementById('player1Score').textContent = gameState.player1.pieces;
  document.getElementById('player2Score').textContent = gameState.player2.pieces;
}

function updateTurnIndicator() {
  const indicator = document.getElementById('turnIndicator');
  const player1Profile = document.getElementById('player1Profile');
  const player2Profile = document.getElementById('player2Profile');
  
  if (gameState.currentPlayer === 1) {
    indicator.textContent = `${gameState.player1.name}'s Turn`;
    player1Profile.classList.add('active-turn');
    player2Profile.classList.remove('active-turn');
  } else {
    indicator.textContent = `${gameState.player2.name}'s Turn`;
    player2Profile.classList.add('active-turn');
    player1Profile.classList.remove('active-turn');
  }
}

// Game Logic
function handleSquareClick(e) {
  if (gameState.gameOver) return;
  if (gameState.mode === 'computer' && gameState.currentPlayer === 2) return;
  
  const square = e.currentTarget;
  const row = parseInt(square.dataset.row);
  const col = parseInt(square.dataset.col);
  const piece = gameState.board[row][col];
  
  // If a piece is already selected
  if (gameState.selectedPiece) {
    const move = gameState.validMoves.find(m => m.row === row && m.col === col);
    if (move) {
      movePiece(gameState.selectedPiece, move);
      return;
    }
  }
  
  // Select a piece
  if (piece && piece.player === gameState.currentPlayer) {
    selectPiece(row, col);
  }
}

function selectPiece(row, col) {
  gameState.selectedPiece = { row, col };
  gameState.validMoves = getValidMoves(row, col);
  
  // Check if any piece can jump
  const allJumps = getAllJumps(gameState.currentPlayer);
  if (allJumps.length > 0) {
    gameState.mustJump = true;
    // Filter only jump moves for this piece
    gameState.validMoves = gameState.validMoves.filter(m => m.isJump);
    if (gameState.validMoves.length === 0) {
      // This piece can't jump, must select a different piece
      gameState.selectedPiece = null;
      setGameStatus('You must capture! Select a piece that can jump.');
      return;
    }
  }
  
  renderBoard();
  highlightValidMoves();
}

function getValidMoves(row, col) {
  const piece = gameState.board[row][col];
  const moves = [];
  
  if (!piece) return moves;
  
  const directions = [];
  if (piece.player === 1 || piece.king) {
    directions.push([-1, -1], [-1, 1]); // Up-left, Up-right
  }
  if (piece.player === 2 || piece.king) {
    directions.push([1, -1], [1, 1]); // Down-left, Down-right
  }
  
  // Regular moves
  directions.forEach(([dRow, dCol]) => {
    const newRow = row + dRow;
    const newCol = col + dCol;
    if (isValidPosition(newRow, newCol) && !gameState.board[newRow][newCol]) {
      moves.push({ row: newRow, col: newCol, isJump: false });
    }
  });
  
  // Jump moves
  directions.forEach(([dRow, dCol]) => {
    const jumpRow = row + dRow * 2;
    const jumpCol = col + dCol * 2;
    const middleRow = row + dRow;
    const middleCol = col + dCol;
    
    if (isValidPosition(jumpRow, jumpCol) && 
        !gameState.board[jumpRow][jumpCol] &&
        gameState.board[middleRow][middleCol] &&
        gameState.board[middleRow][middleCol].player !== piece.player) {
      moves.push({ 
        row: jumpRow, 
        col: jumpCol, 
        isJump: true,
        capturedRow: middleRow,
        capturedCol: middleCol
      });
    }
  });
  
  return moves;
}

function getAllJumps(player) {
  const jumps = [];
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const piece = gameState.board[row][col];
      if (piece && piece.player === player) {
        const moves = getValidMoves(row, col).filter(m => m.isJump);
        if (moves.length > 0) {
          jumps.push({ row, col, moves });
        }
      }
    }
  }
  return jumps;
}

function isValidPosition(row, col) {
  return row >= 0 && row < 8 && col >= 0 && col < 8;
}

function highlightValidMoves() {
  const selectedSquare = document.querySelector(`[data-row="${gameState.selectedPiece.row}"][data-col="${gameState.selectedPiece.col}"]`);
  selectedSquare.classList.add('selected');
  
  gameState.validMoves.forEach(move => {
    const square = document.querySelector(`[data-row="${move.row}"][data-col="${move.col}"]`);
    square.classList.add(move.isJump ? 'valid-jump' : 'valid-move');
  });
}

function movePiece(from, to) {
  const piece = gameState.board[from.row][from.col];
  gameState.board[to.row][to.col] = piece;
  gameState.board[from.row][from.col] = null;
  
  let continueJumping = false;
  
  // Handle capture
  if (to.isJump) {
    gameState.board[to.capturedRow][to.capturedCol] = null;
    if (piece.player === 1) {
      gameState.player2.pieces--;
    } else {
      gameState.player1.pieces--;
    }
    
    // Check for multiple jumps
    gameState.selectedPiece = { row: to.row, col: to.col };
    const additionalJumps = getValidMoves(to.row, to.col).filter(m => m.isJump);
    if (additionalJumps.length > 0) {
      gameState.validMoves = additionalJumps;
      continueJumping = true;
      setGameStatus('Multiple jump! Continue capturing.');
    }
  }
  
  // Check for king promotion
  if (!piece.king) {
    if (piece.player === 1 && to.row === 0) {
      piece.king = true;
      setGameStatus(`${gameState.player1.name} got a King! 👑`);
    } else if (piece.player === 2 && to.row === 7) {
      piece.king = true;
      setGameStatus(`${gameState.player2.name} got a King! 👑`);
    }
  }
  
  renderBoard();
  
  if (continueJumping) {
    highlightValidMoves();
    return;
  }
  
  gameState.selectedPiece = null;
  gameState.validMoves = [];
  gameState.mustJump = false;
  
  // Check for win
  if (checkWin()) {
    return;
  }
  
  // Switch turns
  gameState.currentPlayer = gameState.currentPlayer === 1 ? 2 : 1;
  updateTurnIndicator();
  setGameStatus('');
  
  // AI move
  if (gameState.mode === 'computer' && gameState.currentPlayer === 2) {
    setTimeout(makeAIMove, 800);
  }
}

function makeAIMove() {
  const allPieces = [];
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const piece = gameState.board[row][col];
      if (piece && piece.player === 2) {
        const moves = getValidMoves(row, col);
        if (moves.length > 0) {
          allPieces.push({ row, col, moves });
        }
      }
    }
  }
  
  if (allPieces.length === 0) {
    endGame(1);
    return;
  }
  
  // Check for forced jumps
  const jumpers = allPieces.filter(p => p.moves.some(m => m.isJump));
  const piecesToConsider = jumpers.length > 0 ? jumpers : allPieces;
  
  let selectedPiece, selectedMove;
  
  if (gameState.aiDifficulty === 'easy') {
    // Random move
    selectedPiece = piecesToConsider[Math.floor(Math.random() * piecesToConsider.length)];
    const validMoves = jumpers.length > 0 ? selectedPiece.moves.filter(m => m.isJump) : selectedPiece.moves;
    selectedMove = validMoves[Math.floor(Math.random() * validMoves.length)];
  } else if (gameState.aiDifficulty === 'medium') {
    // Prefer jumps and kings
    const scoredPieces = piecesToConsider.map(p => {
      let score = 0;
      p.moves.forEach(m => {
        if (m.isJump) score += 10;
        if (m.row === 7) score += 5; // Near king row
      });
      return { ...p, score };
    });
    scoredPieces.sort((a, b) => b.score - a.score);
    selectedPiece = scoredPieces[0];
    const validMoves = jumpers.length > 0 ? selectedPiece.moves.filter(m => m.isJump) : selectedPiece.moves;
    selectedMove = validMoves[0];
  } else {
    // Hard: Strategic play
    const scoredPieces = piecesToConsider.map(p => {
      let bestScore = -1000;
      let bestMove = null;
      p.moves.forEach(m => {
        let score = 0;
        if (m.isJump) score += 15;
        if (m.row === 7) score += 8;
        if (m.col === 0 || m.col === 7) score += 3; // Edge pieces
        if (m.row > 3) score += 5; // Advance
        if (score > bestScore) {
          bestScore = score;
          bestMove = m;
        }
      });
      return { ...p, score: bestScore, bestMove };
    });
    scoredPieces.sort((a, b) => b.score - a.score);
    selectedPiece = scoredPieces[0];
    selectedMove = selectedPiece.bestMove;
  }
  
  gameState.selectedPiece = { row: selectedPiece.row, col: selectedPiece.col };
  gameState.validMoves = selectedPiece.moves;
  movePiece(gameState.selectedPiece, selectedMove);
}

function checkWin() {
  if (gameState.player1.pieces === 0) {
    endGame(2);
    return true;
  }
  if (gameState.player2.pieces === 0) {
    endGame(1);
    return true;
  }
  
  // Check if current player has any valid moves
  let hasValidMoves = false;
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const piece = gameState.board[row][col];
      if (piece && piece.player === gameState.currentPlayer) {
        if (getValidMoves(row, col).length > 0) {
          hasValidMoves = true;
          break;
        }
      }
    }
    if (hasValidMoves) break;
  }
  
  if (!hasValidMoves) {
    endGame(gameState.currentPlayer === 1 ? 2 : 1);
    return true;
  }
  
  return false;
}

function endGame(winner) {
  gameState.gameOver = true;
  const modal = document.getElementById('gameOverModal');
  const modalIcon = document.getElementById('modalIcon');
  const modalTitle = document.getElementById('modalTitle');
  const modalMessage = document.getElementById('modalMessage');
  const modalStats = document.getElementById('modalStats');
  
  const winnerData = winner === 1 ? gameState.player1 : gameState.player2;
  const loserData = winner === 1 ? gameState.player2 : gameState.player1;
  
  modalIcon.textContent = winnerData.emoji;
  modalTitle.textContent = 'Victory!';
  modalMessage.textContent = `${winnerData.name} wins!`;
  modalStats.innerHTML = `
    <div style="margin-bottom: 10px;"><strong>${winnerData.name}</strong> - ${winnerData.pieces} pieces remaining</div>
    <div><strong>${loserData.name}</strong> - ${loserData.pieces} pieces remaining</div>
  `;
  
  modal.classList.add('active');
}

function setGameStatus(message) {
  document.getElementById('gameStatus').textContent = message;
}

// Chat System
function setupChatSystem() {
  const chatInput = document.getElementById('chatInput');
  const chatSend = document.getElementById('chatSend');
  const chatToggle = document.getElementById('chatToggle');
  const chatSection = document.getElementById('chatSection');
  
  chatSend.addEventListener('click', sendMessage);
  chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      sendMessage();
    }
  });
  
  chatToggle.addEventListener('click', () => {
    chatSection.classList.toggle('collapsed');
    chatToggle.textContent = chatSection.classList.contains('collapsed') ? '◀' : '▼';
  });
}

function sendMessage() {
  const chatInput = document.getElementById('chatInput');
  const message = chatInput.value.trim();
  
  if (!message) return;
  
  const playerData = gameState.currentPlayer === 1 ? gameState.player1 : gameState.player2;
  
  gameState.chatMessages.push({
    player: gameState.currentPlayer,
    name: playerData.name,
    emoji: playerData.emoji,
    message: message,
    timestamp: Date.now()
  });
  
  renderChatMessages();
  chatInput.value = '';
}

function renderChatMessages() {
  const chatMessages = document.getElementById('chatMessages');
  chatMessages.innerHTML = '';
  
  gameState.chatMessages.forEach(msg => {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('chat-message', `player${msg.player}`);
    messageDiv.innerHTML = `
      <div class="message-sender">${msg.emoji} ${msg.name}</div>
      <div class="message-text">${msg.message}</div>
    `;
    chatMessages.appendChild(messageDiv);
  });
  
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Modal Actions
function setupModalActions() {
  const playAgain = document.getElementById('playAgain');
  const mainMenu = document.getElementById('mainMenu');
  const modal = document.getElementById('gameOverModal');
  
  playAgain.addEventListener('click', () => {
    modal.classList.remove('active');
    initializeBoard();
    renderBoard();
    updateTurnIndicator();
    gameState.chatMessages = [];
    renderChatMessages();
    setGameStatus('');
  });
  
  mainMenu.addEventListener('click', () => {
    modal.classList.remove('active');
    navigateToSlide('modeSlide');
    gameState.chatMessages = [];
    renderChatMessages();
  });
}

// Initialize everything
init();
setupModalActions();