// Wait for the DOM to fully load before executing
document.addEventListener('DOMContentLoaded', function() {
    // Get the login form element
    const loginForm = document.getElementById('loginForm');
    
    // Check if form exists on the page
    if(loginForm){
        // Add submit event listener to the form
        loginForm.addEventListener('submit', function(e){
            // Prevent default form submission (page reload)
            e.preventDefault();
            
            // Get and trim input values
            const username = document.getElementById('loginUsername').value.trim();
            const password = document.getElementById('loginPassword').value;
            const msg = document.getElementById('loginMsg');

            // Validate username length (minimum 2 characters)
            if (username.length < 2) {
                msg.textContent = "Please enter your username or email.";
                msg.className = "text-danger";
            } 
            // Validate password length (minimum 6 characters)
            else if(password.length < 6){
                msg.textContent = "Password must have at least 6 characters.";
                msg.className = "text-danger";
            } 
            // Proceed with login validation
            else {
                // Retrieve existing users from localStorage
                const users = JSON.parse(localStorage.getItem('gameTracker_users') || '{}');
                
                // Check if username exists and password matches
                if (users[username] && users[username].password === password) {
                    // Set current logged-in user in localStorage
                    localStorage.setItem('gameTracker_currentUser', username);
                    
                    // Show success message
                    msg.textContent = "Login successful";
                    msg.className = "text-success";
                    
                    // Redirect to collection page after 1.5 seconds
                    setTimeout(function() {
                        window.location.href = "collection.html";
                    }, 1500);
                } else {
                    // Show error message for invalid credentials
                    msg.textContent = "Invalid username or password.";
                    msg.className = "text-danger";
                }
            }
        });
    }
});
