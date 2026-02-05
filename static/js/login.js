document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const loginBox = document.querySelector('.login-box');
    const userInfo = document.getElementById('userInfo');
    const logoutBtn = document.getElementById('logoutBtn');
    const messageDiv = document.getElementById('message');

    // Get CSRF token from the form
    function getCookie(name) {
        let cookieValue = null;
        if (document.cookie && document.cookie !== '') {
            const cookies = document.cookie.split(';');
            for (let i = 0; i < cookies.length; i++) {
                const cookie = cookies[i].trim();
                if (cookie.substring(0, name.length + 1) === (name + '=')) {
                    cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
                    break;
                }
            }
        }
        return cookieValue;
    }

    const csrftoken = getCookie('csrftoken');

    // Show message
    function showMessage(message, type) {
        messageDiv.textContent = message;
        messageDiv.className = 'message ' + type;
        messageDiv.style.display = 'block';
        
        if (type === 'success') {
            setTimeout(() => {
                messageDiv.style.display = 'none';
            }, 3000);
        }
    }

    // Display user information
    function displayUserInfo(userData) {
        document.getElementById('userName').textContent = userData.first_name || userData.username;
        document.getElementById('userUsername').textContent = userData.username;
        document.getElementById('userEmail').textContent = userData.email || 'Not provided';
        document.getElementById('userFirstName').textContent = userData.first_name || 'Not provided';
        document.getElementById('userLastName').textContent = userData.last_name || 'Not provided';
        
        loginBox.classList.add('hidden');
        userInfo.classList.remove('hidden');
    }

    // Hide user information and show login form
    function showLoginForm() {
        loginBox.classList.remove('hidden');
        userInfo.classList.add('hidden');
        loginForm.reset();
    }

    // Handle login form submission
    loginForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        const submitBtn = loginForm.querySelector('button[type="submit"]');
        
        // Disable button during request
        submitBtn.disabled = true;
        submitBtn.textContent = 'Logging in...';
        messageDiv.style.display = 'none';

        try {
            const response = await fetch('/api/auth/login/', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRFToken': csrftoken
                },
                credentials: 'include',
                body: JSON.stringify({
                    username: username,
                    password: password
                })
            });

            const data = await response.json();

            if (response.ok) {
                // Store token in localStorage
                localStorage.setItem('authToken', data.token);
                
                showMessage('Login successful!', 'success');
                
                // Display user information
                setTimeout(() => {
                    displayUserInfo(data.user);
                }, 500);
            } else {
                // Show error message
                const errorMessage = data.non_field_errors 
                    ? data.non_field_errors[0] 
                    : 'Login failed. Please check your credentials.';
                showMessage(errorMessage, 'error');
            }
        } catch (error) {
            console.error('Error:', error);
            showMessage('An error occurred. Please try again.', 'error');
        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Login';
        }
    });

    // Handle logout
    logoutBtn.addEventListener('click', async function() {
        const token = localStorage.getItem('authToken');
        
        logoutBtn.disabled = true;
        logoutBtn.textContent = 'Logging out...';

        try {
            const response = await fetch('/api/auth/logout/', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRFToken': csrftoken,
                    'Authorization': 'Token ' + token
                },
                credentials: 'include'
            });

            if (response.ok) {
                // Remove token from localStorage
                localStorage.removeItem('authToken');
                
                // Show login form
                showLoginForm();
                showMessage('Logged out successfully', 'success');
            }
        } catch (error) {
            console.error('Error:', error);
            showMessage('An error occurred during logout.', 'error');
        } finally {
            logoutBtn.disabled = false;
            logoutBtn.textContent = 'Logout';
        }
    });

    // Check if user is already logged in
    const token = localStorage.getItem('authToken');
    if (token) {
        // Verify token and get user info
        fetch('/api/auth/user/', {
            headers: {
                'Authorization': 'Token ' + token
            },
            credentials: 'include'
        })
        .then(response => {
            if (response.ok) {
                return response.json();
            } else {
                // Token invalid, remove it
                localStorage.removeItem('authToken');
                throw new Error('Invalid token');
            }
        })
        .then(data => {
            displayUserInfo(data);
        })
        .catch(error => {
            console.log('Not logged in or token invalid');
        });
    }
});
