import { Droplets, FileText, Flower2, HandHeart, MessagesSquare, Plane, Route, type LucideProps } from "lucide-react";
import type { ServiceId } from "@/content/types";

const icons: Record<ServiceId, React.ComponentType<LucideProps>> = {
  burial: Flower2,
  transport: Plane,
  preparation: Droplets,
  ceremonies: HandHeart,
  documents: FileText,
  advice: MessagesSquare,
  nordic: Route,
};

export function ServiceIcon({ id, ...props }: { id: ServiceId } & LucideProps) {
  const Icon = icons[id];
  return <Icon aria-hidden="true" strokeWidth={1.5} {...props} />;
}
