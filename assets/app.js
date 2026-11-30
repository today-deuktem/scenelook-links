(() => {
    const $ = (s) => document.querySelector(s);
    const looksEl = $("#looks");
    const emptyEl = $("#empty");

   const SLOT_LABEL = {
         outer: "Outer", top: "Top", bottom: "Bottom", dress: "Dress",
         shoes: "Shoes", bag: "Bag", acc: "Acc", hat: "Hat", etc: "Etc",
   };

   function slotLabel(slot) {
         if (!slot) return "Item";
         return SLOT_LABEL[String(slot).toLowerCase()] || String(slot);
   }

   function el(tag, cls, text) {
         const n = document.createElement(tag);
         if (cls) n.className = cls;
         if (text != null) n.textContent = text;
         return n;
   }
    function image(item) {
          if (item.image) {
                  const img = document.createElement("img");
                  img.src = item.image;
                  img.alt = item.concept || "AI 가상 피팅 착장";
                  img.loading = "lazy";
                  img.referrerPolicy = "no-referrer";
                  img.onerror = () => img.remove();
                  return img;
          }
          return null;
    }

    function lookCard(look) {
          const card = el("article", "look");

          const shot = el("div", "shot");
          const img = image(look);
          if (img) shot.appendChild(img);
          else shot.appendChild(el("span", null, "LOOK"));
          if (look.look_id) shot.appendChild(el("span", "tag", look.look_id));
          card.appendChild(shot);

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
          if ((look.items || []).length) info.appendChild(list);

          const acts = el("div", "acts");
          (look.links || []).forEach((l) => {
                  if (!l || !l.url) return;
                  const a = el("a", "btn" + (l.network && l.network !== "coupang" ? " alt" : ""), l.label || "상품 보기");
                  a.href = l.url;
                  a.target = "_blank";
                  a.rel = "nofollow sponsored noopener";
                  acts.appendChild(a);
          });
          if (look.video_url) {
                  const a = el("a", "btn alt", "영상 보기");
                  a.href = look.video_url;
                  a.target = "_blank";
                  a.rel = "noopener";
                  acts.appendChild(a);
          }
          if ((look.items || []).length) {
                  const first = (look.items || []).map((it) => it.url).filter(Boolean)[0];
                  if (first && !(look.links || []).length) {
                            const a = el("a", "btn", "착장 상품 보기");
                            a.href = first;
                            a.target = "_blank";
                            a.rel = "nofollow sponsored noopener";
                            acts.appendChild(a);
                  }
          }
          if (acts.children.length) info.appendChild(acts);
          card.appendChild(info);
          return card;
    }
    function fromProducts(items) {
          return (items || []).map((it) => ({
                  look_id: it.code || (it.no != null ? "#" + String(it.no).padStart(3, "0") : ""),
                  concept: it.title || "",
                  persona: it.category || "",
                  image: it.image || "",
                  items: [],
                  links: (it.links || []).map((l) => ({
                            label: (l.label || l.network || "상품") + "에서 보기",
                            url: l.url,
                            network: l.network,
                  })),
          }));
    }

    function showEmpty() {
          looksEl.replaceChildren();
          emptyEl.hidden = false;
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
                  }
          } catch (e) { /* looks.json absent or invalid */ }

          if (!looks.length) {
                  try {
                            const doc = await readJson("./products.json");
                            if (doc) {
                                        looks = fromProducts(doc.items);
                                        updated = updated || doc.updated_at || "";
                                        disclosure = doc.disclosure || "";
                            }
                  } catch (e) { /* products.json absent or invalid */ }
          }

          if (disclosure) $("#disclosure").textContent = disclosure;
          if (updated) $("#updated").textContent = "업데이트 " + String(updated).slice(0, 16).replace("T", " ");
          if (!looks.length) {
                  showEmpty();
                  return;
          }

          emptyEl.hidden = true;
          looksEl.replaceChildren(...looks.map(lookCard));
    }

    boot();
})();

  
  
      
  
