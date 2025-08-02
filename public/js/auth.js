import { auth } from './firebase-config.js';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword
} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';

const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');

const showMessage = (text) => {
  const message = document.getElementById('message');
  if (message) message.innerText = text;
};

window.register = async function () {
  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();

  if (!email || !password) {
    showMessage("❌ Please enter both email and password.");
    return;
  }

  try {
    await createUserWithEmailAndPassword(auth, email, password);
    showMessage('✅ Registered successfully!');
  } catch (error) {
    showMessage('❌ ' + error.message);
  }
};

window.login = async function () {
  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();

  if (!email || !password) {
    showMessage("❌ Please enter both email and password.");
    return;
  }

  try {
    await signInWithEmailAndPassword(auth, email, password);
    showMessage('✅ Logged in!');

    setTimeout(() => {
      // Role-based redirect
      if (email === "admin@gmail.com") {
        window.location.href = "admin-dashboard.html";
      } else {
        window.location.href = "user-dashboard.html";
      }
    }, 1000);
  } catch (error) {
    showMessage('❌ ' + error.message);
  }
};
