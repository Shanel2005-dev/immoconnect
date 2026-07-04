import { useState } from 'react';
import type { ChangeEvent, ClipboardEvent } from 'react';
import { Navigate, useParams, Link } from 'react-router-dom';
import { neighborhoods, propertyTypesByPurpose, mockAgents } from '../data/mock';
import type { Property } from '../types';
import { typeFieldConfig } from '../utils/propertyType';
import { Home, CheckCircle2, ImagePlus, X, MapPinned, LayoutDashboard } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useProperties } from '../context/PropertiesContext';

const CURRENT_OWNER_ID = 'a1';

export default function PublishPropertyPage() {
  const { isLoggedIn, needsPayment } = useAuth();
  const { properties, addProperty, updateProperty } = useProperties();
  const { id } = useParams<{ id: string }>();
  const existing = id ? properties.find((p) => p.id === id) : undefined;
  const isEdit = Boolean(existing);

  const [form, setForm] = useState({
    title: existing?.title ?? '',
    type: existing?.type ?? '',
    customType: existing?.customType ?? '',
    purpose: existing?.purpose ?? 'vente',
    neighborhood: existing?.neighborhood ?? '',
    address: existing?.address ?? '',
    mapLink: existing?.mapLink ?? '',
    price: existing ? String(existing.price) : '',
    surface: existing ? String(existing.surface) : '',
    rooms: existing ? String(existing.rooms) : '',
    salons: existing?.salons ? String(existing.salons) : '',
    bathrooms: existing ? String(existing.bathrooms) : '',
    sanitaire: existing?.sanitaire ?? '',
    features: existing?.features ?? [],
    description: existing?.description ?? '',
  });
  const [photoUrls, setPhotoUrls] = useState<string[]>(existing?.photos ?? []);
  const [sent, setSent] = useState(false);

  const handlePhotoChange = (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setPhotoUrls((prev) => [...prev, ...files.map((f) => URL.createObjectURL(f))]);
    e.target.value = '';
  };

  const removePhoto = (idx: number) => {
    setPhotoUrls((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleAddressPaste = (e: ClipboardEvent<HTMLInputElement>) => {
    const pasted = e.clipboardData.getData('text');
    if (/^https?:\/\//i.test(pasted.trim())) {
      e.preventDefault();
      setForm((f) => ({ ...f, mapLink: pasted.trim() }));
    }
  };

  const handleSubmit = () => {
    const shared = {
      title: form.title,
      type: form.type as Property['type'],
      purpose: form.purpose as Property['purpose'],
      neighborhood: form.neighborhood,
      address: form.address || `${form.neighborhood}, Parakou`,
      mapLink: form.mapLink || undefined,
      customType: form.type === 'autre' ? form.customType : undefined,
      price: parseInt(form.price, 10),
      surface: parseInt(form.surface, 10),
      rooms: config.showRooms ? parseInt(form.rooms || '0', 10) : 0,
      salons: config.showSalons ? parseInt(form.salons || '0', 10) : undefined,
      bathrooms: config.bathroomsMode === 'count' ? parseInt(form.bathrooms || '0', 10) : 0,
      sanitaire: config.bathroomsMode === 'access' ? (form.sanitaire as Property['sanitaire'] || undefined) : undefined,
      features: form.features,
      description: form.description,
      photos: photoUrls,
    };

    if (isEdit && existing) {
      updateProperty(existing.id, shared);
    } else {
      const owner = mockAgents.find((a) => a.id === CURRENT_OWNER_ID);
      addProperty({
        id: `p${Date.now()}`,
        city: 'Parakou',
        agentId: CURRENT_OWNER_ID,
        agentName: owner?.name ?? '',
        views: 0,
        createdAt: new Date().toISOString().slice(0, 10),
        verified: false,
        available: true,
        approved: false,
        ...shared,
      });
    }
    setSent(true);
  };

  const availableTypes = propertyTypesByPurpose[form.purpose as 'vente' | 'location'] ?? propertyTypesByPurpose.vente;
  const canSubmit = form.title && form.type && (form.type !== 'autre' || form.customType) && form.neighborhood && form.price && form.surface && photoUrls.length > 0;
  const mapLocationQuery = form.address || form.neighborhood;
  const config = typeFieldConfig[(form.type || 'autre') as Property['type']];

  const toggleFeature = (feature: string) => {
    setForm((f) => ({
      ...f,
      features: f.features.includes(feature) ? f.features.filter((x) => x !== feature) : [...f.features, feature],
    }));
  };

  if (!isLoggedIn) return <Navigate to={`/register?next=${isEdit ? `/publier-annonce/${id}` : '/publier-annonce'}`} replace />;
  if (needsPayment) return <Navigate to="/abonnement" replace />;
  if (id && !existing) return <div className="min-h-screen flex items-center justify-center text-gray-500">Annonce introuvable.</div>;

  if (sent) {
    return (
      <div className="min-h-screen bg-[#EFE7D4] py-16 px-4 flex items-center justify-center">
        <div className="max-w-md w-full bg-white rounded-2xl border border-gray-100 shadow-sm p-8 text-center">
          <CheckCircle2 size={48} className="text-green-500 mx-auto mb-4" />
          <h1 className="text-xl font-bold text-gray-800 mb-2">{isEdit ? 'Modifications enregistrées' : 'Demande envoyée'}</h1>
          <p className="text-gray-500 mb-6">
            {isEdit
              ? <>Votre annonce « {form.title} » a été mise à jour.</>
              : <>Merci ! Votre annonce « {form.title} » ({photoUrls.length} photo{photoUrls.length > 1 ? 's' : ''}) a été transmise à notre équipe. Elle sera vérifiée puis publiée sur ImmoConnect sous 24 à 48h.</>}
          </p>
          <Link to="/tableau-de-bord" className="inline-flex items-center gap-2 bg-[#14532D] text-white px-5 py-3 rounded-xl font-bold hover:bg-[#052e16] transition-colors">
            <LayoutDashboard size={18} /> Voir mon tableau de bord
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#EFE7D4] py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center gap-2 mb-2">
          <Home className="text-[#14532D]" size={22} />
          <h1 className="text-2xl font-bold text-gray-800">{isEdit ? 'Modifier mon annonce' : 'Publier mon bien à Parakou'}</h1>
        </div>
        <p className="text-gray-500 mb-8">
          {isEdit ? 'Mettez à jour les informations de votre bien.' : 'Décrivez votre bien : notre équipe vérifie chaque demande avant mise en ligne.'}
        </p>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Titre de l'annonce *</label>
            <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} type="text" placeholder="Ex: Villa moderne avec jardin à Titirou"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#14532D]" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Vente ou location *</label>
              <select
                value={form.purpose}
                onChange={(e) => {
                  const purpose = e.target.value as Property['purpose'];
                  const allowed = propertyTypesByPurpose[purpose];
                  setForm({ ...form, purpose, type: allowed.includes(form.type) ? form.type : '' });
                }}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#14532D] text-gray-700"
              >
                <option value="vente">Vente</option>
                <option value="location">Location</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Type de bien *</label>
              <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value, features: [] })}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#14532D] text-gray-700">
                <option value="">Sélectionner...</option>
                {availableTypes.map((t) => <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>)}
              </select>
            </div>
            {form.type === 'autre' && (
              <div className="col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Précisez le type de bien *</label>
                <input value={form.customType} onChange={(e) => setForm({ ...form, customType: e.target.value })} type="text" placeholder="Ex: Hangar, magasin, atelier..."
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#14532D]" />
              </div>
            )}
          </div>

          {/* Location */}
          <div className="border border-gray-100 rounded-xl p-4 space-y-3">
            <h3 className="text-sm font-bold text-gray-700 flex items-center gap-1.5"><MapPinned size={16} className="text-[#14532D]" /> Localisation</h3>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Quartier *</label>
              <select value={form.neighborhood} onChange={(e) => setForm({ ...form, neighborhood: e.target.value })}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#14532D] text-gray-700">
                <option value="">Sélectionner...</option>
                {neighborhoods.map((n) => <option key={n} value={n}>{n}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Adresse précise</label>
              <input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} onPaste={handleAddressPaste} type="text" placeholder="Ex: Rue des Manguiers, Titirou"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#14532D]" />
              <p className="text-xs text-gray-400 mt-1">Texte libre (rue, repère) — pas un lien. Un lien collé ici est automatiquement redirigé vers le champ « Lien Google Maps » ci-dessous.</p>
            </div>
            {(form.neighborhood || form.address) && (
              <div>
                <iframe
                  title="Carte de localisation (aperçu approximatif)"
                  className="w-full h-48 rounded-xl border border-gray-200"
                  loading="lazy"
                  src={`https://www.google.com/maps?q=${encodeURIComponent(`${mapLocationQuery}, Parakou, Bénin`)}&output=embed`}
                />
                <p className="text-xs text-gray-400 mt-1">Aperçu approximatif basé sur le quartier/l'adresse. Ajoutez un lien Google Maps ci-dessous pour l'emplacement exact.</p>
              </div>
            )}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Lien Google Maps (optionnel)</label>
              <input value={form.mapLink} onChange={(e) => setForm({ ...form, mapLink: e.target.value })} type="url" placeholder="Ex: https://maps.app.goo.gl/..."
                className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#14532D]" />
              <p className="text-xs text-gray-400 mt-1">
                Collez ici le lien de partage Google Maps (bouton « Partager » dans l'app Maps) pour indiquer l'emplacement exact de votre bien aux clients.
              </p>
              {form.mapLink && (
                <a href={form.mapLink} target="_blank" rel="noopener noreferrer" className="text-xs text-[#14532D] font-medium hover:underline mt-1 inline-block">
                  Vérifier ce lien →
                </a>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Prix (FCFA) *</label>
              <input value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} type="number" placeholder="Ex: 25000000"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#14532D]" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{config.surfaceLabel} *</label>
              <input value={form.surface} onChange={(e) => setForm({ ...form, surface: e.target.value })} type="number" placeholder="Ex: 200"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#14532D]" />
            </div>
          </div>

          {(config.showRooms || config.showSalons) && (
            <div className="grid grid-cols-2 gap-3">
              {config.showRooms && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{config.roomsLabel}</label>
                  <input value={form.rooms} onChange={(e) => setForm({ ...form, rooms: e.target.value })} type="number" placeholder="Ex: 4"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#14532D]" />
                </div>
              )}
              {config.showSalons && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{config.salonsLabel}</label>
                  <input value={form.salons} onChange={(e) => setForm({ ...form, salons: e.target.value })} type="number" placeholder="Ex: 1"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#14532D]" />
                </div>
              )}
            </div>
          )}

          {config.bathroomsMode === 'count' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Salles de bain</label>
              <input value={form.bathrooms} onChange={(e) => setForm({ ...form, bathrooms: e.target.value })} type="number" placeholder="Ex: 2"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#14532D]" />
            </div>
          )}

          {config.bathroomsMode === 'access' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Sanitaire</label>
              <div className="grid grid-cols-2 gap-3">
                {(['interieur', 'exterieur'] as const).map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setForm({ ...form, sanitaire: option })}
                    className={`py-3 rounded-xl font-medium border transition-colors ${form.sanitaire === option ? 'bg-[#14532D] text-white border-[#14532D]' : 'bg-white text-gray-600 border-gray-200 hover:border-[#14532D]'}`}
                  >
                    {option === 'interieur' ? 'Intérieur (privé)' : 'Extérieur (partagé)'}
                  </button>
                ))}
              </div>
            </div>
          )}

          {config.featureOptions.length > 0 && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Équipements & caractéristiques</label>
              <div className="flex flex-wrap gap-2">
                {config.featureOptions.map((feature) => {
                  const active = form.features.includes(feature);
                  return (
                    <button
                      key={feature}
                      type="button"
                      onClick={() => toggleFeature(feature)}
                      className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-colors ${active ? 'bg-[#14532D] text-white border-[#14532D]' : 'bg-white text-gray-600 border-gray-200 hover:border-[#14532D]'}`}
                    >
                      {feature}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Photos du bien *</label>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
              {photoUrls.map((url, idx) => (
                <div key={url} className="relative aspect-square rounded-xl overflow-hidden border border-gray-200 group">
                  <img src={url} alt={`Photo ${idx + 1}`} className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => removePhoto(idx)}
                    className="absolute top-1 right-1 bg-black/60 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X size={14} />
                  </button>
                </div>
              ))}
              <label className="aspect-square rounded-xl border-2 border-dashed border-gray-300 flex flex-col items-center justify-center gap-1 text-gray-400 cursor-pointer hover:border-[#14532D] hover:text-[#14532D] transition-colors">
                <ImagePlus size={22} />
                <span className="text-xs font-medium">Ajouter</span>
                <input type="file" accept="image/*" multiple className="hidden" onChange={handlePhotoChange} />
              </label>
            </div>
            <p className="text-xs text-gray-400 mt-2">Ajoutez au moins une photo. Formats JPG, PNG — plusieurs photos possibles.</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={4} placeholder="Décrivez votre bien, ses équipements, son environnement..."
              className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#14532D] resize-none" />
          </div>

          <button
            onClick={handleSubmit}
            disabled={!canSubmit}
            className="w-full bg-[#14532D] text-white py-3 rounded-xl font-bold hover:bg-[#052e16] transition-colors disabled:opacity-50"
          >
            {isEdit ? 'Enregistrer les modifications' : 'Envoyer ma demande'}
          </button>
        </div>
      </div>
    </div>
  );
}
