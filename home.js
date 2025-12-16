let question = [
  {
    question: "Who is known as the Father of the Indian Constitution?",
    options: [
      "Mahatma Gandhi",
      "Jawaharlal Nehru",
      "B. R. Ambedkar",
      "Sardar Patel"
    ],
    correctAnswer: 2
  },
  {
    question: "Which is the largest planet in our solar system?",
    options: ["Earth", "Jupiter", "Mars", "Saturn"],
    correctAnswer: 1
  },
  {
    question: "What is the capital of Australia?",
    options: ["Sydney", "Melbourne", "Canberra", "Perth"],
    correctAnswer: 2
  },
  {
    question: "Which gas is most abundant in the Earth's atmosphere?",
    options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"],
    correctAnswer: 2
  },
  {
    question: "Who invented the telephone?",
    options: [
      "Thomas Edison",
      "Alexander Graham Bell",
      "Nikola Tesla",
      "Guglielmo Marconi"
    ],
    correctAnswer: 1
  },
  {
    question: "Which is the longest river in the world?",
    options: ["Amazon", "Yangtze", "Nile", "Mississippi"],
    correctAnswer: 2
  },
  {
    question: "What is the national animal of India?",
    options: ["Lion", "Elephant", "Tiger", "Leopard"],
    correctAnswer: 2
  },
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Mercury"],
    correctAnswer: 1
  },
  {
    question: "Who was the first President of India?",
    options: [
      "Dr. Rajendra Prasad",
      "Sarvepalli Radhakrishnan",
      "Jawaharlal Nehru",
      "APJ Abdul Kalam"
    ],
    correctAnswer: 0
  },
  {
    question: "Which is the smallest continent in the world?",
    options: ["Europe", "Australia", "Antarctica", "South America"],
    correctAnswer: 1
  }
];

let outer = document.querySelector(".outer")
let score = 0
let answered = new Array(question.length).fill(false)

question.forEach((ele, index)=>{

  let ques = document.createElement("div")
  ques.classList.add("ques")

  let h2 = document.createElement("h2")
  h2.innerText = (index+1)+"."+ele.question
  ques.append(h2)

  
  ele.options.forEach((opt,i)=>{
      let label = document.createElement("label")
      let input = document.createElement("input")
      
      input.type = "radio"
      input.name = "h2" + index
      input.value = i

      input.addEventListener("change",()=>{

        if(answered[index])
          return

        if(i === ele.correctAnswer){
          score++
          answered[index]=true
        }
        
      })
      
      label.appendChild(input)
      label.append (" "+opt)
      ques.appendChild(label)
    })
    
    let reset = document.createElement("button")
    reset.innerText = "Reset"
    reset.type = "button"

    reset.addEventListener("click", () => {

    let radios = ques.querySelectorAll("input[type='radio']");

    radios.forEach(r => {
    if (r.checked && Number(r.value) === ele.correctAnswer) {
      score--; 
    }
    r.checked = false;
    });

    answered[index] = false;
    });

  
    ques.appendChild(reset)    
    outer.appendChild(ques)
})

let submit = document.getElementById("sub");

submit.addEventListener("click", (e) => {
  e.preventDefault();

  document
    .querySelectorAll("input[type='radio']")
    .forEach(r => r.disabled = true);

  document
    .querySelectorAll(".ques button")
    .forEach(btn => btn.disabled = true);

  alert("Congratulations! Your score is " + score);
  open("E-Quiz.html")
});









