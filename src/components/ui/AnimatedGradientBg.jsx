// Lightweight animated background for the Hero: three blurred gradient blobs
// animated purely with CSS transforms (no canvas/particle library) to stay cheap on mobile.
export default function AnimatedGradientBg() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-accent/40 blur-3xl animate-blob" />
      <div
        className="absolute top-1/3 -right-16 h-80 w-80 rounded-full bg-accent2/40 blur-3xl animate-blob"
        style={{ animationDelay: "4s" }}
      />
      <div
        className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-accent/30 blur-3xl animate-blob"
        style={{ animationDelay: "8s" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-bg" />
    </div>
  );
}
