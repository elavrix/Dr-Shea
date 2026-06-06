import {
  Brain,
  BriefcaseBusiness,
  Heart,
  Leaf,
  MessageCircle,
  RefreshCw,
  ShieldCheck,
  Smile,
  Sparkles,
  Star,
  Sun,
  Users,
  Wind,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { createElement } from "react";

const iconMap: Record<string, LucideIcon> = {
  "Advanced Breathwork": Wind,
  "Active Listening": MessageCircle,
  "Belief Systems": Star,
  "Childhood complex trauma": Heart,
  "Clinician Self-Care": Leaf,
  "Compassionate Inquiry": Heart,
  "Complex Layered Trauma": Brain,
  "Complex trauma treatment": ShieldCheck,
  "Connection": Users,
  "Couples therapy": Heart,
  "Creativity": Sparkles,
  "Dissociation": RefreshCw,
  "Dysfunctional behavior origins": RefreshCw,
  "Dysfunctional Family Systems": Users,
  "Ego State Work": Brain,
  "EMDR": RefreshCw,
  "Emotional Map": Smile,
  "Family therapy": Users,
  "IFS": Sparkles,
  "Infidelity": Heart,
  "Inner Child Work": Heart,
  "Intensive therapy for individuals": Zap,
  "Internal Family Systems": Users,
  "Nonviolent Communication": MessageCircle,
  "Productivity": BriefcaseBusiness,
  "Psychological Safety": ShieldCheck,
  "Psychotherapy": Brain,
  "Psychotherapy Modalities": Sparkles,
  "Relational trauma": Users,
  "Resilience & Posttraumatic Growth": Sun,
  "Somatic Techniques": Leaf,
  "TF-CBT": Brain,
  "Trauma and the Body": Leaf,
  "Trauma-Focused CBT": Brain,
  "Understanding Complex Trauma": ShieldCheck,
  "Wellness Rituals": Sun,
  "Yoga": Leaf,
};

export function getContentIcon(label: string) {
  return iconMap[label] ?? Sparkles;
}

type IconTileProps = {
  label: string;
};

export function IconTile({ label }: IconTileProps) {
  return (
    <div className="group flex min-h-36 flex-col items-center justify-center rounded-card bg-[#f1f0eb] px-5 py-7 text-center transition duration-200 hover:-translate-y-1 hover:bg-white hover:shadow-soft">
      <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#d9b34d] text-charcoal shadow-[0_10px_24px_rgb(22_21_20_/_0.08)] transition group-hover:scale-105">
        {createElement(getContentIcon(label), {
          "aria-hidden": true,
          size: 23,
          strokeWidth: 2.4,
        })}
      </span>
      <span className="text-sm font-extrabold uppercase tracking-[0.02em] text-charcoal md:text-base">
        {label}
      </span>
    </div>
  );
}
