import { useEffect, useState } from 'react';
import { api } from '../lib/api';

export default function General() {
  const [payload, setPayload] = useState(null);

  useEffect(() => {
    api.generalVideos().then(setPayload).catch(() => setPayload({ videos: [], source: 'error' }));
  }, []);

  const videos = payload?.videos || [];

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-semibold">General</h1>
        <p className="text-white/55 text-sm mt-1 max-w-xl">
          An open, federated tier built on PeerTube — anyone can run an
          instance, anyone can publish, and Shilpi is just one window into
          that wider network.
        </p>
      </div>

      {payload && (
        <div className="glass p-4 text-xs text-white/50 flex items-center gap-2 w-fit">
          <span
            className={`w-2 h-2 rounded-full ${
              payload.source === 'live' ? 'bg-emerald-400' : 'bg-amber-400'
            }`}
          />
          {payload.source === 'live' ? (
            <span>Live feed from {payload.instance}</span>
          ) : (
            <span>
              Showing sample fediverse content — {payload.instance} was unreachable
              from this environment ({payload.reason || 'network restricted'}).
            </span>
          )}
        </div>
      )}

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {(payload ? videos : Array.from({ length: 6 })).map((v, i) => (
          <div key={v?.id || i}>
            {v ? <FederatedCard video={v} /> : <div className="glass h-48 animate-pulse" />}
          </div>
        ))}
      </div>
    </div>
  );
}

function FederatedCard({ video }) {
  const [from, to] = video.thumbGradient || ['#334155', '#0f172a'];
  return (
    <div className="glass glass-interactive overflow-hidden flex flex-col">
      <div
        className="aspect-video w-full relative"
        style={
          video.thumbUrl
            ? { backgroundImage: `url(${video.thumbUrl})`, backgroundSize: 'cover', backgroundPosition: 'center' }
            : { background: `linear-gradient(135deg, ${from}, ${to})` }
        }
      >
        <span className="absolute bottom-2 right-2 text-[11px] font-medium bg-black/50 backdrop-blur-md px-2 py-0.5 rounded-full">
          {video.duration}
        </span>
      </div>
      <div className="p-4 flex flex-col gap-1">
        <h3 className="text-sm font-semibold leading-snug line-clamp-2">{video.title}</h3>
        <p className="text-xs text-white/60">
          {video.channel} · <span className="text-white/40">{video.instance}</span>
        </p>
        {typeof video.views === 'number' && (
          <p className="text-xs text-white/40">{video.views.toLocaleString()} views</p>
        )}
      </div>
    </div>
  );
}
