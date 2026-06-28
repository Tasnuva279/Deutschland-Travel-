import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Check,
  CloudRain,
  Copy,
  Download,
  GitCompare,
  Leaf,
  ListChecks,
  Lock,
  Mail,
  NotebookPen,
  Share2,
  Smile,
  Sparkles,
  User,
  UserPlus,
  Wallet,
  X,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { downloadTripWord, type TripDocData } from "@/lib/wordExport";

type View = "success" | "register" | "login" | "checklist" | "notes" | "share";

interface Props {
  open: boolean;
  onClose: () => void;
  trip: TripDocData;
  destinationId: string;
  onAction: (kind: "cheaper" | "relaxed" | "rainy" | "duplicate") => void;
  onContinueWithoutAccount: () => void;
  onToast: (msg: string) => void;
}

const ease = [0.22, 1, 0.36, 1] as const;

export default function PostSaveModal({
  open,
  onClose,
  trip,
  destinationId,
  onAction,
  onContinueWithoutAccount,
  onToast,
}: Props) {
  const { account, register, getNote, setNote } = useApp();
  const [view, setView] = useState<View>("success");

  useEffect(() => {
    if (open) setView("success");
  }, [open]);

  if (!open) return null;

  const download = async () => {
    await downloadTripWord(trip);
    onToast("Your editable Word plan is downloading.");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-mahogany-deep/45" onClick={onClose} />
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.4, ease }}
        className="surface-elevated relative z-10 max-h-[88vh] w-full max-w-lg overflow-y-auto p-7 sm:p-8"
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full p-1.5 text-charcoal-muted transition-colors hover:bg-sand/60 hover:text-mahogany"
          aria-label="Close"
        >
          <X size={20} />
        </button>

        {view === "success" && (
          <SuccessView
            account={!!account}
            accountEmail={account?.email}
            onDownload={download}
            onCreateAccount={() => setView("register")}
            onContinue={() => {
              onContinueWithoutAccount();
              onClose();
            }}
            onSecondary={(k) => {
              if (k === "checklist") setView("checklist");
              else if (k === "notes") setView("notes");
              else if (k === "share") setView("share");
              else onAction(k);
            }}
          />
        )}

        {view === "register" && (
          <RegisterView
            onBack={() => setView("success")}
            onLogin={() => setView("login")}
            onSubmit={(name, email) => {
              register(name, email);
              onToast("Account created. Your Germany trip is kept safe.");
              onClose();
            }}
            onGoogle={() => onToast("Google sign-in is a visual placeholder in this prototype.")}
          />
        )}

        {view === "login" && (
          <LoginView
            onBack={() => setView("register")}
            onSubmit={(email) => {
              register(email.split("@")[0] || "Traveller", email);
              onToast("Welcome back. Your trips are here.");
              onClose();
            }}
          />
        )}

        {view === "checklist" && (
          <ChecklistView items={trip.packing} onBack={() => setView("success")} onToast={onToast} />
        )}

        {view === "notes" && (
          <NotesView
            value={getNote(destinationId)}
            onChange={(t) => setNote(destinationId, t)}
            onBack={() => setView("success")}
          />
        )}

        {view === "share" && <ShareView trip={trip} onBack={() => setView("success")} onToast={onToast} />}
      </motion.div>
    </div>
  );
}

// ---------------------------------------------------------------------------

function SuccessView({
  account,
  accountEmail,
  onDownload,
  onCreateAccount,
  onContinue,
  onSecondary,
}: {
  account: boolean;
  accountEmail?: string;
  onDownload: () => void;
  onCreateAccount: () => void;
  onContinue: () => void;
  onSecondary: (k: "cheaper" | "relaxed" | "rainy" | "duplicate" | "checklist" | "share" | "notes") => void;
}) {
  const secondary = [
    { k: "cheaper" as const, icon: Wallet, label: "Make this trip cheaper" },
    { k: "relaxed" as const, icon: Smile, label: "Make it more relaxed" },
    { k: "rainy" as const, icon: CloudRain, label: "Generate rainy-day version" },
    { k: "checklist" as const, icon: ListChecks, label: "Create packing checklist" },
    { k: "share" as const, icon: Share2, label: "Share with family or friends" },
    { k: "duplicate" as const, icon: GitCompare, label: "Duplicate & compare another route" },
    { k: "notes" as const, icon: NotebookPen, label: "Add personal notes" },
  ];

  return (
    <div>
      <div className="flex flex-col items-center text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-moss text-cream shadow-soft">
          <BadgeCheck size={32} />
        </span>
        <h2 className="mt-4 font-display text-2xl font-semibold text-mahogany sm:text-3xl">
          Your Germany trip plan is ready.
        </h2>
        <p className="mt-2 max-w-sm text-charcoal-soft">
          Download it as an editable Word file, create a free account to keep it safe, or continue
          planning without pressure.
        </p>
      </div>

      <div className="mt-6 space-y-3">
        <button className="btn-primary w-full text-base" onClick={onDownload}>
          <Download size={18} />
          Download Word plan
        </button>

        {account ? (
          <div className="flex items-center justify-center gap-2 rounded-full border border-moss/30 bg-moss/10 px-4 py-3 text-sm font-semibold text-moss-deep">
            <BadgeCheck size={16} />
            Kept safe in your account{accountEmail ? ` (${accountEmail})` : ""}
          </div>
        ) : (
          <button className="btn-secondary w-full text-base" onClick={onCreateAccount}>
            <UserPlus size={18} />
            Create free account
          </button>
        )}

        <button className="btn-ghost mx-auto" onClick={onContinue}>
          Continue without account
          <ArrowRight size={16} />
        </button>
      </div>

      <div className="my-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-wider text-charcoal-muted">
        <span className="h-px flex-1 bg-sand" />
        Or keep shaping your trip
        <span className="h-px flex-1 bg-sand" />
      </div>

      <div className="flex flex-wrap gap-2">
        {secondary.map((s) => (
          <button key={s.k} className="chip" onClick={() => onSecondary(s.k)}>
            <s.icon size={14} className="text-terracotta" />
            {s.label}
          </button>
        ))}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------

function BackHeader({ onBack, title }: { onBack: () => void; title: string }) {
  return (
    <div className="mb-5 flex items-center gap-2">
      <button className="btn-ghost -ml-2 px-2" onClick={onBack} aria-label="Back">
        <ArrowLeft size={18} />
      </button>
      <h2 className="font-display text-xl font-semibold text-mahogany">{title}</h2>
    </div>
  );
}

function RegisterView({
  onBack,
  onLogin,
  onSubmit,
  onGoogle,
}: {
  onBack: () => void;
  onLogin: () => void;
  onSubmit: (name: string, email: string) => void;
  onGoogle: () => void;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const valid = name.trim().length > 1 && /\S+@\S+\.\S+/.test(email) && password.length >= 4;

  return (
    <div>
      <BackHeader onBack={onBack} title="Create your free account" />
      <p className="text-sm leading-relaxed text-charcoal-soft">
        Your Germany trip is ready. Create a free account to save it, adjust it later, compare more
        plans, and continue planning from any device.
      </p>

      <div className="mt-5 space-y-3">
        <Field icon={User} placeholder="Name" value={name} onChange={setName} />
        <Field icon={Mail} type="email" placeholder="Email" value={email} onChange={setEmail} />
        <Field icon={Lock} type="password" placeholder="Password" value={password} onChange={setPassword} />
      </div>

      <button
        className="btn-primary mt-4 w-full"
        disabled={!valid}
        onClick={() => onSubmit(name, email)}
      >
        Create free account
      </button>

      <div className="my-4 flex items-center gap-3 text-xs text-charcoal-muted">
        <span className="h-px flex-1 bg-sand" />
        or
        <span className="h-px flex-1 bg-sand" />
      </div>

      <button className="btn-secondary w-full" onClick={onGoogle}>
        <GoogleMark />
        Continue with Google
      </button>

      <p className="mt-4 flex items-start gap-2 rounded-2xl bg-cream/70 px-3.5 py-2.5 text-xs text-charcoal-muted">
        <Leaf size={14} className="mt-0.5 shrink-0 text-moss" />
        No pressure. You can still download this plan or continue without an account.
      </p>

      <p className="mt-4 text-center text-sm text-charcoal-soft">
        Already have an account?{" "}
        <button className="font-semibold text-terracotta hover:underline" onClick={onLogin}>
          Log in
        </button>
      </p>
    </div>
  );
}

function LoginView({ onBack, onSubmit }: { onBack: () => void; onSubmit: (email: string) => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const valid = /\S+@\S+\.\S+/.test(email) && password.length >= 4;
  return (
    <div>
      <BackHeader onBack={onBack} title="Welcome back" />
      <p className="text-sm text-charcoal-soft">Log in to find your saved Germany trips.</p>
      <div className="mt-5 space-y-3">
        <Field icon={Mail} type="email" placeholder="Email" value={email} onChange={setEmail} />
        <Field icon={Lock} type="password" placeholder="Password" value={password} onChange={setPassword} />
      </div>
      <button className="btn-primary mt-4 w-full" disabled={!valid} onClick={() => onSubmit(email)}>
        Log in
      </button>
      <p className="mt-4 text-center text-xs text-charcoal-muted">
        Prototype sign-in — no real credentials are stored.
      </p>
    </div>
  );
}

function ChecklistView({
  items,
  onBack,
  onToast,
}: {
  items: string[];
  onBack: () => void;
  onToast: (m: string) => void;
}) {
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const toggle = (i: string) => setChecked((p) => ({ ...p, [i]: !p[i] }));
  const copy = () => {
    const text = items.map((i) => `- ${i}`).join("\n");
    navigator.clipboard?.writeText(`Packing checklist\n${text}`).then(
      () => onToast("Packing checklist copied to your clipboard."),
      () => onToast("Couldn't copy — your browser blocked it."),
    );
  };
  return (
    <div>
      <BackHeader onBack={onBack} title="Packing checklist" />
      <p className="text-sm text-charcoal-soft">Shaped around your season and route. Tick as you pack.</p>
      <ul className="mt-4 space-y-2">
        {items.map((item) => (
          <li key={item}>
            <button
              onClick={() => toggle(item)}
              className="flex w-full items-center gap-3 rounded-2xl border border-sand bg-cream/60 px-3.5 py-2.5 text-left text-sm transition-colors hover:bg-sand-soft"
            >
              <span
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                  checked[item] ? "border-transparent bg-moss text-cream" : "border-charcoal-muted/40"
                }`}
              >
                {checked[item] && <Check size={13} />}
              </span>
              <span className={checked[item] ? "text-charcoal-muted line-through" : "text-charcoal"}>
                {item}
              </span>
            </button>
          </li>
        ))}
      </ul>
      <button className="btn-secondary mt-5 w-full" onClick={copy}>
        <Copy size={16} />
        Copy checklist
      </button>
    </div>
  );
}

function NotesView({
  value,
  onChange,
  onBack,
}: {
  value: string;
  onChange: (t: string) => void;
  onBack: () => void;
}) {
  return (
    <div>
      <BackHeader onBack={onBack} title="Your personal notes" />
      <p className="text-sm text-charcoal-soft">
        Jot down anything — a restaurant to try, who's coming, a budget reminder.
      </p>
      <textarea
        className="field-input mt-4 min-h-[160px] resize-y"
        placeholder="Write your notes here…"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      <p className="mt-3 flex items-start gap-2 text-xs text-charcoal-muted">
        <NotebookPen size={14} className="mt-0.5 shrink-0 text-terracotta" />
        Saved on this device and included in your Word download.
      </p>
      <button className="btn-primary mt-4 w-full" onClick={onBack}>
        Done
      </button>
    </div>
  );
}

function ShareView({
  trip,
  onBack,
  onToast,
}: {
  trip: TripDocData;
  onBack: () => void;
  onToast: (m: string) => void;
}) {
  const text =
    `${trip.title}\n` +
    `${trip.datesLabel} · from ${trip.startingCity}\n` +
    `${trip.destinationName} — ${trip.region}\n\n` +
    `${trip.summary}\n\n` +
    `Planned with Deutschland Kompass AI.`;

  const copy = () =>
    navigator.clipboard?.writeText(text).then(
      () => onToast("Trip summary copied — paste it to anyone."),
      () => onToast("Couldn't copy — your browser blocked it."),
    );

  const share = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: trip.title, text });
      } catch {
        /* user cancelled */
      }
    } else {
      copy();
    }
  };

  return (
    <div>
      <BackHeader onBack={onBack} title="Share this trip" />
      <p className="text-sm text-charcoal-soft">Send the highlights to whoever you're travelling with.</p>
      <pre className="mt-4 whitespace-pre-wrap rounded-2xl border border-sand bg-cream/60 p-4 font-sans text-sm text-charcoal-soft">
        {text}
      </pre>
      <div className="mt-4 flex gap-2">
        <button className="btn-primary flex-1" onClick={share}>
          <Share2 size={16} />
          Share
        </button>
        <button className="btn-secondary flex-1" onClick={copy}>
          <Copy size={16} />
          Copy
        </button>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------

function Field({
  icon: Icon,
  type = "text",
  placeholder,
  value,
  onChange,
}: {
  icon: typeof User;
  type?: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="relative">
      <Icon size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-terracotta" />
      <input
        type={type}
        className="field-input pl-11"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

function GoogleMark() {
  return (
    <svg width="16" height="16" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.6l6.7-6.7C35.6 2.6 30.2 0 24 0 14.6 0 6.5 5.4 2.6 13.3l7.8 6.1C12.3 13.2 17.7 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.5 3-2.2 5.5-4.7 7.2l7.3 5.7c4.3-3.9 6.7-9.7 6.7-17.4z" />
      <path fill="#FBBC05" d="M10.4 28.4c-.5-1.5-.8-3-.8-4.4s.3-3 .8-4.4l-7.8-6.1C.9 16.5 0 20.1 0 24s.9 7.5 2.6 10.6l7.8-6.2z" />
      <path fill="#34A853" d="M24 48c6.2 0 11.4-2 15.2-5.5l-7.3-5.7c-2 1.4-4.7 2.3-7.9 2.3-6.3 0-11.7-3.7-13.6-9.1l-7.8 6.2C6.5 42.6 14.6 48 24 48z" />
    </svg>
  );
}
