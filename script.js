// ===== LOGIN CHECK =====
const username = localStorage.getItem("username");
if (!username && window.location.pathname.includes("index.html")) {
  window.location.href = "login.html";
}

// ===== DISPLAY USERNAME =====
document.getElementById("usernameDisplay").innerText = username;

// ===== DISPLAY PROFILE PIC =====
const profilePicEl = document.getElementById("profilePic");
profilePicEl.src = localStorage.getItem("profilePic") || "default-avatar.png";

// ===== CHANGE PROFILE PICTURE =====
const changePicBtn = document.getElementById("changePicBtn");
const changePicInput = document.getElementById("changePic");

changePicBtn.onclick = () => changePicInput.click();
changePicInput.onchange = (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const url = URL.createObjectURL(file);
  profilePicEl.src = url;
  localStorage.setItem("profilePic", url);
};

// ===== LOGOUT =====
document.getElementById("logoutBtn").onclick = () => {
  localStorage.clear();
  window.location.href = "login.html";
};

// ===== NAVIGATION (Home / Upload) =====
const feed = document.getElementById("feed");
const uploadSection = document.getElementById("upload");
document.getElementById("homeBtn").onclick = () => {
  uploadSection.classList.add("hidden");
  feed.classList.remove("hidden");
};
document.getElementById("uploadBtn").onclick = () => {
  feed.classList.add("hidden");
  uploadSection.classList.remove("hidden");
};

// ===== CATEGORY FILTER =====
const filter = document.getElementById("categoryFilter");
filter.onchange = () => {
  const value = filter.value;
  document.querySelectorAll(".card").forEach(card => {
    card.style.display =
      value === "all" || card.dataset.category === value
        ? "block"
        : "none";
  });
};

// ===== VIDEO UPLOAD =====
document.getElementById("postBtn").onclick = () => {
  const file = document.getElementById("videoFile").files[0];
  const title = document.getElementById("videoTitle").value;
  const category = document.getElementById("videoCategory").value;

  if (!file || !title) {
    alert("Fill all fields");
    return;
  }

  const url = URL.createObjectURL(file);

  const card = document.createElement("div");
  card.className = "card";
  card.dataset.category = category;
  card.innerHTML = `<h3>${title}</h3><video src="${url}" controls></video>`;
  feed.appendChild(card);

  // Reset form
  document.getElementById("videoFile").value = "";
  document.getElementById("videoTitle").value = "";

  uploadSection.classList.add("hidden");
  feed.classList.remove("hidden");
};
