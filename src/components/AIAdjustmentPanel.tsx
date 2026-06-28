import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Compass, Send, Sparkles } from "lucide-react";

interface Message {
  id: number;
  role: "user" | "ai";
  text: string;
}

interface Preset {
  kind: string;
  label: string;
  reply: (name: string) => string;
}

const PRESETS: Preset[] = [
  {
    kind: "cheaper",
    label: "Make it cheaper",
    reply: (n) =>
      `Done — I've shifted ${n} to a leaner budget: regional trains only, one picnic lunch, and free or low-cost highlights first. The estimate below has dropped.`,
  },
  {
    kind: "relaxed",
    label: "Make it more relaxed",
    reply: (n) =>
      `I've loosened the pace in ${n}: fewer stops per day, longer lunches, and an unhurried morning so nothing feels rushed.`,
  },
  {
    kind: "hidden",
    label: "Add more hidden gems",
    reply: (n) =>
      `Happy to. I've leaned the plan toward the quieter corners of ${n} — see the hidden gems section, and tap “Add to my plan” on any that call to you.`,
  },
  {
    kind: "no-steep",
    label: "Avoid steep hikes",
    reply: (n) =>
      `Noted — I've kept ${n} on gentle, mostly flat routes and swapped any steep climbs for easy walks with the same views.`,
  },
  {
    kind: "rainy",
    label: "Add a rainy-day version",
    reply: (n) =>
      `Every day already carries a rain backup, and I've made the indoor options in ${n} more prominent so a wet afternoon stays cosy.`,
  },
  {
    kind: "family",
    label: "Make it family-friendly",
    reply: (n) =>
      `I've made ${n} kinder for younger travellers: shorter distances, stroller-friendly paths where possible, and a couple of playful stops.`,
  },
  {
    kind: "dticket",
    label: "Use only Deutschlandticket routes",
    reply: (n) =>
      `Set — ${n} is now planned around regional trains covered by the €58 Deutschlandticket. Check the transport section for the calm, affordable route.`,
  },
];

interface Props {
  destinationName: string;
  onApply?: (kind: string) => void;
}

export default function AIAdjustmentPanel({ destinationName, onApply }: Props) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 0,
      role: "ai",
      text: `Hi — I'm your Kompass companion. Tell me how to shape your ${destinationName} plan, or tap a suggestion below.`,
    },
  ]);
  const [input, setInput] = useState("");
  const counter = useRef(1);
  const listRef = useRef<HTMLDivElement>(null);

  const push = (role: Message["role"], text: string) => {
    setMessages((prev) => [...prev, { id: counter.current++, role, text }]);
    requestAnimationFrame(() => {
      listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
    });
  };

  const runPreset = (p: Preset) => {
    push("user", p.label);
    onApply?.(p.kind);
    setTimeout(() => push("ai", p.reply(destinationName)), 350);
  };

  const send = () => {
    const text = input.trim();
    if (!text) return;
    push("user", text);
    setInput("");
    setTimeout(
      () =>
        push(
          "ai",
          `Good thinking. I've folded “${text}” into your ${destinationName} plan and kept everything else balanced. (In the full product this re-runs the live planner.)`,
        ),
      400,
    );
  };

  return (
    <div className="surface-elevated overflow-hidden">
      <div className="flex items-center gap-2.5 border-b border-sand bg-mahogany px-5 py-4 text-cream">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-cream/15">
          <Compass size={18} />
        </span>
        <div>
          <h3 className="font-display text-lg font-semibold">Ask me to adjust this plan</h3>
          <p className="text-xs text-cream/75">Your Kompass AI companion</p>
        </div>
      </div>

      <div ref={listRef} className="max-h-72 space-y-3 overflow-y-auto px-5 py-5">
        {messages.map((m) => (
          <motion.div
            key={m.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                m.role === "user"
                  ? "rounded-br-sm bg-mahogany text-cream"
                  : "rounded-bl-sm bg-cream/70 text-charcoal-soft"
              }`}
            >
              {m.text}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="flex flex-wrap gap-2 border-t border-sand px-5 py-4">
        {PRESETS.map((p) => (
          <button key={p.kind} className="chip" onClick={() => runPreset(p)}>
            <Sparkles size={13} className="text-gold" />
            {p.label}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-2 border-t border-sand px-5 py-4">
        <input
          className="field-input"
          placeholder="Or type your own adjustment…"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
        />
        <button className="btn-primary px-4" onClick={send} aria-label="Send">
          <Send size={16} />
        </button>
      </div>
    </div>
  );
}
