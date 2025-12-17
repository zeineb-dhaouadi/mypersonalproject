// Check if user is logged in
const currentUser = localStorage.getItem('gameTracker_currentUser');
if (!currentUser) {
    // Redirect to login page if not logged in
    window.location.href = 'connexion.html';
}

// Function to switch tabs (accessible globally)
function switchToTab(tabName) {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabButtons.forEach(btn => btn.classList.remove('active'));
    tabContents.forEach(content => content.classList.remove('active'));
    
    const targetBtn = document.querySelector(`.tab-btn[data-tab="${tabName}"]`);
    if (targetBtn) targetBtn.classList.add('active');
    
    document.getElementById(tabName).classList.add('active');
}

// Storage keys - now user-specific
const WISHLIST_KEY = `gameTracker_wishlist_${currentUser}`;
const LIKED_KEY = `gameTracker_liked_${currentUser}`;

// Load games from localStorage
function loadGames(key) {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
}

// Save games to localStorage
function saveGames(key, games) {
    localStorage.setItem(key, JSON.stringify(games));
}

// Initialize
let wishlistGames = loadGames(WISHLIST_KEY);
let likedGames = loadGames(LIKED_KEY);

// Pre-populated available games
const availableGames = [
    { 
        name: "Red Dead Redemption 2", 
        genre: "Adventure", 
        image: "../assets/rdr2.jpg",
        description: "An epic tale of life in America's unforgiving heartland. The game's vast and atmospheric world will also provide the foundation for a brand new online multiplayer experience.",
        trailer: "https://www.youtube.com/watch?v=gmA6MrX81z4"
    },
    { 
        name: "Minecraft", 
        genre: "Sandbox", 
        image: "../assets/mc.jpg",
        description: "Minecraft is a game about placing blocks and going on adventures. Explore randomly generated worlds and build amazing things from the simplest of homes to the grandest of castles.",
        trailer: "https://www.youtube.com/watch?v=MmB9b5njVbA"
    },
    { 
        name: "Biped", 
        genre: "Adventure", 
        image: "../assets/Biped.jpg",
        description: "A cute and charming co-op adventure where you control two bipedal robots working together to overcome various challenges and puzzles.",
        trailer: "https://www.youtube.com/watch?v=smlef-jkmuQ"
    },
    { 
        name: "Cyberpunk 2077", 
        genre: "RPG", 
        image: "../assets/cyberpunk.jpeg",
        description: "An open-world, action-adventure story set in Night City, a megalopolis obsessed with power, glamour and body modification. You play as V, a mercenary outlaw going after a one-of-a-kind implant.",
        trailer: "https://www.youtube.com/watch?v=8X2kIfS6fb8"
    },
    { 
        name: "Phasmophobia", 
        genre: "Horror", 
        image: "../assets/phasmophobia.jpg",
        description: "A 4 player online co-op psychological horror where you and your team members of paranormal investigators will enter haunted locations filled with paranormal activity and gather as much evidence as possible.",
        trailer: "https://www.youtube.com/watch?v=adFNARIHlOs"
    },
    { 
        name: "R.E.P.O.", 
        genre: "Action", 
        image: "../assets/repo.jpeg",
        description: "An intense action-packed game where you repossess items from dangerous locations. Fast-paced gameplay with strategic elements.",
        trailer: "https://www.youtube.com/watch?v=oSfoK8eSeD8"
    },
    { 
        name: "Shift Happens", 
        genre: "Puzzle", 
        image: "../assets/shifthappens.jpg",
        description: "A cooperative platformer where two players control characters that can shift their mass between each other. Work together to solve puzzles and overcome obstacles.",
        trailer: "https://www.youtube.com/watch?v=wdjOSxpsiQo"
    },
    { 
        name: "The Finals", 
        genre: "Action", 
        image: "../assets/the finals.jpg",
        description: "A free-to-play multiplayer first-person shooter with fully destructible environments. Compete in high-stakes tournaments with dynamic gameplay.",
        trailer: "https://www.youtube.com/watch?v=wtubUGD2M-4"
    },
    { 
        name: "Valorant", 
        genre: "Shooter", 
        image: "../assets/valorant.jpeg",
        description: "A 5v5 character-based tactical FPS where precise gunplay meets unique agent abilities. Plan and execute strategies with your team to win rounds.",
        trailer: "https://www.youtube.com/watch?v=IhhjcB2ZjIM"
    }
];

let filteredGames = [...availableGames];

// Render available games
function renderAvailableGames() {
    const container = document.getElementById('availableGames');
    
    if (filteredGames.length === 0) {
        container.innerHTML = '<div class="empty-message">No games found.</div>';
    } else {
        container.innerHTML = filteredGames.map((game, index) => {
            const inWishlist = wishlistGames.some(g => g.name === game.name);
            const inLiked = likedGames.some(g => g.name === game.name);
            const isAdded = inWishlist || inLiked;
            const gameIndex = availableGames.findIndex(g => g.name === game.name);
            
            return `
                <div class="game-card available-game-card" onclick="openGameDetails(${gameIndex})">
                    ${!isAdded ? `<button class="btn-add-plus" onclick="showAddMenu(event, '${game.name}', '${game.genre}', '${game.image}')">+</button>` : ''}
                    ${isAdded ? `<span class="added-badge">${inWishlist ? '✓ Wishlist' : '✓ Liked'}</span>` : ''}
                    <img src="${game.image}" alt="${game.name}" class="game-image">
                    <h3>${game.name}</h3>
                    <p>Genre: ${game.genre}</p>
                </div>
            `;
        }).join('');
    }
}

// Open game details
function openGameDetails(index) {
    const game = availableGames[index];
    localStorage.setItem('selectedGame', JSON.stringify(game));
    window.location.href = 'game-details.html';
}

// Show add menu
function showAddMenu(event, name, genre, image) {
    event.stopPropagation();
    
    // Remove any existing menu
    const existingMenu = document.querySelector('.add-menu');
    if (existingMenu) existingMenu.remove();
    
    // Create menu
    const menu = document.createElement('div');
    menu.className = 'add-menu';
    menu.innerHTML = `
        <button class="menu-option" onclick="addToWishlistFromMenu('${name}', '${genre}', '${image}')">Add to Wishlist</button>
        <button class="menu-option" onclick="addToLikedFromMenu('${name}', '${genre}', '${image}')">Add to Liked</button>
    `;
    
    // Position menu
    const button = event.target;
    const rect = button.getBoundingClientRect();
    menu.style.position = 'fixed';
    menu.style.top = `${rect.bottom + 5}px`;
    menu.style.left = `${rect.left}px`;
    
    document.body.appendChild(menu);
    
    // Close menu when clicking outside
    setTimeout(() => {
        document.addEventListener('click', function closeMenu(e) {
            if (!menu.contains(e.target)) {
                menu.remove();
                document.removeEventListener('click', closeMenu);
            }
        });
    }, 0);
}

// Add to wishlist from menu
function addToWishlistFromMenu(name, genre, image) {
    addToWishlist(name, genre, image);
    document.querySelector('.add-menu')?.remove();
}

// Add to liked from menu
function addToLikedFromMenu(name, genre, image) {
    addToLiked(name, genre, image);
    document.querySelector('.add-menu')?.remove();
}

// Add game to wishlist from available games
function addToWishlist(name, genre, image) {
    const game = { name, genre, image };
    wishlistGames.push(game);
    saveGames(WISHLIST_KEY, wishlistGames);
    renderAvailableGames();
    renderGames();
}

// Add game to liked from available games
function addToLiked(name, genre, image) {
    const game = { name, genre, image };
    likedGames.push(game);
    saveGames(LIKED_KEY, likedGames);
    renderAvailableGames();
    renderGames();
}

// Render games to the list
function renderGames() {
    const wishlistContainer = document.getElementById('wishlistGames');
    const likedContainer = document.getElementById('likedGames');

    // Render Wishlist
    if (wishlistGames.length === 0) {
        wishlistContainer.innerHTML = '<div class="empty-message">No games in your wishlist yet.</div>';
    } else {
        wishlistContainer.innerHTML = wishlistGames.map((game, index) => `
            <div class="game-list-item">
                <h4>${game.name}</h4>
                <div class="list-actions">
                    <button class="btn-list-action" onclick="moveToLiked(${index})">Like</button>
                    <button class="btn-list-action btn-list-remove" onclick="removeFromWishlist(${index})">Remove</button>
                </div>
            </div>
        `).join('');
    }

    // Render Liked
    if (likedGames.length === 0) {
        likedContainer.innerHTML = '<div class="empty-message">No liked games yet.</div>';
    } else {
        likedContainer.innerHTML = likedGames.map((game, index) => `
            <div class="game-list-item">
                <h4>${game.name}</h4>
                <div class="list-actions">
                    <button class="btn-list-action" onclick="moveToWishlist(${index})">Wishlist</button>
                    <button class="btn-list-action btn-list-remove" onclick="removeFromLiked(${index})">Remove</button>
                </div>
            </div>
        `).join('');
    }
}

// Add game to wishlist
function addGame(name, genre) {
    const game = { name, genre };
    wishlistGames.push(game);
    saveGames(WISHLIST_KEY, wishlistGames);
    renderGames();
}

// Move game from wishlist to liked
function moveToLiked(index) {
    const game = wishlistGames.splice(index, 1)[0];
    likedGames.push(game);
    saveGames(WISHLIST_KEY, wishlistGames);
    saveGames(LIKED_KEY, likedGames);
    renderAvailableGames();
    renderGames();
}

// Move game from liked to wishlist
function moveToWishlist(index) {
    const game = likedGames.splice(index, 1)[0];
    wishlistGames.push(game);
    saveGames(WISHLIST_KEY, wishlistGames);
    saveGames(LIKED_KEY, likedGames);
    renderAvailableGames();
    renderGames();
}

// Remove from wishlist
function removeFromWishlist(index) {
    if (confirm('Are you sure you want to remove this game from your wishlist?')) {
        wishlistGames.splice(index, 1);
        saveGames(WISHLIST_KEY, wishlistGames);
        renderAvailableGames();
        renderGames();
    }
}

// Remove from liked
function removeFromLiked(index) {
    if (confirm('Are you sure you want to remove this game from your liked list?')) {
        likedGames.splice(index, 1);
        saveGames(LIKED_KEY, likedGames);
        renderAvailableGames();
        renderGames();
    }
}

// Tab switching
document.addEventListener('DOMContentLoaded', function() {
    // Display welcome message
    document.getElementById('welcomeUser').textContent = `Welcome, ${currentUser}!`;
    
    // Logout button
    document.getElementById('logoutBtn').addEventListener('click', function() {
        if (confirm('Are you sure you want to logout?')) {
            localStorage.removeItem('gameTracker_currentUser');
            window.location.href = 'connexion.html';
        }
    });
    
    // Search functionality
    const searchBar = document.getElementById('searchBar');
    const genreFilter = document.getElementById('genreFilter');
    
    function filterGames() {
        const searchTerm = searchBar.value.toLowerCase();
        const selectedGenre = genreFilter.value;
        
        filteredGames = availableGames.filter(game => {
            const matchesSearch = game.name.toLowerCase().includes(searchTerm) || 
                                 game.genre.toLowerCase().includes(searchTerm);
            const matchesGenre = !selectedGenre || game.genre === selectedGenre;
            return matchesSearch && matchesGenre;
        });
        renderAvailableGames();
    }
    
    searchBar.addEventListener('input', filterGames);
    genreFilter.addEventListener('change', filterGames);
    
    // Initial render
    renderAvailableGames();
    renderGames();
});
