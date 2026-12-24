import { Facebook, Instagram, MessageCircle } from 'lucide-react';
import { venue } from '@/data/venue';

const whatsappUrl = venue.whatsapp
  ? `https://wa.me/${venue.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent('Hello, I would like to enquire about booking Vitthal Rukmani Palace & Garden.')}`
  : '';

const links = [
  { label: 'Facebook', href: venue.facebook, Icon: Facebook },
  { label: 'Instagram', href: venue.instagram, Icon: Instagram },
  { label: 'WhatsApp', href: whatsappUrl, Icon: MessageCircle },
].filter((l) => l.href);

export function SocialLinks({ className = '' }: { className?: string }) {
  return (
    <div className={`flex gap-3 ${className}`}>
      {links.map(({ label, href, Icon }) => (
        <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
          className="w-11 h-11 rounded-full border border-gold text-gold flex items-center justify-center transition-colors hover:bg-gold hover:text-ink">
          <Icon className="w-5 h-5" strokeWidth={1.6} />
        </a>
      ))}
    </div>
  );
}

/** Floating chat button, shown once a WhatsApp number is set in data/venue.ts */
export function WhatsAppButton() {
  if (!whatsappUrl) return null;
  return (
    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"
      className="fixed bottom-5 left-5 z-40 w-14 h-14 rounded-full bg-gold text-ink flex items-center justify-center shadow-xl">
      <MessageCircle className="w-7 h-7" />
    </a>
  );
}
