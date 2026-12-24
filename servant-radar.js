const RADAR_PROFILES = {
  "minalovemirna67@gmail.com": { name: "ميرنا", badge: "رادار الخدمة" },
  "youstinazarif23@gmail.com": { name: "يوستينا", badge: "رادار الخدمة" },
  "remonda.rauof.aziz@gmail.com": { name: "ريموندا", badge: "رئيسة جمهورية الخدمة" },
  "andrew.maher@evapharma.com": { name: "أندرو", badge: "نائب الليدر ومهندس البرنامج" },
  "andrewmaher434@gmail.com": { name: "أندرو", badge: "نائب الليدر ومهندس البرنامج" }
};

const RADAR_GREETINGS = [
  "أهلاً يا {name}.. الرادار جاهز والكشف تحت المراقبة.",
  "نورت الخدمة يا {name}، يلا نبدأ رصد بهدوء.",
  "الرادار فتح عينه يا {name}.. أي اسم هيتسجل في لحظته."
];

const ARCHITECT_CHEERS = [
  "المهندس دخل.. الكود شغال والرادار بيحيي صاحبه.",
  "أوامرك يا أندرو.. نائب الليدر حاضر والبرنامج تحت السيطرة.",
  "تسلم إيدك يا أندرو، اللي بنى النظام عارف يظبط كشفه.",
  "الرادار شغال بروح مهندسه.. كل حركة مرصودة."
];

const RADAR_CHEERS = [
  "عاش يا {name}.. الرادار لقط الكشف وبدأ الرصد.",
  "تسلم إيدك يا {name}، أي حالة بتتسجل بتفرق في الصورة.",
  "الهمة عالية يا {name}.. حضور أو غياب، المهم الكشف يبقى مظبوط.",
  "شغل رايق يا {name}، مفيش اسم بيفلت منك.",
  "الله ينور يا {name}.. خطوة كمان وخلصنا رصد النهاردة."
];

const LEADER_CHEERS = [
  "الليدر دخلت.. الكشف اتعدل لوحده من الهيبة.",
  "أوامرك يا ريموندا، الرادار شغال والأسماء في الصف.",
  "الليدر بتتابع.. يعني مفيش غلطة تعدي النهاردة.",
  "تسلم إيدك يا ريموندا، نص الفريق حاسس إنك واقفة وراه."
];

const RADAR_MILESTONES = [
  "نص الكشف اتسجل يا {name}.. نفس قهوة وكمّل.",
  "قربنا نقفل الرصد يا {name}.. أحلى إنجاز بدون أي استعجال.",
  "يا سلام يا {name}، الكشف بقى واضح واللي غاب ليه عذره."
];

const RADAR_UNDO_MESSAGES = [
  "رجّعناها تاني يا {name}.. ولا يهمك، التعديل اتسجل.",
  "تم إلغاء الحضور يا {name}، الكشف اتحدث في ثانية."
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
    .radar-actor-chip.is-leader {
      background: #fff6e5;
      border-color: #e6c27a;
      color: #6b4300;
    }
    .radar-actor-chip.is-leader .radar-actor-badge {
      background: #9a5b00;
      color: #fffdf7;
    }
    .radar-actor-chip.is-architect {
      background: #e9f2f7;
      border-color: #9ec0d4;
      color: #143b52;
    }
    .radar-actor-chip.is-architect .radar-actor-badge {
      background: #1b5273;
      color: #f4f9fc;
    }
    .radar-cheer-banner {
      position: fixed;
      top: 50%;
      left: 50%;
      z-index: 9999;
      width: min(92vw, 620px);
      padding: 22px 28px;
      border-radius: 18px;
      background: #194b3a;
      color: #f6f7f3;
      font-size: clamp(20px, 3.2vw, 30px);
      font-weight: 800;
      text-align: center;
      line-height: 1.5;
      box-shadow: 0 20px 48px rgba(0, 0, 0, 0.35);
      opacity: 0;
      transform: translate(-50%, -42%);
      transition: opacity 0.25s ease, transform 0.25s ease;
      pointer-events: none;
    }
    .radar-cheer-banner.is-leader {
      background: #5c3a00;
      color: #fffdf7;
    }
    .radar-cheer-banner.is-architect {
      background: #16425b;
      color: #f4f9fc;
    }
    .radar-cheer-banner.show {
      opacity: 1;
      transform: translate(-50%, -50%);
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

function resolveActorContext() {
  const email = (sessionStorage.getItem("radar_actor_email") || "").trim().toLowerCase();
  const profile = RADAR_PROFILES[email];

  const nameEl = document.querySelector("#current-user-name, [data-recorder-name]");
  const domName = nameEl && !nameEl.classList.contains("hidden")
    ? (nameEl.textContent || "").trim()
    : "";

  const name =
    profile?.name ||
    (sessionStorage.getItem("radar_actor_name") || "").trim() ||
    domName ||
    (email.includes("@") ? email.split("@")[0] : "");

  if (!name) {
    return { name: "", badge: "", email: "", isLeader: false, isArchitect: false };
  }

  const badge =
    profile?.badge ||
    (sessionStorage.getItem("radar_actor_badge") || "").trim() ||
    "رادار الخدمة";

  const isLeader = email === "remonda.rauof.aziz@gmail.com";
  const isArchitect =
    email === "andrew.maher@evapharma.com" || email === "andrewmaher434@gmail.com";

  return { name, badge, email, isLeader, isArchitect };
}

let cheerTimer = null;
function showRadarCheer(message, durationMs = 3400, actor = null) {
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
  banner.classList.toggle("is-leader", Boolean(actor?.isLeader));
  banner.classList.toggle("is-architect", Boolean(actor?.isArchitect && !actor?.isLeader));
  banner.textContent = message;
  requestAnimationFrame(() => banner.classList.add("show"));
  clearTimeout(cheerTimer);
  cheerTimer = setTimeout(() => banner.classList.remove("show"), durationMs);
}

function removeRadarActorBadge() {
  document.getElementById("radar-actor-chip")?.remove();
}

function mountRadarActorBadge(actor) {
  const slot = document.querySelector("#radarActorSlot");
  const header =
    slot ||
    document.querySelector(".top .wrap .top-head") ||
    document.querySelector(".header");

  if (!actor.name) {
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

    chip.append(nameSpan, badgeSpan);
    header.append(chip);
  }

  chip.classList.toggle("is-leader", actor.isLeader);
  chip.classList.toggle("is-architect", actor.isArchitect && !actor.isLeader);
  chip.querySelector(".radar-actor-name").textContent = actor.name;
  chip.querySelector(".radar-actor-badge").textContent = actor.badge;
}

let recordedCount = 0;
let lastGreetedKey = "";

function pickCheerPool(actor) {
  if (actor.isLeader) return LEADER_CHEERS;
  if (actor.isArchitect) return ARCHITECT_CHEERS;
  return RADAR_CHEERS;
}

function registerRecordingAction(actor) {
  if (!actor.name) return;
  recordedCount += 1;
  if (recordedCount % 10 === 0) {
    showRadarCheer(formatLine(pickRandom(RADAR_MILESTONES), actor.name), 3600, actor);
  } else if (recordedCount === 1 || recordedCount % 5 === 0) {
    showRadarCheer(formatLine(pickRandom(pickCheerPool(actor)), actor.name), 3400, actor);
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

    registerRecordingAction(resolveActorContext());
  });

  document.addEventListener("click", (event) => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;

    const closeBtn = target.closest("[data-close-attendance], #close-attendance-btn");
    if (closeBtn) {
      const actor = resolveActorContext();
      if (actor.name) {
        showRadarCheer(formatLine(pickRandom(RADAR_CLOSE_MESSAGES), actor.name), 4200, actor);
      }
      return;
    }

    const rowBtn = target.closest("#rows button");
    if (!rowBtn) return;
    const label = (rowBtn.textContent || "").trim();
    const actor = resolveActorContext();
    if (!actor.name) return;

    if (label === "تسجيل حضور") {
      registerRecordingAction(actor);
    } else if (label === "إلغاء الحضور") {
      showRadarCheer(formatLine(pickRandom(RADAR_UNDO_MESSAGES), actor.name), 2600, actor);
    }
  });
}

function refreshRadarActor(shouldGreet = false) {
  const actor = resolveActorContext();
  mountRadarActorBadge(actor);

  if (!actor.name) {
    lastGreetedKey = "";
    return;
  }

  const greetKey = `${actor.email || actor.name}:${sessionStorage.getItem("radar-greeted") || ""}`;
  if (shouldGreet && lastGreetedKey !== greetKey && sessionStorage.getItem("radar-greeted") !== "1") {
    lastGreetedKey = `${actor.email || actor.name}:1`;
    sessionStorage.setItem("radar-greeted", "1");
    const pool = actor.isLeader ? LEADER_CHEERS : actor.isArchitect ? ARCHITECT_CHEERS : RADAR_GREETINGS;
    showRadarCheer(formatLine(pickRandom(pool), actor.name), 3800, actor);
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
