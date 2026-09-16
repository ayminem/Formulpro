import React, { useState } from 'react';
import { X, Save, Plus, AlertCircle, Image as ImageIcon, Eye, Check } from 'lucide-react';
import { Sector } from '../../types';

interface SectorAdminModalProps {
  sectorToEdit?: Sector | null;
  onSaveSector: (sector: Partial<Sector>) => void;
  onClose: () => void;
}

export const SectorAdminModal: React.FC<SectorAdminModalProps> = ({
  sectorToEdit,
  onSaveSector,
  onClose,
}) => {
  const isEditing = !!sectorToEdit;

  const [name, setName] = useState(sectorToEdit?.name || '');
  const [description, setDescription] = useState(sectorToEdit?.description || '');
  const [imageUrl, setImageUrl] = useState(sectorToEdit?.imageUrl || '');
  const [iconType, setIconType] = useState(sectorToEdit?.iconType || 'others');
  const [accessLevel, setAccessLevel] = useState(sectorToEdit?.accessLevel || 'pro');
  const [status, setStatus] = useState(sectorToEdit?.status || 'published');
  const [subcategoriesStr, setSubcategoriesStr] = useState(
    sectorToEdit?.subcategories?.join(', ') || ''
  );
  const [featuredProductsStr, setFeaturedProductsStr] = useState(
    sectorToEdit?.featuredProducts?.join(', ') || ''
  );
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      setErrorMsg('Le nom du secteur est obligatoire.');
      return;
    }
    if (!description.trim()) {
      setErrorMsg('La description du secteur est obligatoire.');
      return;
    }

    const subcategories = subcategoriesStr
      .split(',')
      .map(s => s.trim())
      .filter(Boolean);

    const featuredProducts = featuredProductsStr
      .split(',')
      .map(s => s.trim())
      .filter(Boolean);

    onSaveSector({
      id: sectorToEdit?.id || `sec-custom-${Date.now()}`,
      name: name.trim(),
      description: description.trim(),
      imageUrl: imageUrl.trim() || 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80',
      iconType,
      accessLevel: accessLevel as any,
      status: status as any,
      subcategories: subcategories.length > 0 ? subcategories : ['Général'],
      featuredProducts: featuredProducts.length > 0 ? featuredProducts : ['Produit standard'],
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-xs p-4 overflow-y-auto">
      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-200 my-8">
        
        {/* Header */}
        <div className="p-5 sm:p-6 bg-slate-900 text-white flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold">
              {isEditing ? `Modifier le secteur : ${sectorToEdit.name}` : 'Créer un nouveau secteur'}
            </h3>
            <p className="text-xs text-slate-300 mt-0.5">
              Gestion du catalogue agroalimentaire FORMULAPRO®
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          
          {errorMsg && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Name & Icon type */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Nom du secteur *
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="ex: Boissons gazeuses & Thés"
                className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-300 bg-slate-50 focus:bg-white focus:border-[#0066cc] focus:outline-hidden"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Archétype visuel / Icône
              </label>
              <select
                value={iconType}
                onChange={(e) => setIconType(e.target.value)}
                className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-300 bg-slate-50 focus:bg-white focus:border-[#0066cc] focus:outline-hidden"
              >
                <option value="dairy">Produits laitiers (Bleu)</option>
                <option value="sauces">Sauces & Condiments (Orange)</option>
                <option value="drinks">Boissons (Vert)</option>
                <option value="bakery">Boulangerie (Ambre)</option>
                <option value="pastry">Pâtisserie (Rose)</option>
                <option value="confectionery">Confiserie (Violet)</option>
                <option value="meat">Produits carnés (Rouge)</option>
                <option value="fruits_veg">Fruits & Légumes (Émeraude)</option>
                <option value="seafood">Produits de la mer (Cyan)</option>
                <option value="gluten_free">Sans gluten (Bleu azur)</option>
                <option value="frozen">Surgelés (Indigo)</option>
                <option value="others">Autres secteurs (Gris)</option>
              </select>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Description courte *
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={2}
              placeholder="Description synthétique des produits et technologies de la filière..."
              className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-300 bg-slate-50 focus:bg-white focus:border-[#0066cc] focus:outline-hidden"
              required
            />
          </div>

          {/* Image URL */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              URL de l'image de couverture (Unsplash / CDN)
            </label>
            <input
              type="url"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://images.unsplash.com/photo-..."
              className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-300 bg-slate-50 focus:bg-white focus:border-[#0066cc] focus:outline-hidden"
            />
          </div>

          {/* Access level & Status */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Niveau d'accès minimum
              </label>
              <select
                value={accessLevel}
                onChange={(e) => setAccessLevel(e.target.value as any)}
                className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-300 bg-slate-50 focus:bg-white focus:border-[#0066cc] focus:outline-hidden"
              >
                <option value="public">Public</option>
                <option value="free">Compte gratuit</option>
                <option value="essential">Abonnement essentiel</option>
                <option value="pro">Abonnement professionnel</option>
                <option value="enterprise">Abonnement entreprise</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Statut de publication
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as any)}
                className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-300 bg-slate-50 focus:bg-white focus:border-[#0066cc] focus:outline-hidden"
              >
                <option value="published">Publié (En ligne)</option>
                <option value="draft">Brouillon (En révision)</option>
                <option value="archived">Archivé</option>
              </select>
            </div>
          </div>

          {/* Subcategories */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Sous-catégories (séparées par des virgules)
            </label>
            <input
              type="text"
              value={subcategoriesStr}
              onChange={(e) => setSubcategoriesStr(e.target.value)}
              placeholder="Catégorie 1, Catégorie 2, Catégorie 3..."
              className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-300 bg-slate-50 focus:bg-white focus:border-[#0066cc] focus:outline-hidden"
            />
          </div>

          {/* Featured Products */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Produits industriels phares (séparés par des virgules)
            </label>
            <input
              type="text"
              value={featuredProductsStr}
              onChange={(e) => setFeaturedProductsStr(e.target.value)}
              placeholder="Produit A 100g, Produit B 500ml..."
              className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-300 bg-slate-50 focus:bg-white focus:border-[#0066cc] focus:outline-hidden"
            />
          </div>

          {/* Footer Buttons */}
          <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-xs font-bold text-white bg-[#0066cc] hover:bg-[#0055b3] rounded-xl shadow-md shadow-blue-500/20 transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{isEditing ? 'Enregistrer les modifications' : 'Créer le secteur'}</span>
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
