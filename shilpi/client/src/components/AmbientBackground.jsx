export default function AmbientBackground() {
  return (
    <div className="ambient-bg">
      <div
        className="ambient-blob"
        style={{
          width: 560, height: 560, top: '-10%', left: '-8%',
          background: 'radial-gradient(circle, #7c3aed, transparent 70%)',
        }}
      />
      <div
        className="ambient-blob"
        style={{
          width: 620, height: 620, top: '10%', right: '-12%',
          background: 'radial-gradient(circle, #06b6d4, transparent 70%)',
          animationDelay: '-8s',
        }}
      />
      <div
        className="ambient-blob"
        style={{
          width: 480, height: 480, bottom: '-14%', left: '18%',
          background: 'radial-gradient(circle, #f59e0b, transparent 70%)',
          animationDelay: '-16s',
        }}
      />
      <div
        className="ambient-blob"
        style={{
          width: 380, height: 380, bottom: '4%', right: '10%',
          background: 'radial-gradient(circle, #ec4899, transparent 70%)',
          animationDelay: '-4s',
        }}
      />
    </div>
  );
}
