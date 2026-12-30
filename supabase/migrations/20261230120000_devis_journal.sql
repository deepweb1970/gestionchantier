-- Devis et journal de chantier

CREATE TABLE IF NOT EXISTS devis (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  numero text NOT NULL UNIQUE,
  client_id uuid REFERENCES clients(id) ON DELETE CASCADE,
  chantier_id uuid REFERENCES chantiers(id) ON DELETE SET NULL,
  date_emission date NOT NULL,
  date_validite date NOT NULL,
  montant_ht numeric(12,2) NOT NULL DEFAULT 0,
  tva numeric(12,2) NOT NULL DEFAULT 0,
  montant_ttc numeric(12,2) NOT NULL DEFAULT 0,
  statut text NOT NULL DEFAULT 'brouillon' CHECK (statut IN ('brouillon', 'envoye', 'accepte', 'refuse', 'expire')),
  notes text DEFAULT '',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS devis_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  devis_id uuid REFERENCES devis(id) ON DELETE CASCADE,
  description text NOT NULL,
  quantite numeric(10,2) NOT NULL DEFAULT 1,
  prix_unitaire numeric(10,2) NOT NULL,
  total numeric(12,2) NOT NULL,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS journal_chantier (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  chantier_id uuid REFERENCES chantiers(id) ON DELETE CASCADE,
  date date NOT NULL,
  meteo text DEFAULT '',
  effectif integer DEFAULT 0,
  travaux text NOT NULL,
  incidents text DEFAULT '',
  auteur text DEFAULT '',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE devis ENABLE ROW LEVEL SECURITY;
ALTER TABLE devis_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE journal_chantier ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users can manage devis" ON devis
  FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Authenticated users can manage devis items" ON devis_items
  FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Authenticated users can manage journal" ON journal_chantier
  FOR ALL TO authenticated USING (true) WITH CHECK (true);
