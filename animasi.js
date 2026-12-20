// Animasi tambahan halaman pembeli
(() => {
  // Angka keranjang & pesanan "melompat" saat berubah
  document.querySelectorAll(".badge").forEach(badge => {
    new MutationObserver(() => {
      badge.classList.remove("lompat");
      void badge.offsetWidth; // ulangi animasi dari awal
      badge.classList.add("lompat");
    }).observe(badge, { childList: true });
  });

  // Daftar toko hanya beranimasi saat pertama tampil, tidak setiap kali diklik
  const toko = document.getElementById("stores");
  if (toko) {
    const pantau = new MutationObserver(() => {
      if (!toko.querySelector(".store")) return;
      pantau.disconnect();
      setTimeout(() => toko.classList.add("tenang"), 900);
    });
    pantau.observe(toko, { childList: true });
  }
})();

// Semua animasi tambahan halaman penjual (dipakai oleh penjual.html)

// 1. Gaya animasi
document.head.insertAdjacentHTML("beforeend", `<style>
/* ========== ANIMASI TAMBAHAN ========== */
@keyframes latar{50%{background-position:100% 50%}}
@keyframes naik{from{transform:translateY(0) rotate(0)}to{transform:translateY(-120vh) rotate(360deg)}}
@keyframes ayun{0%,60%,100%{transform:rotate(0)}70%,90%{transform:rotate(14deg)}80%{transform:rotate(-12deg)}}
@keyframes kilau{0%,60%{left:-60%}100%{left:130%}}
@keyframes masukKartu{from{opacity:0;transform:translateY(30px) scale(.92)}}
@keyframes geser{from{opacity:0;transform:translateX(-30px)}}
@keyframes apung{50%{transform:translateY(-12px)}}
@keyframes riak{to{transform:scale(2.5);opacity:0}}
@keyframes getar{20%,60%{transform:translateX(-6px)}40%,80%{transform:translateX(6px)}}

.lbox h1::first-letter{font-size:1.2em}
body input,body select{transition:border-color .2s,box-shadow .2s,transform .2s}
body input:focus,body select:focus{box-shadow:0 0 0 4px rgba(232,89,12,.18);transform:scale(1.015)}
.err:not(:empty){animation:getar .4s ease}

/* Header dan tombol */
body .btn{position:relative;overflow:hidden}
.riak{position:absolute;border-radius:50%;background:currentColor;opacity:.3;transform:scale(0);pointer-events:none;animation:riak .6s ease-out forwards}

/* Isi halaman */
.orders.masuk .o,.stats.masuk .stat{animation:masukKartu .5s cubic-bezier(.2,.9,.3,1.3) backwards}
.masuk>:nth-child(2){animation-delay:.08s!important}
.masuk>:nth-child(3){animation-delay:.16s!important}
.masuk>:nth-child(4){animation-delay:.24s!important}
.masuk>:nth-child(n+5){animation-delay:.32s!important}
#menuList.masuk .mrow,#topItems.masuk>div{animation:geser .4s ease backwards}
.empty>div{display:inline-block;animation:apung 2s ease-in-out infinite}
.empty>div::after{content:"";display:block}
.mrow{transition:background-color .2s,transform .2s}
.mrow:hover{background:#fff7ed;transform:translateX(6px)}
.mrow .e img{transition:transform .25s}
.mrow .e img:hover{transform:scale(2.2);position:relative;z-index:5}
.foto-prev img{animation:masukKartu .4s ease}
.konfeti{position:fixed;z-index:100;pointer-events:none;width:9px;height:14px;border-radius:2px}

@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}
</style>`);

// 2. Efek JavaScript
(() => {
  /* ---------- Efek animasi ---------- */
  const $ = s => document.querySelector(s);
  const rp = n => "Rp " + Number(n).toLocaleString("id-ID");
  const kurangiGerak = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function mainkan(...ids) { // ulangi animasi masuk pada daftar tertentu
    for (const id of ids) {
      const el = $("#" + id); el.classList.remove("masuk"); void el.offsetWidth; el.classList.add("masuk");
      clearTimeout(el.t); el.t = setTimeout(() => el.classList.remove("masuk"), 1200);
    }
  }
  function konfeti() {
    if (kurangiGerak) return;
    for (let i = 0; i < 70; i++) {
      const k = document.createElement("i"); k.className = "konfeti";
      k.style.cssText = `left:${Math.random() * 100}vw;top:-20px;background:hsl(${Math.random() * 360},85%,58%)`;
      document.body.appendChild(k);
      k.animate([{ transform: "translate(0,0) rotate(0)" }, { transform: `translate(${Math.random() * 200 - 100}px,105vh) rotate(${Math.random() * 900}deg)` }],
        { duration: 1500 + Math.random() * 1500, delay: Math.random() * 300, easing: "ease-in", fill: "both" }).onfinish = () => k.remove();
    }
  }
  function hitungNaik() { // angka ringkasan menghitung dari nol
    if (kurangiGerak) return;
    document.querySelectorAll("#stats b").forEach(b => {
      const asli = b.textContent, angka = Number(asli.replace(/[^0-9]/g, "")), mulai = performance.now();
      if (!angka) return;
      const jalan = t => {
        const p = Math.min(1, Math.max(0, (t - mulai) / 900)), n = Math.round(angka * (1 - Math.pow(1 - p, 3)));
        b.textContent = p < 1 ? (asli.startsWith("Rp") ? rp(n) : n) : asli;
        if (p < 1) requestAnimationFrame(jalan);
      };
      requestAnimationFrame(jalan);
    });
  }
  // Efek riak saat tombol ditekan
  document.addEventListener("pointerdown", e => {
    const b = e.target.closest(".btn"); if (!b || b.disabled || kurangiGerak) return;
    const r = b.getBoundingClientRect(), d = Math.max(r.width, r.height), x = document.createElement("span");
    x.className = "riak"; x.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
    b.appendChild(x); setTimeout(() => x.remove(), 600);
  });

  // dipanggil dari penjual.html
  Object.assign(window, { mainkan, konfeti, hitungNaik });
})();
