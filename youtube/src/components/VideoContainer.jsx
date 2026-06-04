import React, { useEffect, useState } from "react";
import { YOUTUBE_API } from "../utils/constants";

import { Link } from "react-router-dom";
import { VideoCardEdit } from "./VideoCard";
import VideoCard from "./VideoCard";

function VideoContainer() {
  const [videos, setVideos] = useState([]);
  const VideoEditExample = VideoCardEdit(VideoCard);
  const getVideos = async () => {
    const data = await fetch(YOUTUBE_API);
    const resp = await data.json();
    //console.log(resp.items);
    setVideos(resp.items);
  };

  useEffect(() => {
    getVideos();
  }, []);

  return (
    <div className="flex flex-wrap mt-10">
      {videos.map((video) => {
        const isM = video?.snippet?.channelTitle?.toLowerCase().includes("m");
        const Component = isM ? VideoEditExample : VideoCard;
        return (
          <Link key={video.id} to={"/watch?v=" + video.id}>
            <Component video={video} />
          </Link>
        );
      })}
    </div>
  );
}

export default VideoContainer;
