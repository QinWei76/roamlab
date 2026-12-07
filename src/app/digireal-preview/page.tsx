import Link from "next/link";
import "./preview.css";

const areas = [
  { label: "Create Your Explorer — customize your character", className: "explorer", href: "/explorer/create" },
  { label: "Build Your Adventure — create a virtual adventure", className: "adventure", href: "/adventure/create" },
  { label: "Explore Together — preview", className: "together", href: "/adventure/together" },
  { label: "Bring It to Life — real trip planning", className: "real", href: "/reality-transition" },
  { label: "Share Your Story — journal", className: "story", href: "/story-studio" },
];

const tabs = [
  { label: "Home", href: "/", icon: "⌂" },
  { label: "My Adventures", href: "/my-adventures", icon: "◇" },
  { label: "Gear Lab", href: "/gear-room", icon: "▣" },
  { label: "My Stories", href: "/my-stories", icon: "▤" },
  { label: "Me", href: "/me", icon: "♙" },
];

export default function DigiRealPreview() {
  return (
    <main className="digireal-preview">
      <div className="digireal-artboard">
        {/* The reference image includes a phone bezel. Crop it using one fixed coordinate system. */}
        <img
          className="digireal-art"
          src="/digireal-mobile-approved-reference.png"
          alt="RoamLab DigiReal Adventure. Two illustrated explorers planning an adventure in the mountains."
          draggable={false}
        />
        <Link href="/explorer/create" className="digireal-hotspot account" aria-label="Account / get started" />
        <Link href="/explorer/create" className="digireal-hotspot menu" aria-label="Menu / get started" />
        {areas.map((area) => (
          <Link
            key={area.className}
            href={area.href}
            className={`digireal-hotspot ${area.className}`}
            aria-label={area.label}
          />
        ))}
      </div>
      <nav className="digireal-bottom-nav" aria-label="Mobile navigation">
        {tabs.map((tab, i) => (
          <Link key={tab.label} href={tab.href} className={i === 0 ? "active" : ""} aria-current={i === 0 ? "page" : undefined}>
            <span className="digireal-tab-icon" aria-hidden="true">{tab.icon}</span>
            <span>{tab.label}</span>
          </Link>
        ))}
      </nav>
      <p className="digireal-preview-note">Visual interaction preview · New social features are not yet implemented.</p>
    </main>
  );
}
