import { supabase } from '../lib/supabase';

export interface JournalEntry {
  id: string;
  chantierId: string;
  date: string;
  meteo: string;
  effectif: number;
  travaux: string;
  incidents: string;
  auteur: string;
  chantierNom?: string;
}

const toEntry = (row: any): JournalEntry => ({
  id: row.id,
  chantierId: row.chantier_id,
  date: row.date,
  meteo: row.meteo || '',
  effectif: Number(row.effectif || 0),
  travaux: row.travaux || '',
  incidents: row.incidents || '',
  auteur: row.auteur || '',
  chantierNom: row.chantiers?.nom,
});

export const journalService = {
  async getAll(): Promise<JournalEntry[]> {
    const { data, error } = await supabase
      .from('journal_chantier')
      .select('*, chantiers(nom)')
      .order('date', { ascending: false });
    if (error) throw error;
    return (data || []).map(toEntry);
  },

  async create(entry: Omit<JournalEntry, 'id' | 'chantierNom'>): Promise<JournalEntry> {
    const { data, error } = await supabase
      .from('journal_chantier')
      .insert({
        chantier_id: entry.chantierId,
        date: entry.date,
        meteo: entry.meteo,
        effectif: entry.effectif,
        travaux: entry.travaux,
        incidents: entry.incidents,
        auteur: entry.auteur,
      })
      .select('*, chantiers(nom)')
      .single();
    if (error) throw error;
    return toEntry(data);
  },

  async update(id: string, entry: Partial<Omit<JournalEntry, 'id' | 'chantierNom'>>): Promise<void> {
    const payload: Record<string, unknown> = {};
    if (entry.chantierId !== undefined) payload.chantier_id = entry.chantierId;
    if (entry.date !== undefined) payload.date = entry.date;
    if (entry.meteo !== undefined) payload.meteo = entry.meteo;
    if (entry.effectif !== undefined) payload.effectif = entry.effectif;
    if (entry.travaux !== undefined) payload.travaux = entry.travaux;
    if (entry.incidents !== undefined) payload.incidents = entry.incidents;
    if (entry.auteur !== undefined) payload.auteur = entry.auteur;
    const { error } = await supabase.from('journal_chantier').update(payload).eq('id', id);
    if (error) throw error;
  },

  async delete(id: string): Promise<void> {
    const { error } = await supabase.from('journal_chantier').delete().eq('id', id);
    if (error) throw error;
  },
};
