import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api } from '../lib/api';

export default function Watch() {
  const { id } = useParams();
  const [video, setVideo] = useState(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    setPlaying(false);
    api.video(id).then(setVideo).catch(() => setVideo(null));
  }, [id]);

  if (!video) return <div className="glass h-96 animate-pulse" />;

  const [from, to] = video.thumbGradient || ['#333', '#111'];

  return (
    <div className="flex flex-col gap-6 max-w-4xl">
      <div
        className="glass aspect-video w-full flex items-center justify-center cursor-pointer overflow-hidden"
        style={{ background: `linear-gradient(135deg, ${from}, ${to})` }}
        onClick={() => setPlaying((p) => !p)}
      >
        {!playing ? (
          <div className="w-20 h-20 rounded-full glass glass-interactive flex items-center justify-center text-3xl">
            ▶
          </div>
        ) : (
          <div className="text-white/70 text-sm">
            (MVP demo — playback isn't wired up yet, this is where the player goes)
          </div>
        )}
      </div>

      <div className="glass p-6 flex flex-col gap-3">
        <h1 className="text-2xl font-semibold">{video.title}</h1>
        <div className="flex items-center gap-2 text-sm text-white/50">
          <span>{video.views?.toLocaleString()} views</span>
          <span>·</span>
          <span>{video.publishedAt}</span>
          <span>·</span>
          <span>{video.duration}</span>
        </div>
        {video.creator && (
          <Link
            to={`/creator/${video.creator.id}`}
            className="liquid-btn-ghost w-fit px-4 py-2 rounded-full mt-2 text-sm flex items-center gap-3"
          >
            <span
              className="w-8 h-8 rounded-full"
              style={{
                background: `linear-gradient(135deg, ${video.creator.avatarGradient[0]}, ${video.creator.avatarGradient[1]})`,
              }}
            />
            {video.creator.name}
          </Link>
        )}
        <p className="text-white/65 text-sm leading-relaxed mt-2">{video.description}</p>
      </div>
    </div>
  );
}
