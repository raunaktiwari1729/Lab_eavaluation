

// Handle Login
function handleLogin(event) {
    event.preventDefault();

    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value;

    // Validate email
    if (!isValidEmail(email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }

    // Validate password
    if (password.length < 6) {
        showNotification('Password must be at least 6 characters', 'error');
        return;
    }

    // Check if user exists
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);

    if (!user) {
        showNotification('Invalid email or password', 'error');
        return;
    }

    // Store user info
    quizState.currentUser = { name: user.name, email: user.email };
    localStorage.setItem('currentUser', JSON.stringify({ name: user.name, email: user.email }));

    showNotification(`Welcome back, ${user.name}!`, 'success');
    document.getElementById('loginForm').reset();

    setTimeout(() => {
        updateUserInterface();
        document.getElementById('home-tab').checked = true;
    }, 500);
}

// Handle Signup
function handleSignup(event) {
    event.preventDefault();

    const name = document.getElementById('signup-name').value.trim();
    const email = document.getElementById('signup-email').value.trim();
    const password = document.getElementById('signup-password').value;
    const confirm = document.getElementById('signup-confirm').value;
    const category = document.getElementById('signup-category').value;

    // Validate name
    if (name.length < 2) {
        showNotification('Name must be at least 2 characters', 'error');
        return;
    }

    // Validate email
    if (!isValidEmail(email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }

    // Validate password
    if (password.length < 6) {
        showNotification('Password must be at least 6 characters', 'error');
        return;
    }

    // Validate password confirmation
    if (password !== confirm) {
        showNotification('Passwords do not match', 'error');
        return;
    }

    // Validate category
    if (!category) {
        showNotification('Please select a preferred category', 'error');
        return;
    }

    // Save user
    const user = {
        name: name,
        email: email,
        password: password,
        category: category,
        registeredAt: new Date().toLocaleDateString()
    };

    let users = JSON.parse(localStorage.getItem('users') || '[]');

    // Check if email already exists
    if (users.some(u => u.email === email)) {
        showNotification('This email is already registered', 'error');
        return;
    }

    users.push(user);
    localStorage.setItem('users', JSON.stringify(users));
    quizState.currentUser = { name: name, email: email };
    localStorage.setItem('currentUser', JSON.stringify({ name: name, email: email }));

    showNotification(` Account created successfully! Welcome ${name}!`, 'success');
    document.getElementById('signupForm').reset();

    setTimeout(() => {
        updateUserInterface();
        document.getElementById('home-tab').checked = true;
    }, 500);
}
