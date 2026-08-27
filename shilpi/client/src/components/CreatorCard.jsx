import { Link } from 'react-router-dom';

export default function CreatorCard({ creator }) {
  const [from, to] = creator.avatarGradient || ['#333', '#111'];
  return (
    <Link
      to={`/creator/${creator.id}`}
      className="glass glass-interactive p-5 flex items-center gap-4"
    >
      <div
        className="w-14 h-14 rounded-2xl flex-shrink-0"
        style={{ background: `linear-gradient(135deg, ${from}, ${to})` }}
      />
      <div className="min-w-0">
        <p className="font-semibold truncate">{creator.name}</p>
        <p className="text-xs text-white/50 truncate">{creator.handle} · {creator.category}</p>
        <p className="text-xs text-white/40 mt-1">{creator.subscribers.toLocaleString()} subscribers</p>
      </div>
    </Link>
  );
}
