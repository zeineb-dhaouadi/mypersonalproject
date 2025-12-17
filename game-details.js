// Wait for the DOM to fully load before executing
document.addEventListener('DOMContentLoaded', function() {
    // Retrieve selected game data from localStorage
    const gameData = localStorage.getItem('selectedGame');
    
    // If no game was selected, redirect back to collection page
    if (!gameData) {
        window.location.href = 'collection.html';
        return;
    }
    
    // Parse the JSON string into a game object
    const game = JSON.parse(gameData);
    
    // Populate game details in the HTML elements
    document.getElementById('gameName').textContent = game.name;
    document.getElementById('gameGenre').textContent = game.genre;
    document.getElementById('gameDescription').textContent = game.description;
    document.getElementById('gameImage').src = game.image;
    document.getElementById('gameImage').alt = game.name;
    
    // Extract video ID from the trailer URL
    // Handles both /embed/ and ?v= URL formats
    const videoId = game.trailer.split('/embed/')[1] || game.trailer.split('v=')[1];
    // Clean the video ID by removing any query parameters
    const cleanVideoId = videoId ? videoId.split('?')[0].split('&')[0] : '';
    
    // Set the "Watch Trailer" button to open YouTube video in new tab
    document.getElementById('watchTrailerBtn').href = `https://www.youtube.com/watch?v=${cleanVideoId}`;
    
    // Update the page title to include the game name
    document.title = `${game.name} - Game Tracker`;
});
