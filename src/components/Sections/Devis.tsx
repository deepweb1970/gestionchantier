import React, { useMemo, useState } from 'react';
import { Plus, Edit, Trash2, FileText, Search, CheckCircle, ArrowRight } from 'lucide-react';
import { useRealtimeSupabase } from '../../hooks/useRealtimeSupabase';
import { devisService, Devis as DevisType, DevisItem } from '../../services/devisService';
import { clientService } from '../../services/clientService';
import { chantierService } from '../../services/chantierService';
import { factureService } from '../../services/factureService';
import { Client, Chantier } from '../../types';
import { Modal } from '../Common/Modal';
import { Button } from '../Common/Button';

const statutLabel: Record<DevisType['statut'], string> = {
  brouillon: 'Brouillon',
  envoye: 'Envoyé',
  accepte: 'Accepté',
  refuse: 'Refusé',
  expire: 'Expiré',
};

const statutClass: Record<DevisType['statut'], string> = {
  brouillon: 'bg-gray-100 text-gray-800',
  envoye: 'bg-blue-100 text-blue-800',
  accepte: 'bg-green-100 text-green-800',
  refuse: 'bg-red-100 text-red-800',
  expire: 'bg-yellow-100 text-yellow-800',
};

export const DevisSection: React.FC = () => {
  const { data: devis, refresh } = useRealtimeSupabase<DevisType>({
    table: 'devis',
    fetchFunction: devisService.getAll,
  });
  const { data: clients } = useRealtimeSupabase<Client>({ table: 'clients', fetchFunction: clientService.getAll });
  const { data: chantiers } = useRealtimeSupabase<Chantier>({ table: 'chantiers', fetchFunction: chantierService.getAll });

  const [search, setSearch] = useState('');
  const [statut, setStatut] = useState('all');
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<DevisType | null>(null);
  const [items, setItems] = useState<DevisItem[]>([]);
  const [tauxTVA, setTauxTVA] = useState(20);

  const filtered = useMemo(() => {
    return (devis || []).filter((item) => {
      const haystack = `${item.numero} ${item.clientNom || ''} ${item.chantierNom || ''}`.toLowerCase();
      return haystack.includes(search.toLowerCase()) && (statut === 'all' || item.statut === statut);
    });
  }, [devis, search, statut]);

  const totals = () => {
    const montantHT = items.reduce((sum, item) => sum + item.total, 0);
    const tva = montantHT * (tauxTVA / 100);
    return { montantHT, tva, montantTTC: montantHT + tva };
  };

  const openCreate = () => {
    setEditing(null);
    setItems([{ id: 'new-1', description: '', quantite: 1, prixUnitaire: 0, total: 0 }]);
    setOpen(true);
  };

  const openEdit = (item: DevisType) => {
    setEditing(item);
    setItems(item.items.length ? item.items : [{ id: 'new-1', description: '', quantite: 1, prixUnitaire: 0, total: 0 }]);
    setTauxTVA(item.montantHT ? Math.round((item.tva / item.montantHT) * 100) : 20);
    setOpen(true);
  };

  const updateItem = (id: string, field: keyof DevisItem, value: string) => {
    setItems(items.map((item) => {
      if (item.id !== id) return item;
      const next = { ...item, [field]: field === 'description' ? value : Number(value) };
      next.total = Number(next.quantite) * Number(next.prixUnitaire);
      return next;
    }));
  };

  const handleSave = async (formData: FormData) => {
    const amounts = totals();
    const payload = {
      numero: String(formData.get('numero') || ''),
      clientId: String(formData.get('clientId') || ''),
      chantierId: String(formData.get('chantierId') || '') || undefined,
      dateEmission: String(formData.get('dateEmission') || ''),
      dateValidite: String(formData.get('dateValidite') || ''),
      montantHT: amounts.montantHT,
      tva: amounts.tva,
      montantTTC: amounts.montantTTC,
      statut: String(formData.get('statut') || 'brouillon') as DevisType['statut'],
      notes: String(formData.get('notes') || ''),
    };
    const lines = items.filter((item) => item.description.trim()).map(({ id, ...item }) => item);

    try {
      if (editing) {
        await devisService.update(editing.id, payload);
        await devisService.replaceItems(editing.id, lines);
      } else {
        await devisService.create(payload, lines);
      }
      setOpen(false);
      refresh();
    } catch (error) {
      console.error(error);
      alert('Impossible d’enregistrer le devis');
    }
  };

  const convertToFacture = async (item: DevisType) => {
    if (item.statut !== 'accepte') {
      alert('Seuls les devis acceptés peuvent être facturés.');
      return;
    }
    try {
      const year = new Date().getFullYear();
      await factureService.create({
        numero: `FAC-${year}-${String(Date.now()).slice(-3)}`,
        clientId: item.clientId,
        chantierId: item.chantierId || '',
        dateEmission: new Date().toISOString().slice(0, 10),
        dateEcheance: new Date(Date.now() + 30 * 86400000).toISOString().slice(0, 10),
        montantHT: item.montantHT,
        tva: item.tva,
        montantTTC: item.montantTTC,
        statut: 'brouillon',
        items: item.items,
      }, item.items.map(({ id, ...line }) => line));
      alert(`Facture créée à partir de ${item.numero}`);
    } catch (error) {
      console.error(error);
      alert('La conversion en facture a échoué');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Devis</h1>
          <p className="text-sm text-gray-500">Chiffrage, suivi des offres et conversion en facture</p>
        </div>
        <Button onClick={openCreate}><Plus className="w-4 h-4 mr-2" />Nouveau devis</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white border rounded-lg p-4">
          <p className="text-sm text-gray-500">Devis en cours</p>
          <p className="text-2xl font-bold">{(devis || []).filter((item) => item.statut === 'envoye' || item.statut === 'brouillon').length}</p>
        </div>
        <div className="bg-white border rounded-lg p-4">
          <p className="text-sm text-gray-500">Montant accepté</p>
          <p className="text-2xl font-bold">{(devis || []).filter((item) => item.statut === 'accepte').reduce((sum, item) => sum + item.montantTTC, 0).toLocaleString('fr-FR')} €</p>
        </div>
        <div className="bg-white border rounded-lg p-4">
          <p className="text-sm text-gray-500">Taux d’acceptation</p>
          <p className="text-2xl font-bold">
            {(devis || []).length === 0 ? '0' : Math.round(((devis || []).filter((item) => item.statut === 'accepte').length / (devis || []).length) * 100)} %
          </p>
        </div>
      </div>

      <div className="bg-white border rounded-lg p-4 flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Rechercher un devis, un client..." className="w-full pl-9 pr-3 py-2 border rounded-lg" />
        </div>
        <select value={statut} onChange={(e) => setStatut(e.target.value)} className="border rounded-lg px-3 py-2">
          <option value="all">Tous les statuts</option>
          {Object.entries(statutLabel).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </select>
      </div>

      <div className="bg-white border rounded-lg overflow-hidden">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50 text-left text-gray-600">
            <tr>
              <th className="px-4 py-3">Numéro</th>
              <th className="px-4 py-3">Client</th>
              <th className="px-4 py-3">Chantier</th>
              <th className="px-4 py-3">Validité</th>
              <th className="px-4 py-3">Montant TTC</th>
              <th className="px-4 py-3">Statut</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((item) => (
              <tr key={item.id} className="border-t">
                <td className="px-4 py-3 font-medium">{item.numero}</td>
                <td className="px-4 py-3">{item.clientNom || clients?.find((client) => client.id === item.clientId)?.nom}</td>
                <td className="px-4 py-3">{item.chantierNom || '—'}</td>
                <td className="px-4 py-3">{new Date(item.dateValidite).toLocaleDateString('fr-FR')}</td>
                <td className="px-4 py-3">{item.montantTTC.toLocaleString('fr-FR')} €</td>
                <td className="px-4 py-3"><span className={`px-2 py-1 rounded-full text-xs ${statutClass[item.statut]}`}>{statutLabel[item.statut]}</span></td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    <button onClick={() => openEdit(item)} className="p-1 text-blue-600" title="Modifier"><Edit className="w-4 h-4" /></button>
                    <button onClick={() => convertToFacture(item)} className="p-1 text-green-600" title="Convertir en facture"><ArrowRight className="w-4 h-4" /></button>
                    <button onClick={async () => { if (confirm('Supprimer ce devis ?')) { await devisService.delete(item.id); refresh(); } }} className="p-1 text-red-600" title="Supprimer"><Trash2 className="w-4 h-4" /></button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan={7} className="px-4 py-10 text-center text-gray-500"><FileText className="w-8 h-8 mx-auto mb-2 text-gray-300" />Aucun devis</td></tr>
            )}
          </tbody>
        </table>
      </div>

      <Modal isOpen={open} onClose={() => setOpen(false)} title={editing ? 'Modifier le devis' : 'Nouveau devis'} size="xl">
        <form className="p-4 space-y-4" onSubmit={(e) => { e.preventDefault(); handleSave(new FormData(e.currentTarget)); }}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="text-sm">Numéro<input name="numero" required defaultValue={editing?.numero || `DEV-${new Date().getFullYear()}-${String((devis || []).length + 1).padStart(3, '0')}`} className="mt-1 w-full border rounded-lg px-3 py-2" /></label>
            <label className="text-sm">Statut
              <select name="statut" defaultValue={editing?.statut || 'brouillon'} className="mt-1 w-full border rounded-lg px-3 py-2">
                {Object.entries(statutLabel).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
              </select>
            </label>
            <label className="text-sm">Client
              <select name="clientId" required defaultValue={editing?.clientId || ''} className="mt-1 w-full border rounded-lg px-3 py-2">
                <option value="">Choisir un client</option>
                {(clients || []).map((client) => <option key={client.id} value={client.id}>{client.nom}</option>)}
              </select>
            </label>
            <label className="text-sm">Chantier
              <select name="chantierId" defaultValue={editing?.chantierId || ''} className="mt-1 w-full border rounded-lg px-3 py-2">
                <option value="">Aucun</option>
                {(chantiers || []).map((chantier) => <option key={chantier.id} value={chantier.id}>{chantier.nom}</option>)}
              </select>
            </label>
            <label className="text-sm">Date d’émission<input type="date" name="dateEmission" required defaultValue={editing?.dateEmission || new Date().toISOString().slice(0, 10)} className="mt-1 w-full border rounded-lg px-3 py-2" /></label>
            <label className="text-sm">Date de validité<input type="date" name="dateValidite" required defaultValue={editing?.dateValidite || ''} className="mt-1 w-full border rounded-lg px-3 py-2" /></label>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <h3 className="font-medium">Lignes</h3>
              <button type="button" onClick={() => setItems([...items, { id: `new-${Date.now()}`, description: '', quantite: 1, prixUnitaire: 0, total: 0 }])} className="text-sm text-blue-600">Ajouter une ligne</button>
            </div>
            {items.map((item) => (
              <div key={item.id} className="grid grid-cols-12 gap-2">
                <input value={item.description} onChange={(e) => updateItem(item.id, 'description', e.target.value)} placeholder="Description" className="col-span-6 border rounded-lg px-3 py-2" />
                <input type="number" value={item.quantite} onChange={(e) => updateItem(item.id, 'quantite', e.target.value)} className="col-span-2 border rounded-lg px-3 py-2" />
                <input type="number" value={item.prixUnitaire} onChange={(e) => updateItem(item.id, 'prixUnitaire', e.target.value)} className="col-span-2 border rounded-lg px-3 py-2" />
                <div className="col-span-2 flex items-center justify-end text-sm">{item.total.toLocaleString('fr-FR')} €</div>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <label className="text-sm">TVA %<input type="number" value={tauxTVA} onChange={(e) => setTauxTVA(Number(e.target.value))} className="ml-2 w-20 border rounded-lg px-2 py-1" /></label>
            <div className="ml-auto text-sm text-right">
              <div>HT : {totals().montantHT.toLocaleString('fr-FR')} €</div>
              <div className="font-semibold">TTC : {totals().montantTTC.toLocaleString('fr-FR')} €</div>
            </div>
          </div>

          <label className="text-sm block">Notes<textarea name="notes" defaultValue={editing?.notes || ''} className="mt-1 w-full border rounded-lg px-3 py-2" rows={3} /></label>
          <div className="flex justify-end gap-2">
            <Button type="button" variant="secondary" onClick={() => setOpen(false)}>Annuler</Button>
            <Button type="submit"><CheckCircle className="w-4 h-4 mr-2" />Enregistrer</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
