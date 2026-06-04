import React, { useEffect, useState } from "react";
import ChatMessage from "./ChatMessage";
import { addMessage } from "../utils/chatSlice";
import { useDispatch, useSelector } from "react-redux";
import { generateRandomName } from "../utils/helper";
import { makeRandomString } from "../utils/helper";

function LiveChat() {
  const [search, setSearch] = useState("");
  const chatstore = useSelector((store) => store.chat.messages);
  const dispatch = useDispatch();
  useEffect(() => {
    const i = setInterval(() => {
      dispatch(
        addMessage({
          name: generateRandomName(),
          text: makeRandomString(10),
        }),
      );
    }, 2000);
    return () => {
      clearInterval(i);
    };
  });
  return (
    <>
      <div className="ml-2 w-full h-[500px] border border-black  overflow-y-scroll flex flex-col-reverse">
        {chatstore.map((c, i) => (
          <ChatMessage key={i} name={c.name} text={c.text} />
        ))}
      </div>
      <div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            dispatch(
              addMessage({
                name: "varshi",
                text: search,
              }),
            );
            setSearch("");
          }}
        >
          <input
            className="w-60 border border-black mt-2 ml-2"
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
            }}
          />
          <button>Search</button>
        </form>
      </div>
    </>
  );
}

export default LiveChat;
