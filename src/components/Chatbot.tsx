// src/components/Chatbot.tsx
import { useState } from "react";

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ text: string; isUser: boolean }[]>(
    []
  );
  const [input, setInput] = useState("");

  const toggleChat = () => setIsOpen(!isOpen);

  const handleSend = () => {
    if (input.trim()) {
      setMessages([...messages, { text: input, isUser: true }]);
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            text: `Bot: Bạn đã hỏi "${input}"? Câu trả lời sẽ nhanh chóng được gửi đi.`,
            isUser: false,
          },
        ]);
      }, 1000);
      setInput("");
    }
  };

  return (
    <div className="chatbot-container">
      {!isOpen && (
        <button onClick={toggleChat} className="chatbot-button">
          <img
            src="https://slink.ptit.edu.vn/images/chatbot.png"
            alt="chatbot"
          />
        </button>
      )}
      {isOpen && (
        <div className="chatbot-window">
          <div className="chatbot-header">
            <h3>Chatbot Hỗ Trợ</h3>
            <button onClick={toggleChat} className="close-btn">
              X
            </button>
          </div>
          <div className="chatbot-messages">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={msg.isUser ? "user-message" : "bot-message"}
              >
                {msg.text}
              </div>
            ))}
          </div>
          <div className="chatbot-input">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Nhập câu hỏi..."
            />
            <button onClick={handleSend}>Gửi</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Chatbot;
