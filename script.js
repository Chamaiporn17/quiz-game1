const questions = [
    {
        q: "วันที่เจอกันครั้งแรกคือ?",
        a: [
            { text: "วันที่ 24 ธันวาคม", score: 3},
            { text: "วันที่ 25 ธันวาคม", score: 2},
            { text: "วันที่ 25 ตุลาคม", score: 1}
        ]
    },
    {
        q: "เมนูแรกที่กินด้วยกันคือ?",
        a: [
            { text: "ส้มตำ", score: 3},
            { text: "บะหมี่เกี๊ยว", score: 2},
            { text: "น้ำเปล่า", score: 1}
        ]
    },
    {
        q: "สีเสื้อที่เค้าใส่ตอนไปบ้านเธอครั้งแรกคือ?",
        a: [
            { text: "สีขาว", score: 3},
            { text: "สีดำ", score: 2},
            { text: "สีเทา", score: 1}
        ]
    },
    {
        q: "ร้านดอกไม้ช่อแรกที่เค้าซื้อให้เธอคือ?",
        a: [
            { text: "เชียงใหม่", score: 3},
            { text: "ขอนแก่น", score: 2},
            { text: "สารคาม", score: 1}
        ]
    },
    {
        q: "ดอกไม้ดอกหลักในช่อแรกคือ?",
        a: [
            { text: "ทานตะวัน", score: 3},
            { text: "ทิวลิป", score: 2},
            { text: "ลิลลี่", score: 1}
        ]
    },
];

let index = 0;
let total = 0;

const questionsEL = document.getElementById("question");
const choicesEL = document.getElementById("choices");
const app = document.getElementById("app");

function shuffleArray(array) {
    return array.sort(() => Math.random() -0.5);
}

function loadQuestion(){
    const q = questions[index];
    questionsEL.innerText = q.q;
    choicesEL.innerHTML = "";

    const shuffledAnswers = shuffleArray([...q.a]);

    shuffledAnswers.forEach(choice => {
        const div = document.createElement("div");
        div.className = "choice";
        div.innerText = choice.text;
        div.onclick = () => {
            total += choice.score;
            index++;
            if (index < questions.length) {
                loadQuestion();
            } else {
                showResult();
            }
        };
        choicesEL.appendChild(div);
    })
}

function showResult() {
    let result = "";

    if (total <= 7) result = "เรายังมีเรื่องให้อยู่เรียนรู้กันอีกเยอะเลย😊"
    else if (total <= 13) result = "ว้าว เราเข้าใจกัยมากขึ้นจริงๆแหะ💖"
    else result = "เราอยู่ด้วยกันจนรู้จักกันขนาดนี้แล้ว ไม่ใช่เรื่องง่ายเลย เพราะอย่างนั้น อยู่ด้วยกันไปอีกนานๆเลยนะ...💕";

    app.innerHTML = `
        <h1>ผลลัพธ์ 🎉</h1>
        <p style="font-size:20px">${result}</p>
        <p>คะแนนรวม: ${total}</p>
        <div class="choice" onclick="location.reload()">เล่นใหม่ 🔄</div>
    `
}

loadQuestion();