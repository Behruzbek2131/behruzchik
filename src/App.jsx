import "./index.css"
import { useState } from "react";
import { sendMessageToBot } from "./bot.jsx";

const App = () => {
  const [name, setName] = useState("");
  const [telegram, setTelegram] = useState("");
  const [message, setMessage] = useState("");

  const handleSend = () => {
    if (!name || !telegram || !message) {
      alert("Iltimos, barcha maydonlarni to‘ldiring!");
      return;
    }

    const fullMessage = `Ism: ${name}\nTelegram: ${telegram}\nHabar: ${message}`;

    sendMessageToBot(fullMessage);

    // Formani tozalash
    setName("");
    setTelegram("");
    setMessage("");
  };

  return (
    <div className="behruzchik">
      <h1>Behruzchik bilan bog'lanish!</h1>
      <input
        type="text"
        placeholder="Ismingiz..."
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="text"
        placeholder="Telegram username yozing! (masalan:@username)"
        value={telegram}
        onChange={(e) => setTelegram(e.target.value)}
      />
      <textarea
        name="text"
        id="beko"
        placeholder="Qanday yordam kerak?"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      ></textarea>
      <button onClick={handleSend}>Yuborish</button>
    </div>
  );
};

export default App;
