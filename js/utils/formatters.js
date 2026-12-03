export function formatBDT(amount) {
  return `৳ ${Number(amount).toLocaleString("en-BD")}`;
}

export function renderStarRating(rating) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.5;
  let starsHtml = "";

  for (let i = 0; i < fullStars; i++) {
    starsHtml += `<i class="fa-solid fa-star text-amber-400 text-xs"></i>`;
  }
  if (hasHalf) {
    starsHtml += `<i class="fa-solid fa-star-half-stroke text-amber-400 text-xs"></i>`;
  }
  const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0);
  for (let i = 0; i < emptyStars; i++) {
    starsHtml += `<i class="fa-regular fa-star text-slate-300 text-xs"></i>`;
  }

  return `
    <div class="inline-flex items-center gap-1.5">
      <div class="flex items-center gap-0.5">${starsHtml}</div>
      <span class="font-semibold text-xs text-slate-700 dark:text-slate-200">${rating.toFixed(1)}</span>
    </div>
  `;
}

export function showToast(message, type = "success") {
  const toastContainer = document.getElementById("toast-container");
  if (!toastContainer) return;

  const toast = document.createElement("div");
  const bgClass =
    type === "success"
      ? "bg-purple-700 text-white shadow-lg shadow-purple-700/25"
      : type === "error"
      ? "bg-rose-600 text-white shadow-lg shadow-rose-600/25"
      : "bg-purple-950 text-white";

  const icon =
    type === "success"
      ? "fa-circle-check"
      : type === "error"
      ? "fa-circle-exclamation"
      : "fa-circle-info";

  toast.className = `flex items-center gap-3 px-4 py-3 rounded-xl shadow-xl text-sm font-medium transition-all duration-300 transform translate-y-2 opacity-0 ${bgClass}`;
  toast.innerHTML = `
    <i class="fa-solid ${icon} text-lg"></i>
    <span>${message}</span>
  `;

  toastContainer.appendChild(toast);

  // Trigger animation
  requestAnimationFrame(() => {
    toast.classList.remove("translate-y-2", "opacity-0");
  });

  setTimeout(() => {
    toast.classList.add("opacity-0", "translate-y-2");
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}
