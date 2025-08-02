// js/user.js
import { auth, database } from "./firebase-config.js";
import {
  ref,
  push,
  onValue
} from "https://www.gstatic.com/firebasejs/10.5.0/firebase-database.js";
import { signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.5.0/firebase-auth.js";

// Display user email in header
onAuthStateChanged(auth, (user) => {
  if (user) {
    document.getElementById("userEmail").textContent = user.email;
  } else {
    window.location.href = "login.html"; // redirect to login if not logged in
  }
});

// Logout function
window.logout = function () {
  signOut(auth)
    .then(() => {
      alert("Logged out successfully.");
      window.location.href = "login.html";
    })
    .catch((error) => {
      console.error("Logout error:", error);
    });
};

// Load Crops
onValue(ref(database, "crops/"), (snapshot) => {
  const cropList = document.getElementById("cropList");
  cropList.innerHTML = "";
  const data = snapshot.val();
  if (data) {
    Object.values(data).forEach((item) => {
      const li = document.createElement("li");
      li.textContent = `${item.cropName} (${item.season})`;
      cropList.appendChild(li);
    });
  }
});

// Load Schemes
onValue(ref(database, "schemes/"), (snapshot) => {
  const schemeList = document.getElementById("schemeList");
  const schemeSelect = document.getElementById("schemeSelect");

  schemeList.innerHTML = "";
  schemeSelect.innerHTML = "";

  const data = snapshot.val();
  if (data) {
    Object.entries(data).forEach(([key, value]) => {
      const li = document.createElement("li");
      li.textContent = `${value.title}: ${value.description}`;
      schemeList.appendChild(li);

      const option = document.createElement("option");
      option.value = value.title;
      option.textContent = value.title;
      schemeSelect.appendChild(option);
    });
  }
});

// Apply for Scheme
document.getElementById("applyBtn").addEventListener("click", () => {
  const username = document.getElementById("username").value.trim();
  const scheme = document.getElementById("schemeSelect").value;

  if (!username || !scheme) return alert("Please enter your name and select a scheme.");

  push(ref(database, "applications/"), {
    username,
    scheme,
    status: "pending",
    timestamp: Date.now()
  });

  alert("Application submitted!");
});

// Show User Applications (filter by name)
document.getElementById("username").addEventListener("input", () => {
  const name = document.getElementById("username").value.trim();
  const myList = document.getElementById("myApplications");
  myList.innerHTML = "";

  if (name.length < 3) return;

  onValue(ref(database, "applications/"), (snapshot) => {
    const data = snapshot.val();
    myList.innerHTML = "";
    if (data) {
      Object.values(data).forEach((app) => {
        if (app.username === name) {
          const li = document.createElement("li");
          li.textContent = `Scheme: ${app.scheme} - Status: ${app.status}`;
          myList.appendChild(li);
        }
      });
    }
  });
});
