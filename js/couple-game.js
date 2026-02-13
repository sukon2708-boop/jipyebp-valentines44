const questions = [
  {
    q: "เราเจอกันครั้งแรกที่ไหน",
    c: ["สยาม", "เยาวราช", "เซ็นทรัลพระราม 2"],
    correct: 1,
  },
  {
    q: "Comfort zone ของเราคือ",
    c: ["Home", "Siam", "Condo"],
    correct: 2,
  },
  {
    q: "เวลาตุ๊กติ๊กงอนมิ้ลค์จะ ?",
    c: ["ง้อ !", "ห้ะ !", "เงียบ !"],
    correct: 0,
  },
  {
    q: "เวลามิ้ลค์งอน ตุ๊กติ๊กจะ ?",
    c: ["น้อยใจ", "โมโห", "ง้อด้วยความอ่อนโยน"],
    correct: 2,
  },
  {
    q: "สิ่งสุดท้ายของวัน ที่เราทำมาตลอดทุกวันคือ ?",
    c: ["ตีกัน 1 แมทซ์แล้วกอดกัน", "หอมแก้ม/บอกฝันดี/บอกรัก", "คุยกันก่อน แล้วอ้วนกรนใส่"],
    correct: 1,
  }
];


let index = 0;
let score = 0;

const questionText = document.getElementById("questionText");
const choicesBox = document.getElementById("choices");
const answerHint = document.getElementById("answerHint");
const gameCard = document.getElementById("gameCard");

function renderQuestion() {
  const q = questions[index];
  questionText.textContent = `${index + 1}. ${q.q}`;
  answerHint.textContent = "";
  choicesBox.innerHTML = "";

  q.c.forEach((choice, i) => {
    const btn = document.createElement("button");
    btn.className = "btn";
    btn.textContent = choice;
    btn.onclick = () => selectAnswer(i);
    choicesBox.appendChild(btn);
  });
}

function selectAnswer(selected) {
  const q = questions[index];

  if (selected === q.correct) {
    score++;
    answerHint.textContent = " ตอบได้ตรงใจ";
  } else {
    answerHint.textContent = " ไม่เป็นไรนะ";
  }

  answerHint.textContent += " — " + q.explain;

  index++;

  setTimeout(() => {
    if (index < questions.length) {
      renderQuestion();
    } else {
      showResult();
    }
  }, 1200);
}

function showResult() {
  gameCard.innerHTML = `
    <h2>เล่นจบแล้ว </h2>
    <p class="subtle">คุณได้</p>
    <h6>${score} / ${questions.length} คะแนน</h6>
    <p class="subtle">${resultMessage()}</p>
  `;
}

function resultMessage() {
  if (score === 5) return "เข้ากันได้ดีมาก เหมือนเกิดมาเพื่อกันเลย ";
  if (score >= 3) return "หวานกำลังดี น่ารักมาก ";
  return "ความรักไม่ได้วัดที่คะแนน แต่หัวใจ ";
}

renderQuestion();
