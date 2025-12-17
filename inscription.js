// Wait for the DOM to fully load before executing
document.addEventListener('DOMContentLoaded', function() {
    // Get the signup form element
    const signupForm = document.getElementById('signupForm');
    
    // Check if form exists on the page
    if(signupForm){
        // Add submit event listener to the form
        signupForm.addEventListener('submit', function(e){
            // Prevent default form submission (page reload)
            e.preventDefault();
            
            // Get and trim input values
            const username = document.getElementById('username').value.trim();
            const email = document.getElementById('email').value.trim();
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirmPassword').value;
            const msg = document.getElementById('signupMsg');

            // Validate username length (minimum 2 characters)
            if (username.length < 2) {
                msg.textContent = "Username too short.";
                msg.className = "text-danger";
            } 
            // Validate email format using regex
            else if(!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)){
                msg.textContent = "Invalid email format.";
                msg.className = "text-danger";
            } 
            // Validate password length (minimum 6 characters)
            else if(password.length < 6){
                msg.textContent = "Password must have at least 6 characters.";
                msg.className = "text-danger";
            } 
            // Check if passwords match
            else if(password !== confirmPassword){
                msg.textContent = "Passwords do not match.";
                msg.className = "text-danger";
            } 
            // All validations passed
            else {
                // Retrieve existing users from localStorage or create empty object
                const users = JSON.parse(localStorage.getItem('gameTracker_users') || '{}');
                
                // Check if username already exists
                if (users[username]) {
                    msg.textContent = "Username already exists. Please choose another.";
                    msg.className = "text-danger";
                } else {
                    // Save new user account to localStorage
                    users[username] = { email, password };
                    localStorage.setItem('gameTracker_users', JSON.stringify(users));
                    
                    // Show success message
                    msg.textContent = "Account created!";
                    msg.className = "text-success";
                    
                    // Clear form fields
                    signupForm.reset();
                    
                    // Redirect to login page after 2 seconds
                    setTimeout(() => {
                        window.location.href = "connexion.html";
                    }, 2000);
                }
            }
        });
    }
});
