import { useEffect, useState } from 'react';
import { api } from '../lib/api';
import VideoCard from '../components/VideoCard';
import CreatorCard from '../components/CreatorCard';

export default function Curated() {
  const [videos, setVideos] = useState(null);
  const [creators, setCreators] = useState(null);
  const [view, setView] = useState('videos');

  useEffect(() => {
    api.curatedVideos().then(setVideos).catch(() => setVideos([]));
    api.creators().then(setCreators).catch(() => setCreators([]));
  }, []);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-semibold">Curated</h1>
          <p className="text-white/55 text-sm mt-1 max-w-xl">
            Verified creators, funded by member subscriptions. No ads, no
            sponsor reads, no algorithmic feed — just the newest work from
            people who are also owners of the platform.
          </p>
        </div>
        <div className="glass glass-pill p-1 flex">
          {['videos', 'creators'].map((v) => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={`px-4 py-2 rounded-full text-sm capitalize transition-colors ${
                view === v ? 'bg-white/90 text-black' : 'text-white/70'
              }`}
            >
              {v}
            </button>
          ))}
        </div>
      </div>

      {view === 'videos' ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {(videos || Array.from({ length: 8 })).map((v, i) => (
            <SkeletonOr key={v?.id || i} loading={!videos}>
              {v && <VideoCard video={v} />}
            </SkeletonOr>
          ))}
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 gap-4">
          {(creators || Array.from({ length: 5 })).map((c, i) => (
            <SkeletonOr key={c?.id || i} loading={!creators}>
              {c && <CreatorCard creator={c} />}
            </SkeletonOr>
          ))}
        </div>
      )}
    </div>
  );
}

function SkeletonOr({ loading, children }) {
  if (loading) return <div className="glass h-40 animate-pulse" />;
  return children;
}
