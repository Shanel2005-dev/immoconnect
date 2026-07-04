import { useState } from 'react';
import { Phone, Mail, MapPin, MessageCircle, Send, CheckCircle2 } from 'lucide-react';
import { whatsappLink } from '../utils/whatsapp';

const CONTACT_PHONE = '+229 23 61 04 00';
const CONTACT_EMAIL = 'contact@immoconnect.bj';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = () => {
    setSent(true);
  };

  return (
    <div className="min-h-screen bg-[#EFE7D4] py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-800 mb-3">Contactez-nous</h1>
          <p className="text-gray-600 max-w-xl mx-auto">Une question sur une annonce, un problème, ou envie de rejoindre ImmoConnect ? Écrivez-nous, notre équipe à Parakou vous répond rapidement.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          {/* Form */}
          <div className="md:col-span-3 bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            {sent ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12 gap-4">
                <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center">
                  <CheckCircle2 size={32} className="text-green-600" />
                </div>
                <h2 className="text-xl font-bold text-gray-800">Message envoyé</h2>
                <p className="text-gray-500 max-w-xs">Merci {form.name.split(' ')[0]}, nous vous répondrons très vite à {form.email}.</p>
              </div>
            ) : (
              <div className="space-y-4">
                <h2 className="font-bold text-gray-800 pb-2 border-b border-gray-100">Envoyer un message</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Nom complet</label>
                    <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} type="text" placeholder="Votre nom"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#14532D]/30 focus:border-[#14532D]" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} type="email" placeholder="vous@exemple.com"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#14532D]/30 focus:border-[#14532D]" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Sujet</label>
                  <input value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} type="text" placeholder="Ex: Question sur une annonce"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#14532D]/30 focus:border-[#14532D]" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                  <textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} rows={5} placeholder="Écrivez votre message..."
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#14532D]/30 focus:border-[#14532D] resize-none" />
                </div>
                <button
                  onClick={handleSubmit}
                  disabled={!form.name || !form.email || !form.message}
                  className="w-full bg-[#14532D] text-white py-3.5 rounded-xl font-bold hover:bg-[#052e16] transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  <Send size={18} /> Envoyer le message
                </button>
              </div>
            )}
          </div>

          {/* Contact info */}
          <div className="md:col-span-2 space-y-4">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 space-y-4">
              <a href={`tel:${CONTACT_PHONE.replace(/\s/g, '')}`} className="flex items-center gap-3 hover:text-[#14532D] transition-colors">
                <div className="w-10 h-10 rounded-lg bg-[#EFE7D4] flex items-center justify-center shrink-0"><Phone size={17} className="text-[#14532D]" /></div>
                <div>
                  <p className="text-xs text-gray-400">Téléphone</p>
                  <p className="font-semibold text-gray-800">{CONTACT_PHONE}</p>
                </div>
              </a>
              <a href={`mailto:${CONTACT_EMAIL}`} className="flex items-center gap-3 hover:text-[#14532D] transition-colors">
                <div className="w-10 h-10 rounded-lg bg-[#EFE7D4] flex items-center justify-center shrink-0"><Mail size={17} className="text-[#14532D]" /></div>
                <div>
                  <p className="text-xs text-gray-400">Email</p>
                  <p className="font-semibold text-gray-800">{CONTACT_EMAIL}</p>
                </div>
              </a>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#EFE7D4] flex items-center justify-center shrink-0"><MapPin size={17} className="text-[#14532D]" /></div>
                <div>
                  <p className="text-xs text-gray-400">Adresse</p>
                  <p className="font-semibold text-gray-800">Parakou, Bénin</p>
                </div>
              </div>
            </div>

            <a
              href={whatsappLink(CONTACT_PHONE, 'Bonjour, j\'ai une question sur ImmoConnect.')}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-[#25D366] text-white py-3.5 rounded-2xl font-bold hover:bg-[#1ebc59] transition-colors shadow-sm"
            >
              <MessageCircle size={18} /> Discuter sur WhatsApp
            </a>

            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <iframe
                title="Localisation ImmoConnect Parakou"
                src="https://www.google.com/maps?q=Parakou,Benin&output=embed"
                className="w-full h-48 border-0"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
