(() => {
  "use strict";

  const $ = (s) => document.querySelector(s);
  const looksEl = $("#looks");
  const statusEl = $("#status");
  const emptyEl = $("#empty");

  const SLOT_LABEL = {
    outer: "Outer", top: "Top", bottom: "Bottom", dress: "Dress",
    shoes: "Shoes", bag: "Bag", acc: "Acc", hat: "Hat", etc: "Etc",
  };
  const slotLabel = (s) => (s ? SLOT_LABEL[String(s).toLowerCase()] || String(s) : "Item");

  function el(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function shot(look) {
    const box = el("div", "shot");
    if (look.image) {
      const img = document.createElement("img");
      img.src = look.image;
      img.alt = look.concept ? look.concept + " AI 가상 피팅 착장" : "AI 가상 피팅 착장";
      img.loading = "lazy";
      img.referrerPolicy = "no-referrer";
      img.onerror = () => img.remove();
      box.appendChild(img);
    } else {
      box.appendChild(el("span", null, "LOOK"));
    }
    if (look.look_id) box.appendChild(el("span", "tag", look.look_id));
    box.appendChild(el("span", "ai", "AI 생성"));
    return box;
  }

  function lookCard(look) {
    const card = el("article", "look");
    card.appendChild(shot(look));

    const info = el("div", "info");
    info.appendChild(el("p", "concept", look.concept || "데일리 룩"));
    if (look.persona) info.appendChild(el("p", "persona", look.persona));

    const list = el("ul");
    (look.items || []).forEach((it) => {
      const li = el("li");
      li.appendChild(el("span", "slot", slotLabel(it.slot)));
      li.appendChild(el("span", "nm", it.name || it.title || ""));
      if (it.price_text) li.appendChild(el("span", "pr", it.price_text));
      list.appendChild(li);
    });
    if (list.children.length) info.appendChild(list);

    const acts = el("div", "acts");
    (look.links || []).forEach((l) => {
      if (!l || !l.url) return;
      const a = el("a", "btn", l.label || "상품 보기");
      a.href = l.url;
      a.rel = "nofollow sponsored noopener";
      acts.appendChild(a);
    });
    if (look.video_url) {
      const a = el("a", "btn alt", "영상 보기");
      a.href = look.video_url;
      a.rel = "noopener";
      acts.appendChild(a);
    }
    if (acts.children.length) info.appendChild(acts);
    card.appendChild(info);
    return card;
  }

  async function readJson(path) {
    const res = await fetch(path + "?ts=" + Date.now(), { cache: "no-store" });
    if (!res.ok) return null;
    return res.json();
  }

  async function boot() {
    let looks = [];
    let updated = "";
    let disclosure = "";

    try {
      const doc = await readJson("./looks.json");
      if (doc) {
        looks = Array.isArray(doc.looks) ? doc.looks : [];
        updated = doc.updated_at || "";
        disclosure = doc.disclosure || "";
      }
    } catch (e) { /* looks.json 없음/오류 */ }

    if (!looks.length) {
      try {
        const doc = await readJson("./products.json");
        if (doc) {
          updated = updated || doc.updated_at || "";
          disclosure = disclosure || doc.disclosure || "";
        }
      } catch (e) { /* products.json 없음/오류 */ }
    }

    if (disclosure) $("#disclosure").textContent = disclosure;
    if (updated) $("#updated").textContent = String(updated).slice(0, 10).replace(/-/g, ".") + " 업데이트";

    if (looks.length) {
      looksEl.replaceChildren(...looks.map(lookCard));
      if (statusEl) statusEl.hidden = true;
      if (emptyEl) emptyEl.hidden = true;
    }
    // 룩이 없으면 HTML의 '첫 룩 준비 중' 안내를 그대로 둔다(빈 점선 박스는 띄우지 않는다).
  }

  boot();
})();
