import { Link } from "react-router-dom";
import { Compass, Leaf } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-sand bg-cream-deep/60">
      <div className="mx-auto max-w-6xl px-5 py-12">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-mahogany text-cream">
                <Compass size={18} />
              </span>
              <span className="font-display text-lg font-semibold text-mahogany">
                Deutschland Kompass AI
              </span>
            </div>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-charcoal-soft">
              Your intelligent travel partner for discovering Germany, one personally curated
              journey at a time.
            </p>
            <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-moss/10 px-3 py-1.5 text-xs font-semibold text-moss-deep">
              <Leaf size={14} /> Built for responsible, Germany-only travel planning
            </p>
          </div>

          <div>
            <h4 className="font-sans text-xs font-bold uppercase tracking-[0.18em] text-charcoal-muted">
              Explore
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-charcoal-soft">
              <li><Link className="hover:text-mahogany" to="/plan">Start a trip plan</Link></li>
              <li><Link className="hover:text-mahogany" to="/pricing">Pricing</Link></li>
              <li><Link className="hover:text-mahogany" to="/saved">Saved plans</Link></li>
              <li><Link className="hover:text-mahogany" to="/sources">Data & trust</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-sans text-xs font-bold uppercase tracking-[0.18em] text-charcoal-muted">
              Built with care
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-charcoal-soft">
              <li>Germany-only open tourism data</li>
              <li>OpenStreetMap-style POIs</li>
              <li>Wikimedia image attribution</li>
              <li>Weather & transport adapters</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-sand pt-5 text-xs text-charcoal-muted md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} Deutschland Kompass AI · A portfolio prototype.</p>
          <p>Demo data shown where live APIs are not connected. Map tiles © OpenStreetMap contributors.</p>
        </div>
      </div>
    </footer>
  );
}
