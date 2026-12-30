import { supabase } from '../lib/supabase';

export type DevisStatut = 'brouillon' | 'envoye' | 'accepte' | 'refuse' | 'expire';

export interface DevisItem {
  id: string;
  description: string;
  quantite: number;
  prixUnitaire: number;
  total: number;
}

export interface Devis {
  id: string;
  numero: string;
  clientId: string;
  chantierId?: string;
  dateEmission: string;
  dateValidite: string;
  montantHT: number;
  tva: number;
  montantTTC: number;
  statut: DevisStatut;
  notes: string;
  items: DevisItem[];
  clientNom?: string;
  chantierNom?: string;
}

const toItem = (row: any): DevisItem => ({
  id: row.id,
  description: row.description,
  quantite: Number(row.quantite),
  prixUnitaire: Number(row.prix_unitaire),
  total: Number(row.total),
});

const toDevis = (row: any): Devis => ({
  id: row.id,
  numero: row.numero,
  clientId: row.client_id || '',
  chantierId: row.chantier_id || undefined,
  dateEmission: row.date_emission,
  dateValidite: row.date_validite,
  montantHT: Number(row.montant_ht),
  tva: Number(row.tva),
  montantTTC: Number(row.montant_ttc),
  statut: row.statut,
  notes: row.notes || '',
  items: (row.devis_items || []).map(toItem),
  clientNom: row.clients?.nom,
  chantierNom: row.chantiers?.nom,
});

export const devisService = {
  async getAll(): Promise<Devis[]> {
    const { data, error } = await supabase
      .from('devis')
      .select('*, devis_items(*), clients(nom), chantiers(nom)')
      .order('date_emission', { ascending: false });
    if (error) throw error;
    return (data || []).map(toDevis);
  },

  async create(devis: Omit<Devis, 'id' | 'items' | 'clientNom' | 'chantierNom'>, items: Omit<DevisItem, 'id'>[]): Promise<Devis> {
    const { data, error } = await supabase
      .from('devis')
      .insert({
        numero: devis.numero,
        client_id: devis.clientId,
        chantier_id: devis.chantierId || null,
        date_emission: devis.dateEmission,
        date_validite: devis.dateValidite,
        montant_ht: devis.montantHT,
        tva: devis.tva,
        montant_ttc: devis.montantTTC,
        statut: devis.statut,
        notes: devis.notes,
      })
      .select()
      .single();
    if (error) throw error;

    if (items.length > 0) {
      const { error: itemsError } = await supabase.from('devis_items').insert(
        items.map((item) => ({
          devis_id: data.id,
          description: item.description,
          quantite: item.quantite,
          prix_unitaire: item.prixUnitaire,
          total: item.total,
        }))
      );
      if (itemsError) throw itemsError;
    }

    const created = await this.getAll();
    return created.find((item) => item.id === data.id)!;
  },

  async update(id: string, devis: Partial<Omit<Devis, 'id' | 'items'>>): Promise<void> {
    const payload: Record<string, unknown> = {};
    if (devis.numero !== undefined) payload.numero = devis.numero;
    if (devis.clientId !== undefined) payload.client_id = devis.clientId;
    if (devis.chantierId !== undefined) payload.chantier_id = devis.chantierId || null;
    if (devis.dateEmission !== undefined) payload.date_emission = devis.dateEmission;
    if (devis.dateValidite !== undefined) payload.date_validite = devis.dateValidite;
    if (devis.montantHT !== undefined) payload.montant_ht = devis.montantHT;
    if (devis.tva !== undefined) payload.tva = devis.tva;
    if (devis.montantTTC !== undefined) payload.montant_ttc = devis.montantTTC;
    if (devis.statut !== undefined) payload.statut = devis.statut;
    if (devis.notes !== undefined) payload.notes = devis.notes;
    const { error } = await supabase.from('devis').update(payload).eq('id', id);
    if (error) throw error;
  },

  async replaceItems(devisId: string, items: Omit<DevisItem, 'id'>[]): Promise<void> {
    const { error: deleteError } = await supabase.from('devis_items').delete().eq('devis_id', devisId);
    if (deleteError) throw deleteError;
    if (items.length === 0) return;
    const { error } = await supabase.from('devis_items').insert(
      items.map((item) => ({
        devis_id: devisId,
        description: item.description,
        quantite: item.quantite,
        prix_unitaire: item.prixUnitaire,
        total: item.total,
      }))
    );
    if (error) throw error;
  },

  async delete(id: string): Promise<void> {
    await supabase.from('devis_items').delete().eq('devis_id', id);
    const { error } = await supabase.from('devis').delete().eq('id', id);
    if (error) throw error;
  },
};
