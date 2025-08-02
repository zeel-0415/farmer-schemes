import { auth, database } from "./firebase-config.js";
import { ref, push, onValue, update } from "https://www.gstatic.com/firebasejs/10.5.0/firebase-database.js";
import { signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.5.0/firebase-auth.js";

// Run when DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  // ========== Display Admin Email ==========
  onAuthStateChanged(auth, (user) => {
    if (user) {
      const emailDisplay = document.getElementById("adminEmail");
      if (emailDisplay) {
        emailDisplay.textContent = `👤 ${user.email}`;
      }
    } else {
      window.location.href = "login.html"; // Redirect if not logged in
    }
  });

  // ========== Logout Button ==========
  const logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      signOut(auth)
        .then(() => {
          alert("Logged out successfully");
          window.location.href = "login.html";
        })
        .catch((error) => {
          console.error("Logout Error:", error);
        });
    });
  }

  // ========== Post Crop Info ==========
  document.getElementById("postCropBtn").addEventListener("click", () => {
    const cropName = document.getElementById("cropName").value.trim();
    const season = document.getElementById("season").value.trim();

    if (!cropName || !season) return alert("Please fill both crop name and season");

    push(ref(database, 'crops/'), {
      cropName,
      season,
      timestamp: Date.now()
    });

    alert("Crop posted!");
    document.getElementById("cropName").value = '';
    document.getElementById("season").value = '';
  });

  // ========== Post Government Scheme ==========
  document.getElementById("postSchemeBtn").addEventListener("click", () => {
    const title = document.getElementById("schemeTitle").value.trim();
    const desc = document.getElementById("schemeDesc").value.trim();

    if (!title || !desc) return alert("Please fill both scheme title and description");

    push(ref(database, 'schemes/'), {
      title,
      description: desc,
      timestamp: Date.now()
    });

    alert("Scheme posted!");
    document.getElementById("schemeTitle").value = '';
    document.getElementById("schemeDesc").value = '';
  });

  // ========== Approve Farmer Applications ==========
  const appsRef = ref(database, 'applications/');
  onValue(appsRef, (snapshot) => {
    const appsList = document.getElementById("applicationsList");
    appsList.innerHTML = '';
    const data = snapshot.val();
    if (data) {
      Object.entries(data).forEach(([key, value]) => {
        if (value.status === "pending") {
          const div = document.createElement("div");
          div.className = "application-card";
          div.innerHTML = `
            <p><strong>${value.username}</strong> applied for: ${value.scheme}</p>
            <button onclick="approve('${key}')">✅ Approve</button>
          `;
          appsList.appendChild(div);
        }
      });
    } else {
      appsList.innerHTML = "<p>No pending applications.</p>";
    }
  });
});

// ========== Approve Function ==========
window.approve = function (key) {
  update(ref(database, 'applications/' + key), {
    status: "approved"
  });
  alert("Application approved!");
};
