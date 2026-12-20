// ================= LUONG NGHI BOT =================

(function () {
  const chatInput = document.querySelector("#chat-input");
  const chatMessages = document.querySelector("#chat-messages");

  // Trang nào chưa có chatbot thì bỏ qua
  if (!chatInput || !chatMessages) return;

  const chatForm = chatInput.closest("form");

  if (!chatForm) {
    console.error("Không tìm thấy form chatbot.");
    return;
  }

  chatForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const message = chatInput.value.trim();
    if (!message) return;

    // Hiện tin nhắn người dùng
    const userMessage = document.createElement("div");
    userMessage.className =
      "self-end bg-surface-container-highest text-primary p-space-sm rounded-lg max-w-[85%]";
    userMessage.textContent = message;
    chatMessages.appendChild(userMessage);

    chatInput.value = "";
    chatInput.disabled = true;

    const sendButton = chatForm.querySelector('button[type="submit"]');
    if (sendButton) sendButton.disabled = true;

    // Hiện trạng thái đang suy nghĩ
    const loadingMessage = document.createElement("div");
    loadingMessage.className =
      "self-start bg-secondary-container text-on-surface p-space-sm rounded-lg max-w-[85%]";
    loadingMessage.textContent = "Lưỡng Nghi Bot đang suy nghĩ...";
    chatMessages.appendChild(loadingMessage);

    chatMessages.scrollTop = chatMessages.scrollHeight;

    try {
      const response = await fetch("http://localhost:3000/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          message: message
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.reply || data.error || "Backend bị lỗi");
      }

      loadingMessage.textContent =
        data.reply || "Lưỡng Nghi Bot chưa có câu trả lời.";

    } catch (error) {
      console.error("Lỗi chatbot:", error);

      loadingMessage.textContent =
        "Không thể kết nối Lưỡng Nghi Bot. Đạo hữu kiểm tra backend nhé!";

    } finally {
      chatInput.disabled = false;
      if (sendButton) sendButton.disabled = false;

      chatInput.focus();
      chatMessages.scrollTop = chatMessages.scrollHeight;
    }
  });
})();