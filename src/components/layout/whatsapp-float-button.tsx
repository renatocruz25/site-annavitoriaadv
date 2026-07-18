"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

import { buildWhatsAppLink } from "@/config/site.config";

export function WhatsappFloatButton() {
  return (
    <motion.a
      href={buildWhatsAppLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      initial={{ opacity: 0, scale: 0.6, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      className="group fixed bottom-6 right-6 z-40 flex items-center gap-3 bg-[#25D366] py-3 pl-3 pr-4 text-ink shadow-[0_16px_40px_-12px_rgba(37,211,102,0.6)] sm:bottom-8 sm:right-8"
    >
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366]/40 [animation-duration:2.4s]" />
      <MessageCircle className="h-6 w-6 shrink-0" strokeWidth={2} />
      <span className="hidden text-sm font-semibold sm:block">
        Fale conosco
      </span>
    </motion.a>
  );
}
