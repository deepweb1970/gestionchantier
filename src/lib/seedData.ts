type Row = Record<string, unknown>;

const now = '2026-12-30T08:00:00.000Z';

export function createSeedDatabase(): Record<string, Row[]> {
  return {
    clients: [
      { id: '1', nom: 'Martin Dubois', type: 'particulier', email: 'martin.dubois@email.com', telephone: '01 42 36 18 20', adresse: '123 Rue de la Paix, 75001 Paris', siret: null, contact_principal: 'Martin Dubois', notes: 'Client fidèle, paiements ponctuels.', created_at: now, updated_at: now },
      { id: '2', nom: 'Sophie Martin', type: 'particulier', email: 'sophie.martin@email.com', telephone: '01 45 62 90 11', adresse: '45 Avenue des Champs-Élysées, 75008 Paris', siret: null, contact_principal: 'Sophie Martin', notes: 'Architecte d’intérieur, exigeante sur les finitions.', created_at: now, updated_at: now },
      { id: '3', nom: 'Pierre Durand', type: 'particulier', email: 'pierre.durand@email.com', telephone: '04 91 22 10 08', adresse: '78 Rue du Commerce, 13001 Marseille', siret: null, contact_principal: 'Pierre Durand', notes: 'Extension terminée, envisage une piscine.', created_at: now, updated_at: now },
      { id: '4', nom: 'Entreprise ABC', type: 'entreprise', email: 'contact@entreprise-abc.com', telephone: '04 78 55 12 40', adresse: '12 Zone Industrielle, 69100 Villeurbanne', siret: '12345678901234', contact_principal: 'M. Leblanc', notes: 'Délai de paiement 60 jours.', created_at: now, updated_at: now },
      { id: '5', nom: 'Marie Lefevre', type: 'particulier', email: 'marie.lefevre@email.com', telephone: '05 56 44 21 09', adresse: '34 Rue de la République, 33000 Bordeaux', siret: null, contact_principal: 'Marie Lefevre', notes: 'Privilégie les matériaux biosourcés.', created_at: now, updated_at: now },
      { id: '6', nom: 'SCI Immobilier Plus', type: 'entreprise', email: 'gestion@sci-immobilier.com', telephone: '03 20 11 45 67', adresse: '89 Avenue de la Liberté, 59000 Lille', siret: '98765432109876', contact_principal: 'Mme Petit', notes: 'Plusieurs biens en rénovation.', created_at: now, updated_at: now },
    ],
    chantiers: [
      { id: '1', nom: 'Construction Villa Moderne', description: 'Villa de 200 m² avec piscine et garage', client_id: '1', adresse: '123 Rue de la Paix, 75001 Paris', date_debut: '2026-03-15', date_fin: '2026-11-30', statut: 'actif', avancement: 78, budget: 350000, heures_ouvriers_total: 1240, heures_materiel_total: 310, cout_main_oeuvre: 32800, cout_materiel: 18600, latitude: 48.8566, longitude: 2.3522, created_at: now, updated_at: now },
      { id: '2', nom: 'Rénovation Appartement Haussmannien', description: 'Rénovation complète d’un 4 pièces avec suite parentale', client_id: '2', adresse: '45 Avenue des Champs-Élysées, 75008 Paris', date_debut: '2026-06-01', date_fin: '2027-01-31', statut: 'actif', avancement: 52, budget: 120000, heures_ouvriers_total: 640, heures_materiel_total: 80, cout_main_oeuvre: 15400, cout_materiel: 4200, latitude: 48.8698, longitude: 2.3076, created_at: now, updated_at: now },
      { id: '3', nom: 'Extension Maison Contemporaine', description: 'Extension de 80 m² avec véranda', client_id: '3', adresse: '78 Rue du Commerce, 13001 Marseille', date_debut: '2026-02-01', date_fin: '2026-08-30', statut: 'termine', avancement: 100, budget: 180000, heures_ouvriers_total: 890, heures_materiel_total: 140, cout_main_oeuvre: 22100, cout_materiel: 9800, latitude: 43.2965, longitude: 5.3698, created_at: now, updated_at: now },
      { id: '4', nom: 'Immeuble de Bureaux', description: 'Immeuble R+3 avec parking souterrain', client_id: '4', adresse: '12 Zone Industrielle, 69100 Villeurbanne', date_debut: '2026-04-01', date_fin: '2027-06-30', statut: 'actif', avancement: 31, budget: 850000, heures_ouvriers_total: 2100, heures_materiel_total: 520, cout_main_oeuvre: 54600, cout_materiel: 41200, latitude: 45.764, longitude: 4.8357, created_at: now, updated_at: now },
      { id: '5', nom: 'Rénovation Énergétique', description: 'Isolation thermique et pompe à chaleur', client_id: '5', adresse: '34 Rue de la République, 33000 Bordeaux', date_debut: '2027-01-12', date_fin: '2027-03-20', statut: 'planifie', avancement: 0, budget: 65000, heures_ouvriers_total: 0, heures_materiel_total: 0, cout_main_oeuvre: 0, cout_materiel: 0, latitude: 44.8378, longitude: -0.5792, created_at: now, updated_at: now },
      { id: '6', nom: 'Réfection Toiture Lille', description: 'Reprise de couverture et zinguerie', client_id: '6', adresse: '89 Avenue de la Liberté, 59000 Lille', date_debut: '2026-11-03', date_fin: '2027-01-20', statut: 'pause', avancement: 40, budget: 48000, heures_ouvriers_total: 180, heures_materiel_total: 24, cout_main_oeuvre: 4600, cout_materiel: 3100, latitude: 50.6292, longitude: 3.0573, created_at: now, updated_at: now },
    ],
    ouvriers: [
      { id: '1', nom: 'Dubois', prenom: 'Jean', email: 'jean.dubois@chantier.com', telephone: '06 12 34 56 78', qualification: 'Chef d’équipe maçon', certifications: ['CACES R482', 'Habilitation électrique B0', 'SST'], date_embauche: '2020-01-15', statut: 'actif', taux_horaire: 28, adresse: '12 Rue de la Construction, 75019 Paris', created_at: now, updated_at: now },
      { id: '2', nom: 'Martin', prenom: 'Paul', email: 'paul.martin@chantier.com', telephone: '06 12 34 56 79', qualification: 'Électricien', certifications: ['Habilitation électrique B2V', 'IRVE', 'Qualifelec'], date_embauche: '2021-03-10', statut: 'actif', taux_horaire: 26, adresse: '34 Avenue de l’Électricité, 69003 Lyon', created_at: now, updated_at: now },
      { id: '3', nom: 'Leroy', prenom: 'Michel', email: 'michel.leroy@chantier.com', telephone: '06 12 34 56 80', qualification: 'Plombier-chauffagiste', certifications: ['PGN', 'Soudure cuivre', 'RGE QualiPAC'], date_embauche: '2019-06-20', statut: 'conge', taux_horaire: 25, adresse: '56 Rue de la Plomberie, 13002 Marseille', created_at: now, updated_at: now },
      { id: '4', nom: 'Rousseau', prenom: 'Antoine', email: 'antoine.rousseau@chantier.com', telephone: '06 12 34 56 81', qualification: 'Charpentier', certifications: ['CACES R486', 'Travail en hauteur'], date_embauche: '2022-09-01', statut: 'actif', taux_horaire: 24, adresse: '89 Impasse du Bois, 31000 Toulouse', created_at: now, updated_at: now },
      { id: '5', nom: 'Moreau', prenom: 'Sylvie', email: 'sylvie.moreau@chantier.com', telephone: '06 12 34 56 82', qualification: 'Peintre en bâtiment', certifications: ['CQP Peintre', 'Échafaudage'], date_embauche: '2023-02-15', statut: 'actif', taux_horaire: 22, adresse: '23 Rue des Artistes, 44000 Nantes', created_at: now, updated_at: now },
      { id: '6', nom: 'Bernard', prenom: 'Luc', email: 'luc.bernard@chantier.com', telephone: '06 12 34 56 83', qualification: 'Carreleur', certifications: ['CAP Carrelage', 'Mosaïque'], date_embauche: '2021-11-08', statut: 'actif', taux_horaire: 23, adresse: '67 Boulevard des Finitions, 67000 Strasbourg', created_at: now, updated_at: now },
    ],
    materiel: [
      { id: '1', nom: 'Pelleteuse CAT320D', type: 'Engin de terrassement', marque: 'Caterpillar', modele: '320D', numero_serie: 'CAT320D001', date_achat: '2022-01-15', valeur: 180000, statut: 'en_service', prochaine_maintenance: '2027-01-15', next_maintenance_hours: 500, localisation: 'Construction Villa Moderne', tarif_horaire: 85, usage_hours: 412, utilization_rate: 78, machine_hours: 486, created_at: now, updated_at: now },
      { id: '2', nom: 'Bétonnière Altrad B180', type: 'Équipement de construction', marque: 'Altrad', modele: 'B180', numero_serie: 'ALT180B002', date_achat: '2023-05-10', valeur: 1200, statut: 'disponible', prochaine_maintenance: '2027-02-01', next_maintenance_hours: 200, localisation: 'Dépôt principal', tarif_horaire: 15, usage_hours: 96, utilization_rate: 42, machine_hours: 118, created_at: now, updated_at: now },
      { id: '3', nom: 'Grue mobile Liebherr', type: 'Engin de levage', marque: 'Liebherr', modele: 'LTM1030', numero_serie: 'LIE1030003', date_achat: '2021-08-20', valeur: 450000, statut: 'maintenance', prochaine_maintenance: '2026-12-28', next_maintenance_hours: 300, localisation: 'Atelier', tarif_horaire: 120, usage_hours: 640, utilization_rate: 61, machine_hours: 712, created_at: now, updated_at: now },
      { id: '4', nom: 'Compacteur Bomag', type: 'Engin de compactage', marque: 'Bomag', modele: 'BW120AD', numero_serie: 'BOM120004', date_achat: '2023-03-12', valeur: 35000, statut: 'en_service', prochaine_maintenance: '2027-03-12', next_maintenance_hours: 250, localisation: 'Immeuble de Bureaux', tarif_horaire: 45, usage_hours: 188, utilization_rate: 55, machine_hours: 210, created_at: now, updated_at: now },
      { id: '5', nom: 'Nacelle Haulotte', type: 'Plateforme élévatrice', marque: 'Haulotte', modele: 'Compact 12', numero_serie: 'HAU12005', date_achat: '2022-11-05', valeur: 28000, statut: 'disponible', prochaine_maintenance: '2027-01-20', next_maintenance_hours: 180, localisation: 'Dépôt principal', tarif_horaire: 35, usage_hours: 74, utilization_rate: 33, machine_hours: 91, created_at: now, updated_at: now },
      { id: '6', nom: 'Marteau-piqueur Hilti', type: 'Outillage électroportatif', marque: 'Hilti', modele: 'TE 3000-AVR', numero_serie: 'HIL3000006', date_achat: '2023-07-18', valeur: 2500, statut: 'en_service', prochaine_maintenance: '2027-01-18', next_maintenance_hours: 120, localisation: 'Rénovation Appartement Haussmannien', tarif_horaire: 8, usage_hours: 54, utilization_rate: 47, machine_hours: 66, created_at: now, updated_at: now },
    ],
    utilisateurs: [
      { id: '1', nom: 'Admin', prenom: 'Super', email: 'admin@chantier.com', role: 'admin', derniere_connexion: '2026-12-30T08:10:00.000Z', actif: true, permissions: ['read', 'write', 'delete', 'manage_users', 'manage_workers', 'manage_projects', 'manage_equipment', 'manage_clients', 'manage_invoices', 'view_reports', 'create_reports', 'admin_settings'], created_at: now, updated_at: now },
      { id: '2', nom: 'Manager', prenom: 'Chef', email: 'manager@chantier.com', role: 'manager', derniere_connexion: '2026-12-29T16:45:00.000Z', actif: true, permissions: ['read', 'write', 'manage_workers', 'manage_projects', 'manage_equipment', 'manage_clients', 'manage_invoices', 'view_reports', 'create_reports'], created_at: now, updated_at: now },
      { id: '3', nom: 'Dupont', prenom: 'Marie', email: 'marie.dupont@chantier.com', role: 'employe', derniere_connexion: '2026-12-28T09:20:00.000Z', actif: true, permissions: ['read', 'view_reports'], created_at: now, updated_at: now },
      { id: '4', nom: 'Bernard', prenom: 'Pierre', email: 'pierre.bernard@chantier.com', role: 'employe', derniere_connexion: '2026-12-05T14:30:00.000Z', actif: false, permissions: ['read'], created_at: now, updated_at: now },
      { id: '5', nom: 'Moreau', prenom: 'Julie', email: 'julie.moreau@chantier.com', role: 'manager', derniere_connexion: '2026-12-30T07:15:00.000Z', actif: true, permissions: ['read', 'write', 'manage_workers', 'manage_projects', 'view_reports'], created_at: now, updated_at: now },
    ],
    factures: [
      { id: '1', numero: 'FAC-2026-001', client_id: '1', chantier_id: '1', date_emission: '2026-04-15', date_echeance: '2026-05-15', montant_ht: 45000, tva: 9000, montant_ttc: 54000, statut: 'payee', created_at: now, updated_at: now },
      { id: '2', numero: 'FAC-2026-002', client_id: '2', chantier_id: '2', date_emission: '2026-07-01', date_echeance: '2026-08-01', montant_ht: 18000, tva: 3600, montant_ttc: 21600, statut: 'payee', created_at: now, updated_at: now },
      { id: '3', numero: 'FAC-2026-003', client_id: '1', chantier_id: '1', date_emission: '2026-10-15', date_echeance: '2026-11-15', montant_ht: 62000, tva: 12400, montant_ttc: 74400, statut: 'retard', created_at: now, updated_at: now },
      { id: '4', numero: 'FAC-2026-004', client_id: '4', chantier_id: '4', date_emission: '2026-11-02', date_echeance: '2027-01-02', montant_ht: 120000, tva: 24000, montant_ttc: 144000, statut: 'envoyee', created_at: now, updated_at: now },
      { id: '5', numero: 'FAC-2026-005', client_id: '3', chantier_id: '3', date_emission: '2026-08-30', date_echeance: '2026-09-30', montant_ht: 35000, tva: 7000, montant_ttc: 42000, statut: 'payee', created_at: now, updated_at: now },
      { id: '6', numero: 'FAC-2026-006', client_id: '6', chantier_id: '6', date_emission: '2026-12-10', date_echeance: '2027-01-10', montant_ht: 12000, tva: 2400, montant_ttc: 14400, statut: 'envoyee', created_at: now, updated_at: now },
    ],
    facture_items: [
      { id: '1', facture_id: '1', description: 'Fondations et terrassement', quantite: 1, prix_unitaire: 45000, total: 45000, created_at: now },
      { id: '2', facture_id: '2', description: 'Démolition et évacuation', quantite: 1, prix_unitaire: 18000, total: 18000, created_at: now },
      { id: '3', facture_id: '3', description: 'Gros œuvre et charpente', quantite: 1, prix_unitaire: 62000, total: 62000, created_at: now },
      { id: '4', facture_id: '4', description: 'Terrassement et fondations immeuble', quantite: 1, prix_unitaire: 120000, total: 120000, created_at: now },
      { id: '5', facture_id: '5', description: 'Finitions extension', quantite: 1, prix_unitaire: 35000, total: 35000, created_at: now },
      { id: '6', facture_id: '6', description: 'Acompte réfection toiture', quantite: 1, prix_unitaire: 12000, total: 12000, created_at: now },
    ],
    saisies_heures: [
      { id: '1', ouvrier_id: '1', chantier_id: '1', materiel_id: '1', date: '2026-12-15', heure_debut: '08:00', heure_fin: '17:30', heures_normales: 8, heures_supplementaires: 1.5, heures_exceptionnelles: 0, heures_total: 9.5, description: 'Reprise des enduits de façade', valide: true, parametres_id: '1', created_at: now, updated_at: now },
      { id: '2', ouvrier_id: '2', chantier_id: '1', materiel_id: null, date: '2026-12-15', heure_debut: '09:00', heure_fin: '18:00', heures_normales: 8, heures_supplementaires: 1, heures_exceptionnelles: 0, heures_total: 9, description: 'Tirage des circuits électriques étage', valide: true, parametres_id: '1', created_at: now, updated_at: now },
      { id: '3', ouvrier_id: '5', chantier_id: '2', materiel_id: null, date: '2026-12-16', heure_debut: '08:30', heure_fin: '16:30', heures_normales: 8, heures_supplementaires: 0, heures_exceptionnelles: 0, heures_total: 8, description: 'Préparation des supports avant peinture', valide: true, parametres_id: '1', created_at: now, updated_at: now },
      { id: '4', ouvrier_id: '4', chantier_id: '1', materiel_id: '5', date: '2026-12-17', heure_debut: '08:00', heure_fin: '18:00', heures_normales: 8, heures_supplementaires: 2, heures_exceptionnelles: 0, heures_total: 10, description: 'Pose des menuiseries avec nacelle', valide: false, parametres_id: '1', created_at: now, updated_at: now },
      { id: '5', ouvrier_id: '6', chantier_id: '2', materiel_id: null, date: '2026-12-18', heure_debut: '08:00', heure_fin: '17:00', heures_normales: 8, heures_supplementaires: 1, heures_exceptionnelles: 0, heures_total: 9, description: 'Pose du carrelage salle de bain', valide: false, parametres_id: '1', created_at: now, updated_at: now },
      { id: '6', ouvrier_id: '1', chantier_id: '4', materiel_id: '4', date: '2026-12-21', heure_debut: '07:30', heure_fin: '16:30', heures_normales: 8, heures_supplementaires: 1, heures_exceptionnelles: 0, heures_total: 9, description: 'Compactage de la dalle du parking', valide: false, parametres_id: '1', created_at: now, updated_at: now },
      { id: '7', ouvrier_id: '2', chantier_id: '4', materiel_id: null, date: '2026-12-22', heure_debut: '08:00', heure_fin: '17:00', heures_normales: 8, heures_supplementaires: 1, heures_exceptionnelles: 0, heures_total: 9, description: 'Chemins de câbles du rez-de-chaussée', valide: false, parametres_id: '1', created_at: now, updated_at: now },
      { id: '8', ouvrier_id: '5', chantier_id: '1', materiel_id: null, date: '2026-12-23', heure_debut: '09:00', heure_fin: '17:00', heures_normales: 8, heures_supplementaires: 0, heures_exceptionnelles: 0, heures_total: 8, description: 'Peinture des chambres', valide: true, parametres_id: '1', created_at: now, updated_at: now },
    ],
    planning_events: [
      { id: '1', titre: 'Villa Moderne — finitions intérieures', description: 'Peinture, sols et menuiseries', date_debut: '2026-12-30T08:00:00', date_fin: '2026-12-30T17:00:00', chantier_id: '1', ouvrier_id: '5', materiel_id: null, type: 'chantier', created_at: now, updated_at: now },
      { id: '2', titre: 'Maintenance grue mobile', description: 'Contrôle mensuel et test de charge', date_debut: '2026-12-31T09:00:00', date_fin: '2026-12-31T15:00:00', chantier_id: null, ouvrier_id: null, materiel_id: '3', type: 'maintenance', created_at: now, updated_at: now },
      { id: '3', titre: 'Immeuble bureaux — électricité RDC', description: 'Pose des chemins de câbles', date_debut: '2027-01-05T08:00:00', date_fin: '2027-01-05T17:00:00', chantier_id: '4', ouvrier_id: '2', materiel_id: null, type: 'chantier', created_at: now, updated_at: now },
      { id: '4', titre: 'Formation sécurité chantier', description: 'Recyclage SST et EPI', date_debut: '2027-01-08T14:00:00', date_fin: '2027-01-08T17:00:00', chantier_id: null, ouvrier_id: '6', materiel_id: null, type: 'formation', created_at: now, updated_at: now },
      { id: '5', titre: 'Congé — Michel Leroy', description: 'Congé de fin d’année', date_debut: '2026-12-22T00:00:00', date_fin: '2027-01-04T23:59:59', chantier_id: null, ouvrier_id: '3', materiel_id: null, type: 'conge', created_at: now, updated_at: now },
      { id: '6', titre: 'Haussmannien — carrelage', description: 'Pose carrelage et faïence', date_debut: '2027-01-06T08:30:00', date_fin: '2027-01-06T17:30:00', chantier_id: '2', ouvrier_id: '6', materiel_id: null, type: 'chantier', created_at: now, updated_at: now },
    ],
    photos: [
      { id: '1', chantier_id: '1', url: 'https://images.pexels.com/photos/186077/pexels-photo-186077.jpeg', description: 'Fondations terminées', date: '2026-03-28', category: 'avancement', filename: 'fondations.jpg', size_bytes: 240000, created_at: now },
      { id: '2', chantier_id: '1', url: 'https://images.pexels.com/photos/323705/pexels-photo-323705.jpeg', description: 'Structure béton armé', date: '2026-06-12', category: 'avancement', filename: 'structure.jpg', size_bytes: 260000, created_at: now },
      { id: '3', chantier_id: '1', url: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg', description: 'Charpente posée', date: '2026-09-04', category: 'avancement', filename: 'charpente.jpg', size_bytes: 255000, created_at: now },
      { id: '4', chantier_id: '2', url: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg', description: 'État avant travaux', date: '2026-05-28', category: 'avant', filename: 'avant.jpg', size_bytes: 210000, created_at: now },
      { id: '5', chantier_id: '2', url: 'https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg', description: 'Démolition des cloisons', date: '2026-06-10', category: 'avancement', filename: 'demolition.jpg', size_bytes: 230000, created_at: now },
      { id: '6', chantier_id: '3', url: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg', description: 'Extension livrée', date: '2026-08-28', category: 'apres', filename: 'apres.jpg', size_bytes: 220000, created_at: now },
      { id: '7', chantier_id: '4', url: 'https://images.pexels.com/photos/1105766/pexels-photo-1105766.jpeg', description: 'Terrassement du parking', date: '2026-04-18', category: 'avancement', filename: 'terrassement.jpg', size_bytes: 250000, created_at: now },
    ],
    documents: [
      { id: '1', nom: 'CACES R482 — Jean Dubois', type: 'pdf', url: '#', ouvrier_id: '1', chantier_id: null, created_at: now },
      { id: '2', nom: 'Habilitation B2V — Paul Martin', type: 'pdf', url: '#', ouvrier_id: '2', chantier_id: null, created_at: now },
    ],
    rapports: [
      { id: '1', nom: 'Suivi des coûts — décembre 2026', type: 'couts', date_debut: '2026-12-01', date_fin: '2026-12-31', parametres: { chantiers: ['1', '2', '4'] }, cree_par: '1', created_at: now },
      { id: '2', nom: 'Activité des équipes — T4 2026', type: 'activite', date_debut: '2026-10-01', date_fin: '2026-12-31', parametres: {}, cree_par: '1', created_at: now },
    ],
    historique_connexions: [
      { id: '1', utilisateur_id: '1', date_connexion: '2026-12-30T08:10:00.000Z', adresse_ip: '192.168.1.10', navigateur: 'Chrome', appareil: 'Ordinateur', succes: true },
      { id: '2', utilisateur_id: '2', date_connexion: '2026-12-29T16:45:00.000Z', adresse_ip: '192.168.1.22', navigateur: 'Firefox', appareil: 'Ordinateur', succes: true },
    ],
    parametres_heures_sup: [
      { id: '1', nom: 'Configuration Standard', description: 'Paramètres par défaut selon la convention collective du BTP', seuil_heures_normales: 8, taux_majoration_sup: 25, seuil_heures_exceptionnelles: 10, taux_majoration_exceptionnelles: 50, jours_travailles_semaine: 5, heures_max_jour: 10, heures_max_semaine: 48, actif: true, created_at: now, updated_at: now },
      { id: '2', nom: 'Configuration Urgence', description: 'Chantiers d’urgence avec majorations renforcées', seuil_heures_normales: 7, taux_majoration_sup: 30, seuil_heures_exceptionnelles: 9, taux_majoration_exceptionnelles: 60, jours_travailles_semaine: 6, heures_max_jour: 12, heures_max_semaine: 50, actif: false, created_at: now, updated_at: now },
    ],
    maintenance_types: [
      { id: '1', nom: 'Révision générale', description: 'Contrôle complet et vidange', intervalle_heures: 250, intervalle_jours: 180, priorite: 'haute', seuil_alerte_pourcentage: 85, pieces_necessaires: ['Filtre à huile', 'Filtre à air'], cout_estime: 850, temps_estime_heures: 6, created_at: now, updated_at: now },
      { id: '2', nom: 'Contrôle sécurité', description: 'Vérification des dispositifs de sécurité', intervalle_heures: 100, intervalle_jours: 90, priorite: 'critique', seuil_alerte_pourcentage: 90, pieces_necessaires: [], cout_estime: 280, temps_estime_heures: 2, created_at: now, updated_at: now },
    ],
    maintenances: [
      { id: '1', materiel_id: '3', type_id: '1', date_planifiee: '2026-12-31', date_execution: null, heures_machine_debut: 712, heures_machine_fin: null, duree_heures: null, cout: 1200, statut: 'planifiee', description: 'Révision de la grue mobile avant reprise', notes: 'Machine immobilisée à l’atelier', executant_id: '1', observations: null, pieces_utilisees: ['Flexible hydraulique'], created_at: now, updated_at: now },
      { id: '2', materiel_id: '1', type_id: '2', date_planifiee: '2026-11-20', date_execution: '2026-11-20', heures_machine_debut: 460, heures_machine_fin: 462, duree_heures: 2, cout: 280, statut: 'terminee', description: 'Contrôle des sécurités de la pelleteuse', notes: null, executant_id: '4', observations: 'RAS', pieces_utilisees: [], created_at: now, updated_at: now },
      { id: '3', materiel_id: '6', type_id: '2', date_planifiee: '2027-01-08', date_execution: null, heures_machine_debut: null, heures_machine_fin: null, duree_heures: null, cout: 90, statut: 'planifiee', description: 'Contrôle du marteau-piqueur', notes: null, executant_id: '2', observations: null, pieces_utilisees: [], created_at: now, updated_at: now },
    ],
    petit_materiel: [
      { id: '1', nom: 'Perceuse sans fil Bosch', type: 'Outillage électroportatif', marque: 'Bosch', modele: 'GSR 18V-60 C', numero_serie: 'BSH001234', code_barre: '3165140123456', date_achat: '2023-03-15', valeur: 180, statut: 'disponible', localisation: 'Dépôt principal', description: 'Perceuse-visseuse 18 V avec 2 batteries', quantite_stock: 5, quantite_disponible: 3, seuil_alerte: 2, poids: 1.2, dimensions: '25x8x22 cm', garantie: '2027-03-15', fournisseur: 'Leroy Merlin', created_at: now, updated_at: now },
      { id: '2', nom: 'Niveau laser Stabila', type: 'Instrument de mesure', marque: 'Stabila', modele: 'LAX 50', numero_serie: 'STB567890', code_barre: '4007430123789', date_achat: '2023-06-20', valeur: 95, statut: 'prete', localisation: 'Chantier Villa Moderne', description: 'Niveau laser rotatif avec trépied', quantite_stock: 2, quantite_disponible: 1, seuil_alerte: 1, poids: 0.8, dimensions: '15x10x8 cm', garantie: '2027-06-20', fournisseur: 'Point P', created_at: now, updated_at: now },
      { id: '3', nom: 'Casque de sécurité', type: 'EPI', marque: 'Uvex', modele: 'Pheos B-WR', numero_serie: 'UVX789012', code_barre: '4031101234567', date_achat: '2023-01-10', valeur: 25, statut: 'disponible', localisation: 'Vestiaire', description: 'Casque de protection avec visière', quantite_stock: 20, quantite_disponible: 14, seuil_alerte: 5, poids: 0.4, dimensions: 'Taille universelle', garantie: '2028-01-10', fournisseur: 'Würth', created_at: now, updated_at: now },
      { id: '4', nom: 'Meuleuse d’angle Makita', type: 'Outillage électroportatif', marque: 'Makita', modele: 'DGA504Z', numero_serie: 'MAK345678', code_barre: '0088381234890', date_achat: '2023-08-12', valeur: 220, statut: 'maintenance', localisation: 'Atelier', description: 'Meuleuse sans fil 18 V', quantite_stock: 3, quantite_disponible: 2, seuil_alerte: 1, poids: 2.1, dimensions: '30x12x15 cm', garantie: '2027-08-12', fournisseur: 'Brico Dépôt', created_at: now, updated_at: now },
    ],
    prets_petit_materiel: [
      { id: '1', petit_materiel_id: '2', ouvrier_id: '1', chantier_id: '1', date_debut: '2026-12-15', date_fin: null, date_retour_prevue: '2026-12-22', date_retour_effective: null, quantite: 1, statut: 'retard', notes: 'À récupérer en fin de semaine', etat_depart: 'bon', etat_retour: null, created_at: now, updated_at: now },
      { id: '2', petit_materiel_id: '1', ouvrier_id: '2', chantier_id: '2', date_debut: '2026-12-10', date_fin: '2026-12-16', date_retour_prevue: '2026-12-17', date_retour_effective: '2026-12-16', quantite: 2, statut: 'termine', notes: null, etat_depart: 'bon', etat_retour: 'bon', created_at: now, updated_at: now },
      { id: '3', petit_materiel_id: '3', ouvrier_id: '5', chantier_id: '1', date_debut: '2026-12-20', date_fin: null, date_retour_prevue: '2027-01-10', date_retour_effective: null, quantite: 6, statut: 'en_cours', notes: 'Équipe peinture', etat_depart: 'neuf', etat_retour: null, created_at: now, updated_at: now },
    ],
    devis: [
      { id: '1', numero: 'DEV-2026-014', client_id: '5', chantier_id: '5', date_emission: '2026-12-08', date_validite: '2027-01-08', montant_ht: 65000, tva: 13000, montant_ttc: 78000, statut: 'envoye', notes: 'Offre isolation et pompe à chaleur', created_at: now, updated_at: now },
      { id: '2', numero: 'DEV-2026-015', client_id: '6', chantier_id: '6', date_emission: '2026-10-20', date_validite: '2026-11-20', montant_ht: 48000, tva: 9600, montant_ttc: 57600, statut: 'accepte', notes: 'Devis accepté, chantier démarré', created_at: now, updated_at: now },
      { id: '3', numero: 'DEV-2026-016', client_id: '1', chantier_id: '1', date_emission: '2026-12-18', date_validite: '2027-01-18', montant_ht: 8400, tva: 1680, montant_ttc: 10080, statut: 'brouillon', notes: 'Avenant terrasse bois', created_at: now, updated_at: now },
    ],
    devis_items: [
      { id: '1', devis_id: '1', description: 'Isolation des combles et des murs', quantite: 1, prix_unitaire: 38000, total: 38000, created_at: now },
      { id: '2', devis_id: '1', description: 'Fourniture et pose pompe à chaleur', quantite: 1, prix_unitaire: 27000, total: 27000, created_at: now },
      { id: '3', devis_id: '2', description: 'Dépose couverture et zinguerie', quantite: 1, prix_unitaire: 16000, total: 16000, created_at: now },
      { id: '4', devis_id: '2', description: 'Pose couverture neuve', quantite: 1, prix_unitaire: 32000, total: 32000, created_at: now },
      { id: '5', devis_id: '3', description: 'Terrasse bois 28 m²', quantite: 28, prix_unitaire: 300, total: 8400, created_at: now },
    ],
    journal_chantier: [
      { id: '1', chantier_id: '1', date: '2026-12-23', meteo: 'Couvert, 4 °C', effectif: 3, travaux: 'Peinture des chambres et réglage des menuiseries.', incidents: '', auteur: 'Jean Dubois', created_at: now, updated_at: now },
      { id: '2', chantier_id: '2', date: '2026-12-18', meteo: 'Pluie fine, 7 °C', effectif: 2, travaux: 'Pose du carrelage de la salle de bain.', incidents: 'Livraison de faïence retardée d’une demi-journée.', auteur: 'Luc Bernard', created_at: now, updated_at: now },
      { id: '3', chantier_id: '4', date: '2026-12-22', meteo: 'Sec, 2 °C', effectif: 4, travaux: 'Chemins de câbles du rez-de-chaussée et compactage.', incidents: '', auteur: 'Paul Martin', created_at: now, updated_at: now },
      { id: '4', chantier_id: '6', date: '2026-12-12', meteo: 'Vent fort', effectif: 0, travaux: 'Chantier mis en pause pour cause de vent.', incidents: 'Arrêt de sécurité décidé le matin.', auteur: 'Chef Manager', created_at: now, updated_at: now },
    ],
  };
}

export const DEMO_ACCOUNTS = [
  { email: 'admin@chantier.com', password: 'chantier', userId: '1' },
  { email: 'manager@chantier.com', password: 'chantier', userId: '2' },
];
