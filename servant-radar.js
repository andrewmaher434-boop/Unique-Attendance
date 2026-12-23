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
      margin-top: 10px;
      padding: 6px 12px;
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
  const domActor = document.querySelector("#current-user-name, [data-recorder-name]")?.textContent?.trim();
  if (domActor) return domActor;

  const stored =
    sessionStorage.getItem("radar_actor_name") ||
    localStorage.getItem("radar_actor_name") ||
    sessionStorage.getItem("user_name") ||
    "";
  if (stored.trim()) return stored.trim();

  const email = (sessionStorage.getItem("user_email") || localStorage.getItem("user_email") || "").trim();
  if (email.includes("@")) return email.split("@")[0];

  return "مسؤول الكشف";
}

let cheerTimer = null;
function showRadarCheer(message, durationMs = 3400) {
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

function mountRadarActorBadge(actorName) {
  const header = document.querySelector(".header");
  if (!header) return;

  let chip = document.getElementById("radar-actor-chip");
  if (!chip) {
    chip = document.createElement("div");
    chip.id = "radar-actor-chip";
    chip.className = "radar-actor-chip";
    chip.classList.add("no-print");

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

function trackRecordingCheers(actorName) {
  let recordedCount = 0;

  document.addEventListener("change", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLSelectElement)) return;
    if (!target.classList.contains("status-select") && !target.classList.contains("attendance-select")) return;
    if (!target.value) return;

    recordedCount += 1;
    if (recordedCount % 10 === 0) {
      showRadarCheer(formatLine(pickRandom(RADAR_MILESTONES), actorName));
    } else if (recordedCount === 1 || recordedCount % 5 === 0) {
      showRadarCheer(formatLine(pickRandom(RADAR_CHEERS), actorName));
    }
  });

  document.addEventListener("click", (event) => {
    const btn = event.target instanceof Element ? event.target.closest("[data-close-attendance], #close-attendance-btn") : null;
    if (!btn) return;
    showRadarCheer(formatLine(pickRandom(RADAR_CLOSE_MESSAGES), actorName), 4200);
  });
}

function initServantRadar() {
  const actorName = resolveCurrentActorName();
  mountRadarActorBadge(actorName);
  trackRecordingCheers(actorName);

  if (sessionStorage.getItem("radar-greeted") !== "1") {
    sessionStorage.setItem("radar-greeted", "1");
    showRadarCheer(formatLine(pickRandom(RADAR_CHEERS), actorName), 3800);
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initServantRadar, { once: true });
} else {
  initServantRadar();
}
