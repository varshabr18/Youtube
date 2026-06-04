import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { toggleMenu } from "../utils/appSlice";
import { YOUTUBE_SEARCH_API } from "../utils/constants";
import { useSelector } from "react-redux";
import { cacheResults } from "../utils/searchSlice";
function Header() {
  const [searchQuery, setSearchQuery] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const dispatch = useDispatch();

  const searchCache = useSelector((store) => store.search);

  const getSearchSuggestions = async () => {
    const data = await fetch(YOUTUBE_SEARCH_API + searchQuery);
    const response = await data.json();
    //console.log(response[1]);
    setSuggestions(response[1]);
    dispatch(
      cacheResults({
        [searchQuery]: response[1],
      }),
    );
  };
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchCache[searchQuery]) {
        setSuggestions(searchCache[searchQuery]);
      } else {
        getSearchSuggestions();
      }
    }, 200);

    return () => {
      clearTimeout(timer);
    };
  }, [searchQuery]);

  const handleHamburger = () => {
    dispatch(toggleMenu());
  };
  return (
    <div className="grid grid-flow-col p-5 m-2 shadow-lg">
      <div className="flex col-span-1">
        <img
          onClick={() => handleHamburger()}
          className="h-8 cursor-pointer"
          alt="menu"
          src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOEAAADhCAMAAAAJbSJIAAAARVBMVEX///8jHyAgHB0OBQgMAAWlpKQpJSaenZ309PUAAAAIAAD8/Pz5+fna2tqop6dvbW1oZmevrq4tKivFxMQYExRiYGC+vr7Dc4WrAAABB0lEQVR4nO3cS3LCMBAFQGIIIBPbhN/9jxqSyiIsTUnlydB9g1eSNV5MvdUKAAAAAAAAAAAAAAAAXtEwvscwDk3yHabSb2Loy/TRIOHUv8XRH+sHHMrSqR6U+hd1jHSE90P8lHC2/Lc0/0vzMy3WMdynxaFBwu+Jv4uh0cQHAAAAAAAAAIB59jG0ijdcT9sYTtcmK0PncumiuJRz/YD7bbf0ut4f3br+GvQt2PblrXrC3WbpUA/6sXrC/GeY/zvM/5aGmofHZiu0S//M/GoVDwAAAAAAAAAAZsjeuRerN1HL7hPy95fm76DNnzD/Lc3/0rxAJ3v+Xn0AAAAAAAAAAAAAAAD4T74AYhs1O+vt3ioAAAAASUVORK5CYII="
        />
        <a href="/">
          <img
            className="h-10 mx-2"
            alt="youtube-logo"
            src="data:image/png;base64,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"
          />
        </a>
      </div>
      <div className="col-span-10 px-10">
        <div>
          <input
            className="px-5 w-1/2 border border-gray-400 p-2 rounded-l-full"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => {
              setShowSuggestions(true);
            }}
            onBlur={() => {
              setShowSuggestions(false);
            }}
          />
          <button className="border border-gray-400 px-5 py-2 rounded-r-full bg-gray-100">
            🔍
          </button>
        </div>
        {showSuggestions && (
          <div className="fixed bg-white py-2 px-2 w-[37rem] shadow-lg rounded-lg border border-gray-100">
            <ul>
              {suggestions.map((s) => (
                <li className="cursor-pointer" key={s}>
                  {s}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <div className="col-span-1">
        <img
          className="h-8"
          alt="user"
          src="https://www.iconpacks.net/icons/2/free-user-icon-3296-thumb.png"
        />
      </div>
    </div>
  );
}

export default Header;
