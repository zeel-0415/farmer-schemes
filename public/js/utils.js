export const showToast = (msg) => {
  Toastify({
    text: msg,
    duration: 3000,
    gravity: "top",
    position: "center",
    backgroundColor: "#4CAF50",
  }).showToast();
};

export const showSpinner = () => {
  document.getElementById("spinner").classList.remove("hidden");
};

export const hideSpinner = () => {
  document.getElementById("spinner").classList.add("hidden");
};
