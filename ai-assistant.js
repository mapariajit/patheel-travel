"use strict";
(function () {
  const endpoint = document.querySelector('meta[name="patheel-ai-endpoint"]')?.content.trim() || "";
  const style = document.createElement("style");
  style.textContent = `
    #patheel-ai-launch{position:fixed;right:18px;bottom:18px;z-index:1000;border:0;border-radius:999px;padding:15px 20px;background:#183d30;color:#fff;font:700 15px system-ui;box-shadow:0 5px 24px #0003;cursor:pointer}
    #patheel-ai-panel{position:fixed;right:18px;bottom:82px;z-index:1001;width:min(390px,calc(100vw - 24px));height:min(590px,calc(100dvh - 110px));background:#fff;border:1px solid #dce3d9;border-radius:16px;box-shadow:0 12px 42px #0003;display:none;flex-direction:column;overflow:hidden;color:#142820;font-family:system-ui}
    #patheel-ai-panel.open{display:flex}.pai-head{background:#183d30;color:white;padding:16px}.pai-head strong{display:block;font-size:17px}.pai-head small{color:#d8efad}.pai-log{padding:14px;overflow:auto;flex:1;background:#f6f5ee}.pai-msg{padding:10px 12px;margin:0 0 10px;border-radius:12px;max-width:92%;white-space:pre-wrap;overflow-wrap:anywhere;font-size:14px;line-height:1.5}.pai-user{background:#d8efad;margin-left:auto}.pai-bot{background:white;border:1px solid #dce3d9}.pai-form{display:flex;gap:8px;padding:12px;border-top:1px solid #dce3d9}.pai-form textarea{resize:none;min-height:44px;max-height:100px;flex:1;padding:10px;border:1px solid #cfd9ce;border-radius:8px;font:inherit}.pai-form button{border:0;border-radius:8px;background:#183d30;color:white;padding:0 14px;font-weight:700}.pai-note{padding:0 12px 10px;color:#66756c;font-size:11px}.pai-close{float:right;border:0;background:transparent;color:white;font-size:22px;cursor:pointer}
  `;
  document.head.appendChild(style);
  const launch = document.createElement("button");
  launch.id = "patheel-ai-launch";
  launch.type = "button";
  launch.textContent = "✦ Ask PATHEEL AI";
  launch.setAttribute("aria-label", "Open PATHEEL AI travel assistant");
  const panel = document.createElement("section");
  panel.id = "patheel-ai-panel";
  panel.setAttribute("aria-label", "PATHEEL AI travel concierge");
  panel.innerHTML = '<div class="pai-head"><button class="pai-close" type="button" aria-label="Close">×</button><strong>PATHEEL AI Concierge</strong><small>Travel ideas in English · हिंदी · मराठी</small></div><div class="pai-log" aria-live="polite"></div><form class="pai-form"><textarea maxlength="2000" required aria-label="Your travel question" placeholder="Where would you love to travel?"></textarea><button type="submit">Send</button></form><div class="pai-note">AI suggestions are indicative. Prices and availability need confirmation. Do not share sensitive documents or payment details.</div>';
  document.body.append(launch, panel);
  const log = panel.querySelector(".pai-log");
  const form = panel.querySelector("form");
  const input = form.querySelector("textarea");
  const send = form.querySelector("button[type=submit]");
  const history = [];
  function add(role, text) {
    const bubble = document.createElement("div");
    bubble.className = "pai-msg " + (role === "user" ? "pai-user" : "pai-bot");
    bubble.textContent = text;
    log.appendChild(bubble);
    log.scrollTop = log.scrollHeight;
  }
  add("assistant", "Namaste! I'm PATHEEL's travel assistant. Tell me your destination, dates, budget and travel interests. I can help shape an itinerary; our team confirms the final price and availability.");
  launch.addEventListener("click", () => panel.classList.toggle("open"));
  panel.querySelector(".pai-close").addEventListener("click", () => panel.classList.remove("open"));
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const message = input.value.trim();
    if (!message || send.disabled) return;
    add("user", message);
    history.push({ role: "user", content: message });
    input.value = "";
    if (!endpoint || !/^https:\/\//i.test(endpoint)) {
      add("assistant", "The AI service is not connected yet. PATHEEL's chat interface is ready, but the secure AI backend still needs deployment and its private API key configuration. You can contact our team on WhatsApp: +91 86238 93909.");
      return;
    }
    send.disabled = true;
    send.textContent = "…";
    try {
      const response = await fetch(endpoint.replace(/\/$/, "") + "/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history.slice(-8) })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "AI service unavailable.");
      const reply = String(data.reply || "Please try again.");
      history.push({ role: "assistant", content: reply });
      add("assistant", reply);
    } catch (error) {
      add("assistant", "Sorry, the AI service is temporarily unavailable. Please try again or contact PATHEEL on WhatsApp: +91 86238 93909.");
    } finally {
      send.disabled = false;
      send.textContent = "Send";
    }
  });
})();