/* UltraPic Token Login - popup logic (MV3 service-worker-free, all via chrome.scripting) */
const $ = (id) => document.getElementById(id);

function status(msg, isError = false) {
  $("status").textContent = msg;
  $("status").style.color = isError ? "#ff8080" : "#9fd89f";
}

async function activeTab() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  return tab;
}

function isUltrapic(url) {
  return !!url && /https?:\/\/([a-z0-9-]+\.)*ultrapic\.com/i.test(url);
}

const APPLY_IN_PAGE = function (token, userJson, clear) {
  if (clear) {
    localStorage.removeItem("userToken");
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    location.reload();
    return "cleared";
  }
  localStorage.setItem("userToken", token);
  if (userJson) {
    try {
      JSON.parse(userJson);
      localStorage.setItem("user", userJson);
    } catch (e) {
      /* ignore malformed user json, token alone usually works */
    }
  }
  localStorage.removeItem("token");
  location.reload();
  return "ok";
};

async function apply(token, userJson, clear = false) {
  const tab = await activeTab();
  if (!isUltrapic(tab && tab.url)) {
    status("Open https://www.ultrapic.com/app/ in this tab first.", true);
    return;
  }
  try {
    const [res] = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      world: "MAIN",
      func: APPLY_IN_PAGE,
      args: [token || "", userJson || null, clear],
    });
    if (clear) {
      status("Logged out. Page reloaded.");
    } else {
      status("Token set. Page reloaded as that account.");
      await remember(token);
    }
  } catch (e) {
    status("Error: " + e.message, true);
  }
}

async function remember(token) {
  if (!token) return;
  const { tokens = [] } = await chrome.storage.local.get("tokens");
  const next = [token, ...tokens.filter((t) => t !== token)].slice(0, 20);
  await chrome.storage.local.set({ tokens: next });
  renderSaved();
}

async function renderSaved() {
  const { tokens = [] } = await chrome.storage.local.get("tokens");
  const box = $("saved");
  box.innerHTML = "";
  if (!tokens.length) return;
  const head = document.createElement("label");
  head.textContent = "Saved tokens";
  box.appendChild(head);
  tokens.forEach((tok, i) => {
    const row = document.createElement("div");
    row.className = "item";

    const use = document.createElement("button");
    use.className = "use";
    use.textContent = "Use";
    use.onclick = () => {
      $("token").value = tok;
      apply(tok, null, false);
    };

    const label = document.createElement("span");
    label.className = "tok";
    label.textContent = tok.slice(0, 18) + "...";

    const del = document.createElement("button");
    del.className = "del";
    del.textContent = "x";
    del.onclick = async () => {
      const { tokens = [] } = await chrome.storage.local.get("tokens");
      tokens.splice(i, 1);
      await chrome.storage.local.set({ tokens });
      renderSaved();
    };

    row.appendChild(use);
    row.appendChild(label);
    row.appendChild(del);
    box.appendChild(row);
  });
}

$("login").addEventListener("click", () => {
  const token = $("token").value.trim();
  if (!token) { status("Paste a userToken first.", true); return; }
  apply(token, $("userJson").value.trim() || null, false);
});

$("logout").addEventListener("click", () => apply(null, null, true));

renderSaved();
