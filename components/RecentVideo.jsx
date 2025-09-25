import React, { useState, useEffect } from "react";
import Link from "next/link";

const RecentVideo = () => {
  const [video, setVideo] = useState(null);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          `https://www.googleapis.com/youtube/v3/search?part=snippet&channelId=${process.env.YOUTUBE_CHANEL}&key=${process.env.YOUTUBE_CHANEL_APY_KEY}&order=date&maxResults=1`
        );
        const data = await response.json();
        if (data?.items) {
          setVideo(data.items[0]);
        } else {
          setVideo(null);
        }

        setLoading(false);
      } catch (error) {
        console.log(error);
      }
    };
    fetchData();
  }, []);

  if (video) {
    return (
      <div className="flex flex-col space-y-4 items-center ">
        <div className="w-full p-3 lg:p-0">
          <div className="w-full rounded-lg border bg-slate-800 border-slate-600 overflow-hidden">
            <div className="flex flex-col" key={video?.id.videoId}>
              <iframe
                className="w-full aspect-video"
                title="video"
                src={`https://www.youtube.com/embed/${video?.id.videoId}`}
                frameBorder="0"
                allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
              <div className="p-4">
                <p className="text-white text-sm font-semibold mb-2">
                  {video?.snippet.title}
                </p>
                <p className="text-xs text-slate-300 w-full overflow-hidden text-ellipsis">
                  {video?.snippet.description}
                </p>
              </div>
            </div>
          </div>

          <div className="w-full flex justify-center py-2">
            <Link href="/videos" className="btn btn-primary btn-sm">
              View More
            </Link>
          </div>
        </div>
      </div>
    );
  } else {
    return null;
  }
};

export default RecentVideo;
