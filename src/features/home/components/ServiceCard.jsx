import TiltCard from "@/components/ui/TiltCard.jsx";

export default function ServiceCard({ id, icon: Icon, title, text, onSelect }) {
  return (
    <TiltCard as="button" type="button" className="service" onClick={() => {
      onSelect(id);
    }}>
      <span className="service__icon"><Icon size={26} strokeWidth={1.8} /></span>
      <h3>{title}</h3>
      <p>{text}</p>
    </TiltCard>
  );
}
