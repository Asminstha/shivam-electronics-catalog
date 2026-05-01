import { MessageCircle } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../../utils/constants';
import { openWhatsApp } from '../../utils/helpers';

export default function WhatsAppButton({ message = 'Hello Shivam Electronics! I am interested in your products.' }) {
  const handleClick = () => {
    openWhatsApp(message, WHATSAPP_NUMBER);
  };

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-lg hover:shadow-xl transition-all duration-200 z-50 flex items-center gap-2 group"
      aria-label="Contact via WhatsApp"
    >
      <MessageCircle size={24} />
      <span className="hidden group-hover:inline text-sm font-semibold whitespace-nowrap mr-2">
        Order Now
      </span>
    </button>
  );
}