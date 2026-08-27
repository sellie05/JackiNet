import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { api } from '../lib/api';
import VideoCard from '../components/VideoCard';

export default function CreatorProfile() {
  const { id } = useParams();
  const [creator, setCreator] = useState(null);

  useEffect(() => {
    api.creator(id).then(setCreator).catch(() => setCreator(null));
  }, [id]);

  if (!creator) return <div className="glass h-64 animate-pulse" />;

  const [from, to] = creator.avatarGradient;

  return (
    <div className="flex flex-col gap-8">
      <div className="glass p-8 flex flex-col sm:flex-row gap-6 sm:items-center">
        <div
          className="w-20 h-20 rounded-3xl flex-shrink-0"
          style={{ background: `linear-gradient(135deg, ${from}, ${to})` }}
        />
        <div className="flex-1">
          <h1 className="text-2xl font-semibold">{creator.name}</h1>
          <p className="text-white/50 text-sm">{creator.handle} · {creator.category}</p>
          <p className="text-white/65 text-sm mt-3 max-w-xl leading-relaxed">{creator.bio}</p>
        </div>
        <div className="glass glass-tinted-violet p-4 text-sm w-full sm:w-56 flex-shrink-0">
          <p className="text-white/50 text-xs">Lifetime revenue share</p>
          <p className="text-xl font-semibold mt-1">
            ${creator.lifetimeRevenueShare.toLocaleString()}
          </p>
          <p className="text-white/40 text-xs mt-2">
            Coop member since {creator.memberSince}
          </p>
        </div>
      </div>

      <div>
        <h2 className="text-lg font-semibold mb-4">Videos</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {creator.videos.map((v) => (
            <VideoCard key={v.id} video={{ ...v, creator }} />
          ))}
        </div>
      </div>
    </div>
  );
}
