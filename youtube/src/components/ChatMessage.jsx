import React from "react";

function ChatMessage({ name, text }) {
  return (
    <div>
      <img
        className="h-10 "
        src="https://www.iconpacks.net/icons/2/free-user-icon-3296-thumb.png"
      />
      <p>{name}</p>
      <p>{text}</p>
    </div>
  );
}

export default ChatMessage;
