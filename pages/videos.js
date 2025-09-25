import React, { useState, useEffect } from "react";
import Layout from "./../components/Layout";

const videos = () => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const response = await fetch(
        `https://www.googleapis.com/youtube/v3/search?part=snippet&channelId=${process.env.YOUTUBE_CHANEL}&key=${process.env.YOUTUBE_CHANEL_APY_KEY}&order=date&maxResults=1`
      );
      const data = await response.json();
      if (data?.items) {
        setVideos(data.items);
      } else {
        setVideos([]);
      }

      setLoading(false);
    };
    fetchData();
  }, []);

  const renderVideos = () => {
    if (loading) {
      return <p className="text-white">Loading Video...</p>;
    }
    // filter out videos that id has videoId then map over the videos and return a list of video items
    return videos
      ?.filter((video) => video.id.videoId)
      ?.map((video, index) => (
        <li
          key={index}
          className="w-full rounded-lg border bg-slate-800 border-slate-600 overflow-hidden"
        >
          <div className="flex flex-col" key={video.id.videoId}>
            <iframe
              className="w-full aspect-video"
              title="video"
              src={`https://www.youtube.com/embed/${video.id.videoId}`}
              frameBorder="0"
              allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
            <div className="p-4">
              <p className="text-white text-sm font-semibold mb-2">
                {video.snippet.title}
              </p>
              <p className="text-xs text-slate-300 w-full overflow-hidden text-ellipsis">
                {video.snippet.description}
              </p>
            </div>
          </div>
        </li>
      ));
  };
  const title = "Videos | D-Raffles";

  return (
    <Layout title={title}>
      <div className="p-3 lg:p-10">
        <h3 className="mb-4 text-lg font-bold text-white">Latest Videos</h3>
        <div>
          {videos?.length ? (
            <ul className="grid lg:grid-cols-3 gap-3">{renderVideos()}</ul>
          ) : (
            <p className="text-slate-300">No video at the moment.</p>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default videos;
