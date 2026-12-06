// ===================== 1. KATEGORIYALAR =====================
// Kalit (inglizcha qisqa nom) -> ekranda ko'rinadigan o'zbekcha nom
const kategoriyalar = {
  texnika: "Maishiy texnika",
  oziq: "Oziq-ovqat",
  kiyim: "Kiyim-kechak",
  oyinchoq: "O'yinchoqlar",
}

// ===================== 2. DO'KONDAGI MAHSULOTLAR =====================
// Har bir mahsulot - bitta obyekt ({} ichidagi ma'lumotlar to'plami)
// rasm bo'lmasa, emoji "surat" vazifasini bajaradi.
const dastlabkiMahsulotlar = [
  // --- Maishiy texnika ---
  { id: 1, nom: "Changyutgich", kat: "texnika", narx: 850000, emoji: "🧹", sotuvchi: "Ali" },
  { id: 2, nom: "Televizor", kat: "texnika", narx: 3200000, emoji: "📺", sotuvchi: "Zumrad" },
  { id: 3, nom: "Elektr choynak", kat: "texnika", narx: 250000, emoji: "🫖", sotuvchi: "Ali" },
  { id: 4, nom: "Mikroto'lqinli pech", kat: "texnika", narx: 1250000, emoji: "🍲", sotuvchi: "Zumrad" },
  { id: 5, nom: "Sovutgich", kat: "texnika", narx: 4200000, emoji: "❄️", sotuvchi: "Sardor" },
  { id: 6, nom: "Kir yuvish mashinasi", kat: "texnika", narx: 2900000, emoji: "🧺", sotuvchi: "Sardor" },
  { id: 7, nom: "Ventilyator", kat: "texnika", narx: 320000, emoji: "🌀", sotuvchi: "Ali" },
  { id: 8, nom: "Dazmol", kat: "texnika", narx: 180000, emoji: "♨️", sotuvchi: "Zumrad" },

  // --- Oziq-ovqat ---
  { id: 9, nom: "Olma (1 kg)", kat: "oziq", narx: 12000, emoji: "🍎", sotuvchi: "Bobur" },
  { id: 10, nom: "Non", kat: "oziq", narx: 4000, emoji: "🍞", sotuvchi: "Nonvoyxona" },
  { id: 11, nom: "Sut (1 l)", kat: "oziq", narx: 11000, emoji: "🥛", sotuvchi: "Bobur" },
  { id: 12, nom: "Guruch (1 kg)", kat: "oziq", narx: 22000, emoji: "🍚", sotuvchi: "Bobur" },
  { id: 13, nom: "Tuxum (10 dona)", kat: "oziq", narx: 18000, emoji: "🥚", sotuvchi: "Nonvoyxona" },
  { id: 14, nom: "Shakar (1 kg)", kat: "oziq", narx: 15000, emoji: "🍬", sotuvchi: "Bobur" },
  { id: 15, nom: "Banan (1 kg)", kat: "oziq", narx: 24000, emoji: "🍌", sotuvchi: "Bobur" },
  { id: 16, nom: "Pishloq", kat: "oziq", narx: 45000, emoji: "🧀", sotuvchi: "Nonvoyxona" },

  // --- Kiyim-kechak ---
  { id: 17, nom: "Futbolka", kat: "kiyim", narx: 80000, emoji: "👕", sotuvchi: "Malika" },
  { id: 18, nom: "Jinsi shim", kat: "kiyim", narx: 180000, emoji: "👖", sotuvchi: "Malika" },
  { id: 19, nom: "Kurtka", kat: "kiyim", narx: 350000, emoji: "🧥", sotuvchi: "Malika" },
  { id: 20, nom: "Krossovka", kat: "kiyim", narx: 280000, emoji: "👟", sotuvchi: "Jasur" },
  { id: 21, nom: "Shapka", kat: "kiyim", narx: 45000, emoji: "🧢", sotuvchi: "Jasur" },
  { id: 22, nom: "Ko'ylak", kat: "kiyim", narx: 160000, emoji: "👔", sotuvchi: "Malika" },

  // --- O'yinchoqlar ---
  { id: 23, nom: "Ayiqcha o'yinchoq", kat: "oyinchoq", narx: 95000, emoji: "🧸", sotuvchi: "Dilnoza" },
  { id: 24, nom: "Konstruktor", kat: "oyinchoq", narx: 150000, emoji: "🧱", sotuvchi: "Dilnoza" },
  { id: 25, nom: "Mashina o'yinchoq", kat: "oyinchoq", narx: 60000, emoji: "🚗", sotuvchi: "Dilnoza" },
  { id: 26, nom: "Koptok", kat: "oyinchoq", narx: 70000, emoji: "⚽", sotuvchi: "Jasur" },
  { id: 27, nom: "Robot o'yinchoq", kat: "oyinchoq", narx: 210000, emoji: "🤖", sotuvchi: "Dilnoza" },
  { id: 28, nom: "Kublar to'plami", kat: "oyinchoq", narx: 55000, emoji: "🎲", sotuvchi: "Dilnoza" },
  { id: 29, nom: "Yumshoq quyon", kat: "oyinchoq", narx: 85000, emoji: "🐰", sotuvchi: "Dilnoza" },
]

// ===================== 3. SAQLASH (localStorage) =====================
// localStorage - brauzerdagi kichik "xotira". Sahifani yopsangiz ham ma'lumot qoladi.
// Kalitga "v2" qo'shdik: eski ro'yxat o'rniga yangi mahsulotlar yuklansin.
const MAHSULOT_KALIT = "cherry:v2:mahsulotlar"
const SAVAT_KALIT = "cherry:v2:savat"

function olish(kalit, zaxira) {
  try {
    const matn = localStorage.getItem(kalit)
    return matn ? JSON.parse(matn) : zaxira
  } catch (xato) {
    return zaxira
  }
}

function saqlash(kalit, qiymat) {
  try {
    localStorage.setItem(kalit, JSON.stringify(qiymat))
    return true
  } catch (xato) {
    return false // xotira to'lgan bo'lsa false qaytaramiz
  }
}

let mahsulotlar = olish(MAHSULOT_KALIT, dastlabkiMahsulotlar)
let savat = olish(SAVAT_KALIT, []) // savat: [{ id: 1, soni: 2 }, ...]

// ===================== 4. ELEMENTLAR =====================
const mahsulotlarQuti = document.getElementById("mahsulotlar")
const topilmadiYozuv = document.getElementById("topilmadi")
const qidiruv = document.getElementById("qidiruv")
const kategoriyaQuti = document.getElementById("kategoriyalar")
const savatPanel = document.getElementById("savatPanel")
const savatRoyxat = document.getElementById("savatRoyxat")
const savatBosh = document.getElementById("savatBosh")
const savatSoni = document.getElementById("savatSoni")
const jamiNarx = document.getElementById("jamiNarx")
const xabar = document.getElementById("xabar")
const rasmInput = document.getElementById("rasm")
const rasmHolati = document.getElementById("rasmHolati")

let tanlanganKat = "hammasi"
let qidiruvSozi = ""

// ===================== 5. YORDAMCHI FUNKSIYALAR =====================
function narxFmt(narx) {
  return narx.toLocaleString("ru-RU") + " so'm"
}

let xabarTaymer
function xabarKorsat(matn) {
  xabar.textContent = matn
  xabar.hidden = false
  clearTimeout(xabarTaymer)
  xabarTaymer = setTimeout(() => {
    xabar.hidden = true
  }, 2200)
}

// Rasm kodi: rasm bo'lsa <img>, bo'lmasa emoji chiqaramiz
function rasmKodi(m, klass) {
  if (m.rasm) {
    return `<img src="${m.rasm}" alt="${m.nom} rasmi" />`
  }
  return `<span>${m.emoji}</span>`
}

// Katta rasmlarni kichraytiramiz, aks holda xotira tez to'ladi.
function rasmniKichikla(fayl, maksimal = 420) {
  return new Promise((bajarildi, xatoBoldi) => {
    const oquvchi = new FileReader()
    oquvchi.onload = () => {
      const surat = new Image()
      surat.onload = () => {
        const nisbat = Math.min(1, maksimal / Math.max(surat.width, surat.height))
        const canvas = document.createElement("canvas")
        canvas.width = Math.round(surat.width * nisbat)
        canvas.height = Math.round(surat.height * nisbat)
        canvas.getContext("2d").drawImage(surat, 0, 0, canvas.width, canvas.height)
        bajarildi(canvas.toDataURL("image/jpeg", 0.75))
      }
      surat.onerror = xatoBoldi
      surat.src = oquvchi.result
    }
    oquvchi.onerror = xatoBoldi
    oquvchi.readAsDataURL(fayl)
  })
}

// ===================== 6. MAHSULOTLARNI CHIZISH =====================
function mahsulotlarniChiz() {
  // filtr: kategoriya + qidiruv so'zi bo'yicha
  const royxat = mahsulotlar.filter((m) => {
    const katTogri = tanlanganKat === "hammasi" || m.kat === tanlanganKat
    const nomTogri = m.nom.toLowerCase().includes(qidiruvSozi)
    return katTogri && nomTogri
  })

  mahsulotlarQuti.innerHTML = royxat
    .map(
      (m) => `
      <article class="karta">
        <div class="karta-rasm karta-rasm-${m.kat}">${rasmKodi(m)}</div>
        <h3 class="karta-nom">${m.nom}</h3>
        <p class="karta-kat">${kategoriyalar[m.kat]}</p>
        <p class="karta-narx">${narxFmt(m.narx)}</p>
        <p class="karta-sotuvchi">Sotuvchi: ${m.sotuvchi}</p>
        <button class="asosiy-tugma savatga-tugma" data-id="${m.id}" type="button">
          Savatga qo'shish
        </button>
      </article>`,
    )
    .join("")

  topilmadiYozuv.hidden = royxat.length !== 0
}

// "Savatga qo'shish" tugmalari uchun bitta umumiy tinglovchi
mahsulotlarQuti.addEventListener("click", (hodisa) => {
  const tugma = hodisa.target.closest(".savatga-tugma")
  if (!tugma) return
  savatgaQosh(Number(tugma.dataset.id))
})

// ===================== 7. SAVAT =====================
function savatgaQosh(id) {
  const mahsulot = mahsulotlar.find((m) => m.id === id)
  if (!mahsulot) return

  const qator = savat.find((s) => s.id === id)
  if (qator) {
    qator.soni++ // allaqachon savatda bo'lsa, sonini oshiramiz
  } else {
    savat.push({ id: id, soni: 1 })
  }

  saqlash(SAVAT_KALIT, savat)
  savatniChiz()
  xabarKorsat(`${mahsulot.emoji} ${mahsulot.nom} savatga qo'shildi`)
}

function savatdanOlibTashla(id) {
  savat = savat.filter((s) => s.id !== id)
  saqlash(SAVAT_KALIT, savat)
  savatniChiz()
}

function savatniChiz() {
  let jami = 0
  let dona = 0

  savatRoyxat.innerHTML = savat
    .map((s) => {
      const m = mahsulotlar.find((x) => x.id === s.id)
      if (!m) return ""
      jami += m.narx * s.soni
      dona += s.soni
      return `
        <li class="savat-qator">
          <span class="savat-emoji">${rasmKodi(m)}</span>
          <span class="savat-matn">
            <strong>${m.nom}</strong>
            <small>${s.soni} × ${narxFmt(m.narx)}</small>
          </span>
          <button class="savat-olib-tashlash" data-id="${m.id}" type="button" aria-label="Olib tashlash">🗑</button>
        </li>`
    })
    .join("")

  savatBosh.hidden = savat.length !== 0
  savatSoni.textContent = dona
  jamiNarx.textContent = narxFmt(jami)
}

savatRoyxat.addEventListener("click", (hodisa) => {
  const tugma = hodisa.target.closest(".savat-olib-tashlash")
  if (!tugma) return
  savatdanOlibTashla(Number(tugma.dataset.id))
})

// Savat panelini ochish / yopish
document.getElementById("savatTugma").addEventListener("click", () => {
  savatPanel.hidden = false
})

document.getElementById("yopish").addEventListener("click", () => {
  savatPanel.hidden = true
})

// Buyurtma berish
document.getElementById("buyurtma").addEventListener("click", () => {
  if (savat.length === 0) {
    xabarKorsat("Savat bo'sh — avval mahsulot qo'shing 🙂")
    return
  }
  // Quyidagi matnni o'zingizga moslab o'zgartirsangiz bo'ladi
  const buyurtmaXabari = "Rahmat! Buyurtmangiz qabul qilindi 🍒"
  xabarKorsat(buyurtmaXabari)
  savat = []
  saqlash(SAVAT_KALIT, savat)
  savatniChiz()
  savatPanel.hidden = true
})

// ===================== 8. QIDIRUV VA KATEGORIYA =====================
qidiruv.addEventListener("input", () => {
  qidiruvSozi = qidiruv.value.trim().toLowerCase()
  mahsulotlarniChiz()
})

kategoriyaQuti.addEventListener("click", (hodisa) => {
  const tugma = hodisa.target.closest(".kat-tugma")
  if (!tugma) return

  tanlanganKat = tugma.dataset.kat
  document.querySelectorAll(".kat-tugma").forEach((t) => t.classList.remove("faol"))
  tugma.classList.add("faol")
  mahsulotlarniChiz()
})

// ===================== 9. BO'LIMLARNI ALMASHTIRISH =====================
document.querySelectorAll(".menyu-tugma").forEach((tugma) => {
  tugma.addEventListener("click", () => {
    document.querySelectorAll(".menyu-tugma").forEach((t) => t.classList.remove("faol"))
    tugma.classList.add("faol")

    const bolim = tugma.dataset.bolim
    document.getElementById("xarid").hidden = bolim !== "xarid"
    document.getElementById("sotish").hidden = bolim !== "sotish"
  })
})

// ===================== 10. YANGI MAHSULOT QO'SHISH (SOTISH) =====================
// Rasm tanlanganda foydalanuvchiga fayl nomini ko'rsatamiz
rasmInput.addEventListener("change", () => {
  const fayl = rasmInput.files[0]
  rasmHolati.textContent = fayl
    ? `Tanlandi: ${fayl.name}`
    : "Rasm tanlanmasa, emoji ishlatiladi."
})

document.getElementById("sotishForm").addEventListener("submit", async (hodisa) => {
  hodisa.preventDefault() // sahifa yangilanib ketmasin

  // 1) Rasm tanlangan bo'lsa, uni kichraytirib matn (data URL) ga aylantiramiz
  let rasmMatni = ""
  const fayl = rasmInput.files[0]
  if (fayl) {
    rasmHolati.textContent = "Rasm yuklanmoqda..."
    try {
      rasmMatni = await rasmniKichikla(fayl)
    } catch (xato) {
      rasmHolati.textContent = "Rasmni o'qib bo'lmadi. Boshqa rasm tanlab ko'ring."
      return
    }
  }

  const yangi = {
    id: Date.now(), // takrorlanmaydigan raqam
    nom: document.getElementById("nom").value.trim(),
    kat: document.getElementById("kategoriya").value,
    narx: Number(document.getElementById("narx").value),
    emoji: document.getElementById("emoji").value.trim() || "🍒",
    sotuvchi: document.getElementById("sotuvchi").value.trim(),
    rasm: rasmMatni,
  }

  mahsulotlar.unshift(yangi) // ro'yxatning boshiga qo'shamiz
  const saqlandi = saqlash(MAHSULOT_KALIT, mahsulotlar)

  hodisa.target.reset()
  rasmHolati.textContent = "Rasm tanlanmasa, emoji ishlatiladi."
  xabarKorsat(
    saqlandi
      ? "Mahsulotingiz sotuvga qo'shildi ✅"
      : "Mahsulot qo'shildi, lekin xotira to'ldi — kichikroq rasm tanlang.",
  )

  // Sotib olish bo'limiga o'tamiz va mahsulotni ko'rsatamiz
  tanlanganKat = "hammasi"
  qidiruv.value = ""
  qidiruvSozi = ""
  document.querySelectorAll(".kat-tugma").forEach((t) => t.classList.remove("faol"))
  document.querySelector('.kat-tugma[data-kat="hammasi"]').classList.add("faol")
  document.querySelectorAll(".menyu-tugma").forEach((t) => t.classList.remove("faol"))
  document.querySelector('.menyu-tugma[data-bolim="xarid"]').classList.add("faol")
  document.getElementById("xarid").hidden = false
  document.getElementById("sotish").hidden = true
  mahsulotlarniChiz()
})

// ===================== 11. ISHGA TUSHIRISH =====================
mahsulotlarniChiz()
savatniChiz()
