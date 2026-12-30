import React from 'react';
import { 
  Building2, 
  Users, 
  Wrench, 
  FileText, 
  TrendingUp, 
  Clock, 
  AlertTriangle, 
  CheckCircle 
} from 'lucide-react';
import { useRealtimeSupabase } from '../../hooks/useRealtimeSupabase';
import { clientService } from '../../services/clientService';
import { chantierService } from '../../services/chantierService';
import { saisieHeureService } from '../../services/saisieHeureService';
import { ouvrierService } from '../../services/ouvrierService';
import { materielService } from '../../services/materielService';
import { factureService } from '../../services/factureService';

export const Dashboard: React.FC = () => {
  // État de connexion
  const [isOnline, setIsOnline] = React.useState(navigator.onLine);

  // Gestion du statut en ligne/hors ligne
  React.useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Récupérer les données en temps réel
  const { data: clients } = useRealtimeSupabase({
    table: 'clients',
    fetchFunction: clientService.getAll
  });
  
  const { data: chantiers, loading: chantiersLoading } = useRealtimeSupabase({
    table: 'chantiers',
    fetchFunction: chantierService.getAll
  });

  const { data: saisiesHeures, loading: saisiesLoading } = useRealtimeSupabase({
    table: 'saisies_heures',
    fetchFunction: saisieHeureService.getAll
  });
  
  const { data: ouvriers, loading: ouvriersLoading } = useRealtimeSupabase({
    table: 'ouvriers',
    fetchFunction: ouvrierService.getAll
  });
  
  const { data: materiel, loading: materielLoading } = useRealtimeSupabase({
    table: 'materiel',
    fetchFunction: materielService.getAll
  });
  
  const { data: factures } = useRealtimeSupabase({
    table: 'factures',
    fetchFunction: factureService.getAll
  });

  // Calculer les statistiques en temps réel
  const chantiersActifs = (chantiers || []).filter(c => c.statut === 'actif').length;
  const ouvriersDisponibles = (ouvriers || []).filter(o => o.statut === 'actif').length;
  const materielEnService = (materiel || []).filter(m => m.statut === 'en_service').length;
  const totalHeuresTravaillees = (saisiesHeures || []).reduce((sum, s) => 
    sum + s.heuresNormales + s.heuresSupplementaires + (s.heuresExceptionnelles || 0), 0);
  const stats = [
    {
      title: 'Chantiers Actifs',
      value: chantiersActifs.toString(),
      change: `${(chantiers || []).length} chantiers`,
      changeType: 'positive',
      icon: Building2,
      color: 'bg-blue-500',
      loading: chantiersLoading
    },
    {
      title: 'Ouvriers Disponibles',
      value: ouvriersDisponibles.toString(),
      change: `${(ouvriers || []).length} personnes`,
      changeType: 'positive',
      icon: Users,
      color: 'bg-green-500',
      loading: ouvriersLoading
    },
    {
      title: 'Matériel en Service',
      value: materielEnService.toString(),
      change: `${(materiel || []).length} engins`,
      changeType: 'positive',
      icon: Wrench,
      color: 'bg-orange-500',
      loading: materielLoading
    },
    {
      title: 'Heures Travaillées',
      value: totalHeuresTravaillees.toFixed(1),
      change: `${(saisiesHeures || []).length} saisies`,
      changeType: 'positive',
      icon: Clock,
      color: 'bg-indigo-500',
      loading: saisiesLoading
    }
  ];

  const recentActivities = [
    ...(chantiers || []).slice(0, 2).map((chantier) => ({
      id: `c-${chantier.id}`,
      type: 'chantier',
      message: `${chantier.nom} — ${chantier.avancement}% d’avancement`,
      time: chantier.statut,
    })),
    ...(saisiesHeures || []).slice(0, 2).map((saisie) => {
      const ouvrier = (ouvriers || []).find((item) => item.id === saisie.ouvrierId);
      return {
        id: `s-${saisie.id}`,
        type: 'ouvrier',
        message: `${ouvrier ? `${ouvrier.prenom} ${ouvrier.nom}` : 'Ouvrier'} : ${saisie.description}`,
        time: saisie.date,
      };
    }),
  ];

  const facturesRetard = (factures || []).filter((facture) => facture.statut === 'retard' || (facture.statut !== 'payee' && facture.statut !== 'annulee' && new Date(facture.dateEcheance) < new Date()));
  const heuresAValider = (saisiesHeures || []).filter((saisie) => !saisie.valide).length;
  const materielMaintenance = (materiel || []).filter((item) => item.statut === 'maintenance');
  const alerts = [
    ...materielMaintenance.map((item) => ({ id: `m-${item.id}`, type: 'warning', message: `${item.nom} est en maintenance`, priority: 'high' })),
    ...facturesRetard.slice(0, 2).map((facture) => ({ id: `f-${facture.id}`, type: 'warning', message: `Facture ${facture.numero} en retard (${facture.montantTTC.toLocaleString('fr-FR')} €)`, priority: 'high' })),
    ...(heuresAValider > 0 ? [{ id: 'h-1', type: 'info', message: `${heuresAValider} saisie${heuresAValider > 1 ? 's' : ''} d’heures à valider`, priority: 'medium' }] : []),
    ...(chantiers || []).filter((chantier) => chantier.statut === 'pause').map((chantier) => ({ id: `p-${chantier.id}`, type: 'info', message: `${chantier.nom} est en pause`, priority: 'medium' })),
  ];
  if (alerts.length === 0) {
    alerts.push({ id: 'ok', type: 'success', message: 'Aucune alerte ouverte', priority: 'low' });
  }

  const chiffreAffaires = (factures || []).filter((facture) => facture.statut === 'payee').reduce((sum, facture) => sum + facture.montantTTC, 0);
  const tauxOccupation = (ouvriers || []).length > 0
    ? Math.round((((ouvriers || []).filter((ouvrier) => ouvrier.statut === 'actif').length) / (ouvriers || []).length) * 100)
    : 0;
  const tauxMateriel = (materiel || []).length > 0
    ? Math.round((((materiel || []).filter((item) => item.statut === 'en_service').length) / (materiel || []).length) * 100)
    : 0;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">Tableau de Bord</h1>
        <div className="text-sm text-gray-500">
          Dernière mise à jour: {new Date().toLocaleString()}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          
          if (stat.loading) {
            return (
              <div key={index} className="bg-white rounded-lg shadow-sm border p-6">
                <div className="animate-pulse flex items-center justify-between">
                  <div>
                    <div className="h-4 bg-gray-200 rounded w-24 mb-2.5"></div>
                    <div className="h-8 bg-gray-300 rounded w-16 mb-2"></div>
                    <div className="h-3 bg-gray-200 rounded w-20"></div>
                  </div>
                  <div className={`p-3 rounded-full ${stat.color} opacity-50`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                </div>
              </div>
            );
          }
          
          return (
            <div key={index} className="bg-white rounded-lg shadow-sm border p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                  <div className="mt-2">
                    <span className="text-sm font-medium text-gray-500">{stat.change}</span>
                  </div>
                </div>
                <div className={`p-3 rounded-full ${stat.color}`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activities */}
        <div className="bg-white rounded-lg shadow-sm border">
          <div className="p-4 border-b">
            <h2 className="text-lg font-semibold text-gray-800">Activités Récentes</h2>
          </div>
          <div className="p-4">
            <div className="space-y-4">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="flex items-center space-x-3">
                  <div className="flex-shrink-0">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      activity.type === 'chantier' ? 'bg-blue-100 text-blue-600' :
                      activity.type === 'ouvrier' ? 'bg-green-100 text-green-600' :
                      activity.type === 'materiel' ? 'bg-orange-100 text-orange-600' :
                      'bg-purple-100 text-purple-600'
                    }`}>
                      {activity.type === 'chantier' && <Building2 className="w-4 h-4" />}
                      {activity.type === 'ouvrier' && <Users className="w-4 h-4" />}
                      {activity.type === 'materiel' && <Wrench className="w-4 h-4" />}
                      {activity.type === 'facture' && <FileText className="w-4 h-4" />}
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-900">{activity.message}</p>
                    <p className="text-xs text-gray-500">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Alerts */}
        <div className="bg-white rounded-lg shadow-sm border">
          <div className="p-4 border-b">
            <h2 className="text-lg font-semibold text-gray-800">Alertes</h2>
          </div>
          <div className="p-4">
            <div className="space-y-4">
              {alerts.map((alert) => (
                <div key={alert.id} className={`p-3 rounded-lg border-l-4 ${
                  alert.type === 'warning' ? 'bg-yellow-50 border-yellow-400' :
                  alert.type === 'info' ? 'bg-blue-50 border-blue-400' :
                  'bg-green-50 border-green-400'
                }`}>
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      {alert.type === 'warning' && <AlertTriangle className="w-5 h-5 text-yellow-600" />}
                      {alert.type === 'info' && <Clock className="w-5 h-5 text-blue-600" />}
                      {alert.type === 'success' && <CheckCircle className="w-5 h-5 text-green-600" />}
                    </div>
                    <div className="ml-3">
                      <p className={`text-sm font-medium ${
                        alert.type === 'warning' ? 'text-yellow-800' :
                        alert.type === 'info' ? 'text-blue-800' :
                        'text-green-800'
                      }`}>
                        {alert.message}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        Priorité: {alert.priority === 'high' ? 'Haute' : alert.priority === 'medium' ? 'Moyenne' : 'Basse'}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Charts Preview */}
      <div className="bg-white rounded-lg shadow-sm border">
        <div className="p-4 border-b">
          <h2 className="text-lg font-semibold text-gray-800">Aperçu des Performances</h2>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{tauxOccupation}%</div>
              <div className="text-sm text-gray-600">Ouvriers actifs</div>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${tauxOccupation}%` }}></div>
              </div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{chiffreAffaires.toLocaleString('fr-FR')} €</div>
              <div className="text-sm text-gray-600">Factures encaissées</div>
              <div className="flex items-center justify-center mt-2">
                <TrendingUp className="w-4 h-4 text-green-600 mr-1" />
                <span className="text-sm text-green-600">{(factures || []).filter((facture) => facture.statut === 'payee').length} payée(s)</span>
              </div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">{tauxMateriel}%</div>
              <div className="text-sm text-gray-600">Matériel en service</div>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-2"> 
                <div className="bg-orange-600 h-2 rounded-full" style={{ width: `${tauxMateriel}%` }}></div>
              </div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-indigo-600">{totalHeuresTravaillees.toFixed(1)}h</div>
              <div className="text-sm text-gray-600">Heures travaillées ce mois</div>
              <div className="flex items-center justify-center mt-2">
                <Clock className="w-4 h-4 text-indigo-600 mr-1" />
                <span className="text-sm text-indigo-600">{(saisiesHeures || []).filter((saisie) => saisie.valide).length} validées</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};