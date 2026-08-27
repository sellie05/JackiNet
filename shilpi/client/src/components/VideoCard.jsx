import { Link } from 'react-router-dom';

export default function VideoCard({ video }) {
  const [from, to] = video.thumbGradient || ['#333', '#111'];
  return (
    <Link
      to={`/watch/${video.id}`}
      className="glass glass-interactive overflow-hidden flex flex-col group"
    >
      <div
        className="aspect-video w-full relative"
        style={{ background: `linear-gradient(135deg, ${from}, ${to})` }}
      >
        <span className="absolute bottom-2 right-2 text-[11px] font-medium bg-black/50 backdrop-blur-md px-2 py-0.5 rounded-full">
          {video.duration}
        </span>
      </div>
      <div className="p-4 flex flex-col gap-1">
        <h3 className="text-sm font-semibold leading-snug line-clamp-2">{video.title}</h3>
        {video.creator && (
          <p className="text-xs text-white/60">{video.creator.name}</p>
        )}
        {typeof video.views === 'number' && (
          <p className="text-xs text-white/40">{video.views.toLocaleString()} views</p>
        )}
      </div>
    </Link>
  );
}
