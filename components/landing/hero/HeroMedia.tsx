/** Hero photo column. */
export default function HeroMedia({ src = "/images/hero-signing.jpg", alt = "Two people reviewing and signing documents at a table" }: { src?: string; alt?: string }) {
  return (
    <div className="hero-media">
      {/* eslint-disable-next-line @next/next/no-img-element -- plain <img> keeps the original layout byte-identical */}
      <img src={src} alt={alt} />
    </div>
  );
}
