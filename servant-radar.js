const RADAR_CHEERS = [
  "عاش يا {name}.. الرادار لقط الكشف وبدأ الرصد.",
  "تسلم إيدك يا {name}، أي حالة بتتسجل بتفرق في الصورة.",
  "الهمة عالية يا {name}.. حضور أو غياب، المهم الكشف يبقى مظبوط.",
  "شغل رايق يا {name}، مفيش اسم بيفلت منك.",
  "الله ينور يا {name}.. خطوة كمان وخلصنا رصد النهاردة."
];

const RADAR_MILESTONES = [
  "نص الكشف اتسجل يا {name}.. نفس قهوة وكمّل.",
  "قربنا نقفل الرصد يا {name}.. أحلى إنجاز بدون أي استعجال.",
  "يا سلام يا {name}، الكشف بقى واضح واللي غاب ليه عذره."
];

const RADAR_CLOSE_MESSAGES = [
  "قفلنا الكشف يا {name}.. تمام الرصد ومعتمد من لجنة الشاي.",
  "يعطيك العافية يا {name}، كل الأسماء اتحددت حالتها بنجاح."
];

function ensureRadarStyles() {
  if (document.getElementById("servant-radar-style")) return;
  const style = document.createElement("style");
  style.id = "servant-radar-style";
  style.textContent = `
    .radar-actor-chip {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 5px 11px;
      border-radius: 999px;
      background: #eef5f1;
      border: 1px solid #c9ddd2;
      color: #163f31;
      font-size: 13px;
      font-weight: 700;
    }
    .radar-actor-badge {
      padding: 2px 8px;
      border-radius: 999px;
      background: #194b3a;
      color: #f6f7f3;
      font-size: 11px;
      letter-spacing: 0.2px;
    }
    .radar-cheer-banner {
      position: fixed;
      top: 18px;
      inset-inline-start: 18px;
      z-index: 9999;
      max-width: min(92vw, 390px);
      padding: 12px 16px;
      border-radius: 14px;
      background: #194b3a;
      color: #f6f7f3;
      font-size: 14px;
      line-height: 1.5;
      box-shadow: 0 12px 28px rgba(0, 0, 0, 0.18);
      opacity: 0;
      transform: translateY(-10px);
      transition: opacity 0.25s ease, transform 0.25s ease;
      pointer-events: none;
    }
    .radar-cheer-banner.show {
      opacity: 1;
      transform: translateY(0);
    }
    @media print {
      .radar-actor-chip,
      .radar-cheer-banner {
        display: none !important;
      }
    }
  `;
  document.head.append(style);
}

function pickRandom(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function formatLine(template, name) {
  return template.replaceAll("{name}", name);
}

function resolveCurrentActorName() {
  const nameEl = document.querySelector("#current-user-name, [data-recorder-name]");
  if (nameEl && !nameEl.classList.contains("hidden")) {
    const domActor = (nameEl.textContent || "").trim();
    if (domActor) return domActor;
  }

  const stored = (
    sessionStorage.getItem("radar_actor_name") ||
    sessionStorage.getItem("user_name") ||
    ""
  ).trim();
  if (stored) return stored;

  const email = (sessionStorage.getItem("user_email") || "").trim();
  if (email.includes("@")) return email.split("@")[0];

  return "";
}

let cheerTimer = null;
function showRadarCheer(message, durationMs = 3400) {
  if (!message) return;
  ensureRadarStyles();
  let banner = document.getElementById("radar-cheer-banner");
  if (!banner) {
    banner = document.createElement("div");
    banner.id = "radar-cheer-banner";
    banner.className = "radar-cheer-banner";
    banner.setAttribute("role", "status");
    banner.setAttribute("aria-live", "polite");
    document.body.append(banner);
  }
  banner.textContent = message;
  requestAnimationFrame(() => banner.classList.add("show"));
  clearTimeout(cheerTimer);
  cheerTimer = setTimeout(() => banner.classList.remove("show"), durationMs);
}

function removeRadarActorBadge() {
  document.getElementById("radar-actor-chip")?.remove();
}

function mountRadarActorBadge(actorName) {
  const slot = document.querySelector("#radarActorSlot");
  const header =
    slot ||
    document.querySelector(".top .wrap .top-head") ||
    document.querySelector(".header");

  if (!actorName) {
    removeRadarActorBadge();
    return;
  }
  if (!header) return;

  ensureRadarStyles();

  let chip = document.getElementById("radar-actor-chip");
  if (!chip) {
    chip = document.createElement("div");
    chip.id = "radar-actor-chip";
    chip.className = "radar-actor-chip no-print";

    const nameSpan = document.createElement("span");
    nameSpan.className = "radar-actor-name";

    const badgeSpan = document.createElement("span");
    badgeSpan.className = "radar-actor-badge";
    badgeSpan.textContent = "رادار الخدمة";

    chip.append(nameSpan, badgeSpan);
    header.append(chip);
  }

  chip.querySelector(".radar-actor-name").textContent = actorName;
}

let recordedCount = 0;
let lastGreetedActor = "";

function registerRecordingAction(actorName) {
  if (!actorName) return;
  recordedCount += 1;
  if (recordedCount % 10 === 0) {
    showRadarCheer(formatLine(pickRandom(RADAR_MILESTONES), actorName));
  } else if (recordedCount === 1 || recordedCount % 5 === 0) {
    showRadarCheer(formatLine(pickRandom(RADAR_CHEERS), actorName));
  }
}

function setupRecordingCheers() {
  if (document.body.dataset.radarCheersBound === "1") return;
  document.body.dataset.radarCheersBound = "1";

  document.addEventListener("change", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLSelectElement)) return;
    if (!target.classList.contains("status-select") && !target.classList.contains("attendance-select")) return;
    if (!target.value) return;

    const actorName = resolveCurrentActorName();
    registerRecordingAction(actorName);
  });

  document.addEventListener("click", (event) => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;

    const closeBtn = target.closest("[data-close-attendance], #close-attendance-btn");
    if (closeBtn) {
      const actorName = resolveCurrentActorName();
      if (actorName) {
        showRadarCheer(formatLine(pickRandom(RADAR_CLOSE_MESSAGES), actorName), 4200);
      }
      return;
    }

    const rowBtn = target.closest("#rows button");
    if (!rowBtn) return;
    const label = (rowBtn.textContent || "").trim();
    if (label === "تسجيل حضور") {
      const actorName = resolveCurrentActorName();
      registerRecordingAction(actorName);
    }
  });
}

function refreshRadarActor(shouldGreet = false) {
  const actorName = resolveCurrentActorName();
  mountRadarActorBadge(actorName);

  if (!actorName) {
    lastGreetedActor = "";
    return;
  }

  if (shouldGreet && lastGreetedActor !== actorName && sessionStorage.getItem("radar-greeted") !== "1") {
    lastGreetedActor = actorName;
    sessionStorage.setItem("radar-greeted", "1");
    showRadarCheer(formatLine(pickRandom(RADAR_CHEERS), actorName), 3800);
  }
}

function initServantRadar() {
  setupRecordingCheers();
  refreshRadarActor(true);

  window.addEventListener("radar:actor-changed", () => {
    refreshRadarActor(true);
  });

  const nameEl = document.querySelector("#current-user-name");
  if (nameEl) {
    const observer = new MutationObserver(() => refreshRadarActor(true));
    observer.observe(nameEl, { childList: true, characterData: true, subtree: true, attributes: true });
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initServantRadar, { once: true });
} else {
  initServantRadar();
}
