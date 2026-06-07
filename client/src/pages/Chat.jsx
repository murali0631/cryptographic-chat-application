import { useEffect, useState } from "react";
import API from "../api";
import "../styles/Chat.css";

function Chat() {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  const currentUser = JSON.parse(
    localStorage.getItem("user")
  );

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await API.get("/auth/users");

      const filteredUsers =
        res.data.filter(
          (user) => user._id !== currentUser.id
        );

      setUsers(filteredUsers);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchMessages = async (userId) => {
    try {
      const res = await API.get(
        `/messages/${userId}`
      );

      const formattedMessages =
        res.data.map((msg) => ({
          text: msg.encryptedMessage,
          type:
            msg.sender === currentUser.id
              ? "sent"
              : "received",
          createdAt: msg.createdAt
        }));

      setMessages(formattedMessages);
    } catch (error) {
      console.log(error);
    }
  };

  const selectUser = async (user) => {
    setSelectedUser(user);

    await fetchMessages(user._id);
  };

  const sendMessage = async () => {
    if (!message.trim()) return;

    if (!selectedUser) {
      alert("Select a user first");
      return;
    }

    try {
      await API.post(
        "/messages/send",
        {
          receiver: selectedUser._id,
          encryptedMessage: message
        }
      );

      setMessage("");

      fetchMessages(
        selectedUser._id
      );

    } catch (error) {
      console.log(error);
      alert("Failed to send message");
    }
  };

  return (
    <div className="chat-container">

      <div className="sidebar">

        <h2>💬 Chunchuu Chat</h2>

        <h4>
          Welcome,
          {" "}
          {currentUser?.username}
        </h4>

        {users.map((user) => (
          <div
            key={user._id}
            className="user-item"
            onClick={() =>
              selectUser(user)
            }
          >
            {user.username}
          </div>
        ))}

      </div>

      <div className="chat-area">

        <div className="chat-header">

          {selectedUser
            ? `Chat with ${selectedUser.username}`
            : "Select User"}

        </div>

        <div className="messages">

          {messages.map(
            (msg, index) => (
              <div
                key={index}
                className={`message ${msg.type}`}
              >
                {msg.text}
              </div>
            )
          )}

        </div>

        <div className="message-input">

          <input
            type="text"
            placeholder="Type Message..."
            value={message}
            onChange={(e) =>
              setMessage(
                e.target.value
              )
            }
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                sendMessage();
              }
            }}
          />

          <button
            onClick={sendMessage}
          >
            Send
          </button>

        </div>

      </div>

    </div>
  );
}

export default Chat;