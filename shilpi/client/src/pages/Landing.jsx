import { Link } from 'react-router-dom';

export default function Landing({ onSubscribeClick }) {
  return (
    <div className="flex flex-col gap-16">
      <section className="glass glass-tinted-violet p-10 sm:p-16 flex flex-col items-start gap-6">
        <span className="liquid-btn-ghost px-3 py-1 text-xs rounded-full">
          creator &amp; viewer owned
        </span>
        <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight leading-[1.05] text-glow max-w-2xl">
          Video, owned by the people who make and watch it.
        </h1>
        <p className="text-white/65 max-w-xl text-base sm:text-lg leading-relaxed">
          Shilpi is a worker cooperative streaming platform: a small{' '}
          <strong className="text-white/90">Curated</strong> tier of verified
          creators funded directly by members, and an open{' '}
          <strong className="text-white/90">General</strong> tier built on
          the PeerTube fediverse. No ads. No opaque algorithm. A public
          ledger of where every dollar goes.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <button onClick={onSubscribeClick} className="liquid-btn px-6 py-3">
            Join the cooperative
          </button>
          <Link to="/general" className="liquid-btn-ghost px-6 py-3 rounded-full">
            Browse without an account
          </Link>
        </div>
      </section>

      <section className="grid md:grid-cols-2 gap-6">
        <Link to="/curated" className="glass glass-interactive p-8 flex flex-col gap-3">
          <span className="text-xs uppercase tracking-wide text-violet-300/80">Tier one</span>
          <h2 className="text-2xl font-semibold">Curated</h2>
          <p className="text-white/60 text-sm leading-relaxed">
            A small, verified roster of independent creators, funded by
            member subscriptions instead of ad revenue. 70% of every
            membership dollar flows straight into the creator pool.
          </p>
          <span className="text-sm text-violet-300 mt-2">Explore curated →</span>
        </Link>
        <Link to="/general" className="glass glass-interactive p-8 flex flex-col gap-3">
          <span className="text-xs uppercase tracking-wide text-cyan-300/80">Tier two</span>
          <h2 className="text-2xl font-semibold">General</h2>
          <p className="text-white/60 text-sm leading-relaxed">
            An open window into the wider PeerTube fediverse — anyone can
            publish, nothing is gatekept, and no single company owns the
            servers your videos live on.
          </p>
          <span className="text-sm text-cyan-300 mt-2">Explore general →</span>
        </Link>
      </section>

      <section className="glass p-10 flex flex-col sm:flex-row items-start sm:items-center gap-8 justify-between">
        <div className="max-w-lg">
          <h2 className="text-2xl font-semibold mb-2">Run as a worker cooperative</h2>
          <p className="text-white/60 text-sm leading-relaxed">
            Staff, creators, and paying viewers are all member-classes with a
            vote. Revenue splits and platform decisions are public, and the
            books are open.
          </p>
        </div>
        <Link to="/coop" className="liquid-btn-ghost px-6 py-3 rounded-full whitespace-nowrap">
          See the open ledger →
        </Link>
      </section>
    </div>
  );
}
