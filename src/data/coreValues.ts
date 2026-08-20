import type { LucideIcon } from "lucide-react";
import { ShieldCheck, Award, CheckCircle2, Users2, Lightbulb, Leaf } from "lucide-react";

export type CoreValue = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const coreValues: CoreValue[] = [
  {
    title: "Integrity",
    description: "Upholding transparency, honesty, and ethical practice in all engagements.",
    icon: ShieldCheck,
  },
  {
    title: "Excellence",
    description: "Striving for superior performance and exceptional quality in every deliverable.",
    icon: Award,
  },
  {
    title: "Accountability",
    description: "Accepting responsibility for outcomes and ensuring measurable impact.",
    icon: CheckCircle2,
  },
  {
    title: "Collaboration",
    description: "Promoting teamwork, partnerships, and inclusive stakeholder engagement.",
    icon: Users2,
  },
  {
    title: "Innovation",
    description: "Encouraging creativity and adaptive solutions to address complex challenges.",
    icon: Lightbulb,
  },
  {
    title: "Sustainability",
    description: "Designing interventions that create lasting benefits for clients and communities.",
    icon: Leaf,
  },
];
