// Function to clear the input field when cross (×) is clicked
function clearField(fieldId) {
    document.getElementById(fieldId).value = '';
  }
  
  // Function to toggle password visibility
  function togglePasswordVisibility(passwordFieldId) {
    const passwordField = document.getElementById(passwordFieldId);
    const type = passwordField.type === "password" ? "text" : "password";
    passwordField.type = type;
  }
  
  // Get the forms
  const loginForm = document.getElementById('login-form');
  const signupForm = document.getElementById('signup-form');
  
  // Get the switch buttons
  const switchToSignup = document.getElementById('switch-to-signup');
  const switchToLogin = document.getElementById('switch-to-login');
  
  // Event listener for switching to Sign Up form
  switchToSignup.addEventListener('click', () => {
    loginForm.style.display = 'none';  // Hide login form
    signupForm.style.display = 'block';  // Show sign up form
  });
  
  // Event listener for switching to Login form
  switchToLogin.addEventListener('click', () => {
    signupForm.style.display = 'none';  // Hide sign up form
    loginForm.style.display = 'block';  // Show login form
  });
  document.getElementById("signup-form").addEventListener("submit", function(e) {
    const password = document.getElementById("new-password").value;
    const confirmPassword = document.getElementById("confirm-password").value;
  
    if (password !== confirmPassword) {
      alert("Passwords do not match.");
      e.preventDefault();
    }
  });
  
    