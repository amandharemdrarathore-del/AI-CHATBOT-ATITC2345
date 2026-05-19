const API_KEY = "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";

const input = document.getElementById("user-input");

input.addEventListener("keypress", function(e){
  if(e.key === "Enter"){
    sendMessage();
  }
});

async function sendMessage(){

  const chatBox = document.getElementById("chat-box");

  const userText = input.value.trim();

  if(userText === "") return;

  // USER MESSAGE
  chatBox.innerHTML += `
    <div class="message user">
      ${userText}
    </div>
  `;

  input.value = "";

  // TYPING
  chatBox.innerHTML += `
    <div class="message bot typing" id="typing">
      AI is typing...
    </div>
  `;

  chatBox.scrollTop = chatBox.scrollHeight;

  try{

    const response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",

        headers: {
          "Authorization": `Bearer ${API_KEY}`,
          "HTTP-Referer": window.location.href,
          "X-Title": "AI Chatbot",
          "Content-Type": "application/json"
        },

        body: JSON.stringify({

          model: "openai/gpt-4o-mini",

          messages: [
            {
              role: "user",
              content: userText
            }
          ]

        })

      }
    );

    const data = await response.json();

    document.getElementById("typing").remove();

    console.log(data);

    if(data.error){

      chatBox.innerHTML += `
        <div class="message bot">
          ${data.error.message}
        </div>
      `;

      return;
    }

    const botReply =
      data.choices[0].message.content;

    chatBox.innerHTML += `
      <div class="message bot">
        ${botReply}
      </div>
    `;

    chatBox.scrollTop = chatBox.scrollHeight;

  }

  catch(error){

    document.getElementById("typing").remove();

    chatBox.innerHTML += `
      <div class="message bot">
        Error: ${error.message}
      </div>
    `;

    console.log(error);

  }

}