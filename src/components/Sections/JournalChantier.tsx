import React, { useMemo, useState } from 'react';
import { Plus, Edit, Trash2, BookOpen, Search, CloudSun } from 'lucide-react';
import { useRealtimeSupabase } from '../../hooks/useRealtimeSupabase';
import { journalService, JournalEntry } from '../../services/journalService';
import { chantierService } from '../../services/chantierService';
import { Chantier } from '../../types';
import { Modal } from '../Common/Modal';
import { Button } from '../Common/Button';

export const JournalChantier: React.FC = () => {
  const { data: entries, refresh } = useRealtimeSupabase<JournalEntry>({
    table: 'journal_chantier',
    fetchFunction: journalService.getAll,
  });
  const { data: chantiers } = useRealtimeSupabase<Chantier>({
    table: 'chantiers',
    fetchFunction: chantierService.getAll,
  });

  const [search, setSearch] = useState('');
  const [chantierFilter, setChantierFilter] = useState('all');
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<JournalEntry | null>(null);

  const filtered = useMemo(() => {
    return (entries || []).filter((entry) => {
      const text = `${entry.travaux} ${entry.incidents} ${entry.auteur} ${entry.chantierNom || ''}`.toLowerCase();
      return text.includes(search.toLowerCase()) && (chantierFilter === 'all' || entry.chantierId === chantierFilter);
    });
  }, [entries, search, chantierFilter]);

  const handleSave = async (formData: FormData) => {
    const payload = {
      chantierId: String(formData.get('chantierId') || ''),
      date: String(formData.get('date') || ''),
      meteo: String(formData.get('meteo') || ''),
      effectif: Number(formData.get('effectif') || 0),
      travaux: String(formData.get('travaux') || ''),
      incidents: String(formData.get('incidents') || ''),
      auteur: String(formData.get('auteur') || ''),
    };
    try {
      if (editing) await journalService.update(editing.id, payload);
      else await journalService.create(payload);
      setOpen(false);
      setEditing(null);
      refresh();
    } catch (error) {
      console.error(error);
      alert('Impossible d’enregistrer le journal');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Journal de chantier</h1>
          <p className="text-sm text-gray-500">Compte-rendu quotidien : météo, effectifs, travaux et incidents</p>
        </div>
        <Button onClick={() => { setEditing(null); setOpen(true); }}><Plus className="w-4 h-4 mr-2" />Nouvelle entrée</Button>
      </div>

      <div className="bg-white border rounded-lg p-4 flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Rechercher dans le journal..." className="w-full pl-9 pr-3 py-2 border rounded-lg" />
        </div>
        <select value={chantierFilter} onChange={(e) => setChantierFilter(e.target.value)} className="border rounded-lg px-3 py-2">
          <option value="all">Tous les chantiers</option>
          {(chantiers || []).map((chantier) => <option key={chantier.id} value={chantier.id}>{chantier.nom}</option>)}
        </select>
      </div>

      <div className="space-y-3">
        {filtered.map((entry) => (
          <article key={entry.id} className="bg-white border rounded-lg p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm text-gray-500">{new Date(entry.date).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</p>
                <h2 className="text-lg font-semibold text-gray-800">{entry.chantierNom || chantiers?.find((chantier) => chantier.id === entry.chantierId)?.nom}</h2>
              </div>
              <div className="flex gap-2">
                <button onClick={() => { setEditing(entry); setOpen(true); }} className="p-1 text-blue-600"><Edit className="w-4 h-4" /></button>
                <button onClick={async () => { if (confirm('Supprimer cette entrée ?')) { await journalService.delete(entry.id); refresh(); } }} className="p-1 text-red-600"><Trash2 className="w-4 h-4" /></button>
              </div>
            </div>
            <div className="mt-3 flex flex-wrap gap-4 text-sm text-gray-600">
              <span className="inline-flex items-center gap-1"><CloudSun className="w-4 h-4" />{entry.meteo || 'Météo non renseignée'}</span>
              <span>{entry.effectif} personne{entry.effectif > 1 ? 's' : ''}</span>
              <span>Rédigé par {entry.auteur || '—'}</span>
            </div>
            <p className="mt-3 text-gray-800">{entry.travaux}</p>
            {entry.incidents && <p className="mt-2 text-sm text-amber-800 bg-amber-50 border border-amber-100 rounded-lg px-3 py-2">Incident : {entry.incidents}</p>}
          </article>
        ))}
        {filtered.length === 0 && (
          <div className="bg-white border rounded-lg p-10 text-center text-gray-500">
            <BookOpen className="w-8 h-8 mx-auto mb-2 text-gray-300" />
            Aucune entrée de journal
          </div>
        )}
      </div>

      <Modal isOpen={open} onClose={() => setOpen(false)} title={editing ? 'Modifier l’entrée' : 'Nouvelle entrée de journal'} size="lg">
        <form className="p-4 space-y-4" onSubmit={(e) => { e.preventDefault(); handleSave(new FormData(e.currentTarget)); }}>
          <label className="text-sm block">Chantier
            <select name="chantierId" required defaultValue={editing?.chantierId || ''} className="mt-1 w-full border rounded-lg px-3 py-2">
              <option value="">Choisir un chantier</option>
              {(chantiers || []).map((chantier) => <option key={chantier.id} value={chantier.id}>{chantier.nom}</option>)}
            </select>
          </label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <label className="text-sm">Date<input type="date" name="date" required defaultValue={editing?.date || new Date().toISOString().slice(0, 10)} className="mt-1 w-full border rounded-lg px-3 py-2" /></label>
            <label className="text-sm">Météo<input name="meteo" defaultValue={editing?.meteo || ''} placeholder="Ex. Couvert, 5 °C" className="mt-1 w-full border rounded-lg px-3 py-2" /></label>
            <label className="text-sm">Effectif<input type="number" name="effectif" min={0} defaultValue={editing?.effectif ?? 0} className="mt-1 w-full border rounded-lg px-3 py-2" /></label>
          </div>
          <label className="text-sm block">Travaux réalisés<textarea name="travaux" required defaultValue={editing?.travaux || ''} rows={4} className="mt-1 w-full border rounded-lg px-3 py-2" /></label>
          <label className="text-sm block">Incidents<textarea name="incidents" defaultValue={editing?.incidents || ''} rows={2} className="mt-1 w-full border rounded-lg px-3 py-2" /></label>
          <label className="text-sm block">Auteur<input name="auteur" defaultValue={editing?.auteur || ''} className="mt-1 w-full border rounded-lg px-3 py-2" /></label>
          <div className="flex justify-end gap-2">
            <Button type="button" variant="secondary" onClick={() => setOpen(false)}>Annuler</Button>
            <Button type="submit">Enregistrer</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
