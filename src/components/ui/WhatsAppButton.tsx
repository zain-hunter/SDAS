import { MessageCircle } from 'lucide-react';
import { WHATSAPP_NUMBER } from '@/data/department';

export function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with SDAS on WhatsApp"
      className="group fixed bottom-6 right-6 z-[90] flex items-center gap-3"
    >
      <span className="pointer-events-none absolute right-16 whitespace-nowrap rounded-full border border-green-500/30 bg-[rgb(var(--surface))]/90 px-3 py-1.5 text-xs font-medium text-[rgb(var(--text))] opacity-0 shadow-lg backdrop-blur transition-all duration-300 group-hover:opacity-100">
        Chat with SDAS
      </span>
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-green-600 text-white shadow-lg shadow-green-600/30 transition-transform duration-300 group-hover:scale-110">
        <span className="absolute inset-0 animate-pulse-ring rounded-full bg-green-500" />
        <MessageCircle className="relative h-6 w-6" />
      </span>
    </a>
  );
}
