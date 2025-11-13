const chatbot = document.getElementById("chatbot");
const messages = document.createElement("div");
messages.id = "messages";
const input = document.createElement("input");
input.id = "userInput";
input.placeholder = "Type here...";
chatbot.appendChild(messages);
chatbot.appendChild(input);

const userData = { name: "", email: "", phone: "", city: "", occupation: "" };
const questions = [
  "Hello! 👋 I’m your assistant. What’s your name?",
  "Nice! What’s your email address?",
  "Can you share your phone number?",
  "Which city are you from?",
  "What’s your occupation?",
  "Thanks! Here’s your filled form:"
];
let step = 0;

function showMessage(text, sender = "bot") {
  const msgDiv = document.createElement("div");
  msgDiv.classList.add(sender);
  msgDiv.textContent = text;
  messages.appendChild(msgDiv);
  messages.scrollTop = messages.scrollHeight;
}

showMessage(questions[step]);

input.addEventListener("keypress", (e) => {
  if (e.key === "Enter" && input.value.trim() !== "") {
    const val = input.value.trim();
    showMessage(val, "user");
    input.value = "";
    if (step === 0) userData.name = val;
    else if (step === 1) userData.email = val;
    else if (step === 2) userData.phone = val;
    else if (step === 3) userData.city = val;
    else if (step === 4) userData.occupation = val;

    step++;
    setTimeout(() => {
      if (step < questions.length - 1) showMessage(questions[step]);
      else {
        showMessage(questions[5]);
        const filled = `
👤 Name: ${userData.name}
📧 Email: ${userData.email}
📱 Phone: ${userData.phone}
🏙️ City: ${userData.city}
💼 Occupation: ${userData.occupation}
`;
        showMessage(filled);
        showMessage("✅ You can now submit or save this form!");
        input.disabled = true;
      }
    }, 700);
  }
});

// Floating chat button logic
const chatBtn = document.createElement("button");
chatBtn.id = "chatButton";
chatBtn.textContent = "💬";
document.body.appendChild(chatBtn);

chatBtn.onclick = () => {
  chatbot.style.display = chatbot.style.display === "none" ? "block" : "none";
};
