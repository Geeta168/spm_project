import { CheckCircle2, CircleAlert, Info, X } from "lucide-react";

const icons = {
  success: CheckCircle2,
  error: CircleAlert,
  info: Info,
};

export default function Toast({ toast, onClose }) {
  if (!toast) return null;
  const Icon = icons[toast.type] ?? Info;
  return (
    <div className={`toast toast-${toast.type}`} role="status">
      <Icon size={19} />
      <span>{toast.message}</span>
      <button className="toast-close" aria-label="Close notification" onClick={onClose}><X size={16} /></button>
    </div>
  );
}
