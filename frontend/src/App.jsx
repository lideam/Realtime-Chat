import React, { useEffect, useState, useRef } from "react";
import io from "socket.io-client";

const SOCKET_URL = "/socket.io";

export default function App() {
  const [socket, setSocket] = useState(null);
  const [messages, setMessages] = useState([]);
  const [name, setName] = useState("Lidetu");
  const [text, setText] = useState("");
  const messagesRef = useRef();

  useEffect(() => {
    const s = io("/", {
      path: "/socket.io",
      transports: ["websocket"],
    });

    setSocket(s);

    s.on("connect", () => {
      console.log("connected to socket", s.id);
      s.emit("get_history");
    });

    s.on("history", (history) => {
      setMessages(history);
    });

    s.on("new_message", (msg) => {
      setMessages((prev) => [...prev, msg]);
    });

    return () => s.disconnect();
  }, []);

  useEffect(() => {
    messagesRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  function send() {
    if (!text.trim()) return;
    socket.emit("send_message", { user: name, content: text });
    setText("");
  }

  return (
    <div
      style={{
        backgroundColor: "#121212",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: 700,
          width: "100%",
          backgroundColor: "#ece5dd",
          borderRadius: "10px",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          height: "90vh",
        }}
      >
        <div
          style={{
            backgroundColor: "#075E54",
            padding: "15px",
            color: "white",
            fontWeight: "bold",
            fontSize: "18px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          💬 Realtime Chat
        </div>

        <div
          style={{
            flex: 1,
            padding: "10px",
            overflowY: "auto",
            backgroundColor: "#e5ddd5",
          }}
        >
          {messages.map((m) => (
            <div
              key={m.id}
              style={{
                margin: "5px 0",
                padding: "8px 12px",
                borderRadius: "10px",
                backgroundColor: m.userName === name ? "#DCF8C6" : "#fff",
                alignSelf: m.userName === name ? "flex-end" : "flex-start",
                maxWidth: "70%",
              }}
            >
              <strong>{m.userName}</strong>{" "}
              <small>{new Date(m.createdAt).toLocaleTimeString()}</small>
              <div>{m.content}</div>
            </div>
          ))}
          <div ref={messagesRef} />
        </div>

        <div
          style={{
            display: "flex",
            padding: "10px",
            borderTop: "1px solid #ccc",
            backgroundColor: "#f0f0f0",
          }}
        >
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            style={{
              flex: "0.3",
              marginRight: "5px",
              padding: "8px",
              borderRadius: "20px",
              border: "1px solid #ccc",
            }}
          />
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type a message..."
            style={{
              flex: "1",
              marginRight: "5px",
              padding: "8px",
              borderRadius: "20px",
              border: "1px solid #ccc",
            }}
          />
          <button
            onClick={send}
            style={{
              backgroundColor: "#25D366",
              border: "none",
              borderRadius: "50%",
              width: "40px",
              height: "40px",
              cursor: "pointer",
              color: "white",
              fontSize: "18px",
            }}
          >
            ➤
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: 600,
    margin: "20px auto",
    fontFamily: "Arial, sans-serif",
    display: "flex",
    flexDirection: "column",
    height: "90vh",
    border: "1px solid #ddd",
    borderRadius: 8,
    overflow: "hidden",
  },
  header: {
    background: "#075E54",
    color: "white",
    padding: "12px",
    fontSize: "18px",
    fontWeight: "bold",
    textAlign: "center",
  },
  chatBox: {
    flex: 1,
    padding: 10,
    overflowY: "auto",
    background: "#ECE5DD",
  },
  message: {
    margin: "8px 0",
    padding: "8px 12px",
    borderRadius: 12,
    maxWidth: "70%",
    fontSize: "14px",
  },
  ownMessage: {
    background: "#DCF8C6",
    alignSelf: "flex-end",
  },
  otherMessage: {
    background: "white",
    alignSelf: "flex-start",
  },
  messageHeader: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: 4,
    fontSize: "12px",
    color: "#555",
  },
  timestamp: {
    marginLeft: 8,
    fontSize: "11px",
    opacity: 0.6,
  },
  inputBar: {
    display: "flex",
    padding: 8,
    borderTop: "1px solid #ddd",
    background: "#f9f9f9",
  },
  nameInput: {
    width: "20%",
    marginRight: 5,
    padding: 8,
    borderRadius: 6,
    border: "1px solid #ccc",
  },
  textInput: {
    flex: 1,
    padding: 8,
    borderRadius: 6,
    border: "1px solid #ccc",
    marginRight: 5,
  },
  sendButton: {
    background: "#075E54",
    color: "white",
    border: "none",
    borderRadius: "50%",
    width: 40,
    height: 40,
    cursor: "pointer",
    fontSize: "16px",
  },
};
