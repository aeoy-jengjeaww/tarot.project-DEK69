// ===============================
// อ้างอิง container ไพ่
// ===============================
const deck = document.getElementById("deck");

// ===============================
// รูปหลังไพ่ (รูปเดียว)
// ===============================
const backImage = "images/back-tarrot.png";

// ===============================
// รูปหน้าไพ่ 24 ใบ (เรียงตามลำดับ)
// ===============================
let frontImages = [
  "images/fool.png",
  "images/magician.png",
  "images/priestess.png",
  "images/empress.png",
  "images/emperor.png",
  "images/hierophant.png",
  "images/lovers.png",
  "images/chariot.png",
  "images/strength.png",
  "images/hermit.png",
  "images/wheel.png",
  "images/justice.png",
  "images/hangedman.png",
  "images/death.png",
  "images/temperance.png",
  "images/devil.png",
  "images/tower.png",
  "images/star.png",
  "images/moon.png",
  "images/sun.png",
  "images/judgement.png",
  "images/world.png",
  "images/ether.png",
  "images/universe.png"
];

// ===============================
// สร้างไพ่ 1 ใบ
// ===============================
function createCard(frontImg) {
  const card = document.createElement("div");
  card.className = "card";

  card.innerHTML = `
    <div class="inner">
      <div class="back"></div>
      <div class="front">
        <img src="${frontImg}">
      </div>
    </div>
  `;

  // ใส่รูปด้านหลังไพ่
  card.querySelector(".back").style.backgroundImage =
    `url(${backImage})`;

  // คลิกเพื่อพลิกไพ่
  card.addEventListener("click", () => {
    card.classList.toggle("flipped");
  });

  return card;
}

// ===============================
// วาดไพ่ทั้งหมดลงหน้าเว็บ
// ===============================
function renderCards() {
  deck.innerHTML = ""; // ล้างไพ่เก่า
  frontImages.forEach(img => {
    deck.appendChild(createCard(img));
  });
}

// ===============================
// สับไพ่ (สุ่มตำแหน่งจริง)
// ===============================
document.getElementById("shuffle").onclick = () => {
  for (let i = frontImages.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [frontImages[i], frontImages[j]] =
    [frontImages[j], frontImages[i]];
  }
  renderCards();
};

// ===============================
// เปิด / คว่ำ ไพ่ทั้งหมด
// ===============================
document.getElementById("flipAll").onclick = () => {
  document.querySelectorAll(".card")
    .forEach(card => card.classList.add("flipped"));
};

document.getElementById("hideAll").onclick = () => {
  document.querySelectorAll(".card")
    .forEach(card => card.classList.remove("flipped"));
};

// ===============================
// แสดงไพ่ครั้งแรก
// ===============================
renderCards();

// ================================
// ฟังก์ชันย้ายไพ่ตามตำแหน่งแถว/คอลัมน์
// ================================
function moveCard(fromRow, fromCol, toRow, toCol, colsPerRow = 8) {

  // ดึงไพ่ทั้งหมดมาเป็น array
  const cards = Array.from(document.querySelectorAll(".card"));

  // คำนวณ index ต้นทาง
  const fromIndex = (fromRow - 1) * colsPerRow + (fromCol - 1);

  // คำนวณ index ปลายทาง
  const toIndex = (toRow - 1) * colsPerRow + (toCol - 1);

  // ป้องกัน error กรณี index เกิน
  if (!cards[fromIndex] || !cards[toIndex]) return;

  // ดึงไพ่ที่ต้องการย้าย
  const targetCard = cards[fromIndex];

  // ลบออกจากตำแหน่งเดิม
  cards.splice(fromIndex, 1);

  // แทรกเข้าไปตำแหน่งใหม่
  cards.splice(toIndex, 0, targetCard);

  // เคลียร์ deck แล้วใส่ใหม่
  const deck = document.getElementById("deck");
  deck.innerHTML = "";
  cards.forEach(card => deck.appendChild(card));
  // ย้ายไพ่: แถว 3 ใบที่ 1 → แถว 3 ใบที่ 7
moveCard(3, 1, 3, 7);

}
