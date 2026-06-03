import React from "react";

function VideoCard({ video }) {
  if (!video) return null;
  //console.log(video);
  const { statistic, snippet } = video;
  const { channelTitle, title, thumbnails } = snippet;
  return (
    <div className="px-5">
      <div className="card" style={{ width: "18rem" }}>
        <img src={thumbnails.medium.url} />
        <div className="card-body">
          <h5 className="card-title">{title}</h5>
          <h5 className="card-title">{channelTitle}</h5>
          <p className="card-text">{statistic?.viewCount}</p>
        </div>
      </div>
    </div>
  );
}

//HOC
export const VideoCardEdit = (VideoCard) => {
  return (props) => {
    const { video } = props;

    const hasM = video?.snippet?.title?.toLowerCase().includes("m");
    return (
      <div style={hasM ? { border: "2px solid red" } : {}}>
        <VideoCard {...props} />
      </div>
    );
  };
};

export default VideoCard;
