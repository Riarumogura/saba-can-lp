/* 鯖缶 LP — フォーム送信・UTM取得・GA4イベント・診断モック演出 */

/* ---------- UTMパラメータの取得 ---------- */

function getUtmParams() {
  const params = new URLSearchParams(location.search);
  return {
    utm_source: params.get("utm_source") || "",
    utm_medium: params.get("utm_medium") || "",
    utm_campaign: params.get("utm_campaign") || "",
  };
}

/* ---------- フォーム送信(Netlify Forms AJAX) ---------- */

document.querySelectorAll("[data-signup]").forEach((form) => {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const status = form.querySelector(".form-status");
    const button = form.querySelector("button[type=submit]");

    status.className = "form-status";
    status.textContent = "";

    button.disabled = true;
    button.textContent = "送信中…";

    const data = new FormData(form);
    Object.entries(getUtmParams()).forEach(([key, value]) => data.append(key, value));

    try {
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(data).toString(),
      });

      if (res.ok) {
        status.classList.add("success");
        status.textContent = "登録ありがとうございます！β版のご案内をお待ちください。";
        form.querySelector("input[type=email]").value = "";
        if (typeof gtag === "function") {
          gtag("event", "form_submit_success", getUtmParams());
        }
      } else {
        status.classList.add("error");
        status.textContent = "送信に失敗しました。時間をおいてもう一度お試しください。";
      }
    } catch {
      status.classList.add("error");
      status.textContent = "通信エラーが発生しました。電波の良い場所でもう一度お試しください。";
    } finally {
      button.disabled = false;
      button.textContent = "β版の先行案内を受け取る";
    }
  });
});

/* ---------- 診断モックのスクロール演出 ---------- */

const panel = document.querySelector("[data-diagnosis]");
if (panel) {
  const steps = panel.querySelectorAll("[data-step]");
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const reveal = () => {
    steps.forEach((step, i) => {
      setTimeout(() => step.classList.add("visible"), reduceMotion ? 0 : 500 * i);
    });
  };

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          reveal();
          io.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    io.observe(panel);
  } else {
    reveal();
  }
}

/* ---------- モバイル追従CTA(ヒーローを過ぎたら表示) ---------- */

const stickyCta = document.querySelector("[data-sticky-cta]");
const hero = document.querySelector(".hero");
if (stickyCta && hero && "IntersectionObserver" in window) {
  stickyCta.hidden = false;
  new IntersectionObserver(
    (entries) => {
      stickyCta.classList.toggle("show", !entries[0].isIntersecting);
    },
    { threshold: 0 }
  ).observe(hero);
}
