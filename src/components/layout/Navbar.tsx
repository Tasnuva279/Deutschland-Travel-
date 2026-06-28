import { Link, NavLink, useNavigate } from "react-router-dom";
import { Compass, Menu, X } from "lucide-react";
import { useState } from "react";

const links = [
  { to: "/#how", label: "How it works" },
  { to: "/pricing", label: "Pricing" },
  { to: "/saved", label: "Saved plans" },
  { to: "/sources", label: "Data & trust" },
];

export default function Navbar() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-sand/70 bg-cream/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5">
        <Link to="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-mahogany text-cream shadow-soft">
            <Compass size={20} strokeWidth={2.2} />
          </span>
          <span className="leading-tight">
            <span className="block font-display text-lg font-semibold text-mahogany">
              Deutschland Kompass
            </span>
            <span className="-mt-1 block text-[10px] font-bold uppercase tracking-[0.25em] text-terracotta">
              AI travel companion
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) =>
            l.to.startsWith("/#") ? (
              <a key={l.to} href={l.to} className="btn-ghost">
                {l.label}
              </a>
            ) : (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  `btn-ghost ${isActive ? "bg-sand/60 text-mahogany" : ""}`
                }
              >
                {l.label}
              </NavLink>
            ),
          )}
          <button className="btn-primary ml-2" onClick={() => navigate("/plan")}>
            Start my AI trip plan
          </button>
        </nav>

        <button
          className="rounded-full p-2 text-mahogany md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-sand/70 bg-cream px-5 py-3 md:hidden">
          <div className="flex flex-col gap-1">
            {links.map((l) =>
              l.to.startsWith("/#") ? (
                <a key={l.to} href={l.to} className="btn-ghost justify-start" onClick={() => setOpen(false)}>
                  {l.label}
                </a>
              ) : (
                <NavLink
                  key={l.to}
                  to={l.to}
                  className="btn-ghost justify-start"
                  onClick={() => setOpen(false)}
                >
                  {l.label}
                </NavLink>
              ),
            )}
            <button
              className="btn-primary mt-2 w-full"
              onClick={() => {
                setOpen(false);
                navigate("/plan");
              }}
            >
              Start my AI trip plan
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
