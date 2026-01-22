body {
  background: linear-gradient(to bottom, #003063, #011c41);
  font-family: "Prompt", sans-serif;
  text-align: center;
  padding: 20px;
}

.controls {
  margin-bottom: 10px;
}

.deck {
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  gap: 10px;
}

/* ไพ่ */
.card {
  aspect-ratio: 2 / 3;
  perspective: 800px;
  cursor: pointer;
  position: relative;
}

.inner {
  width: 100%;
  height: 100%;
  position: absolute;
  transition: transform 0.6s;
  transform-style: preserve-3d;
  border-radius: 8px;
}

.card.flipped .inner {
  transform: rotateY(180deg);
}

.front,
.back {
  position: absolute;
  width: 100%;
  height: 100%;
  border-radius: 8px;
  backface-visibility: hidden;
  overflow: hidden;
}

.back {
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

.front {
  transform: rotateY(180deg);
}

.front img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
