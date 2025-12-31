import React, { useState } from 'react';
import { FileText, Github, Download, BookOpen, Code, Database, BarChart3, Brain, AlertTriangle, Settings, ChevronRight, ExternalLink, Menu, X, Wrench, Target, TrendingUp, Plane } from 'lucide-react';

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState('accueil');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const sections = [
    { id: 'accueil', name: 'Accueil', icon: BookOpen },
    { id: 'concepts-fmds', name: 'Concepts FMDS', icon: Brain },
    { id: 'projet-roulements', name: 'Projet Roulements', icon: Settings },
    { id: 'projet-cmapss', name: 'Projet C-MAPSS', icon: Plane },
    { id: 'projet-assurance', name: 'Projet Assurance', icon: Target },
    { id: 'ressources', name: 'Ressources', icon: Database }
  ];

  const githubLinks = {
    roulements: "https://github.com/votre-username/bearing-maintenance",
    cmapss: "https://github.com/votre-username/cmapss-analysis",
    assurance: "https://github.com/votre-username/insurance-risk"
  };

  const SectionContent = () => {
    switch(activeSection) {
      case 'accueil':
        return (
          <div className="space-y-8">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-12 rounded-2xl shadow-2xl">
              <h1 className="text-5xl font-bold mb-4">Portfolio Sûreté de Fonctionnement</h1>
              <h2 className="text-3xl mb-6">Approche FMDS & Maintenance Prédictive 4.0</h2>
              <p className="text-xl opacity-90 mb-8">
                Exploration théorique et pratique de la sûreté de fonctionnement à travers trois projets industriels utilisant l'IA et l'analyse de données
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition flex items-center gap-2">
                  <Download size={20} />
                  Télécharger les Rapports
                </button>
                <button className="bg-transparent border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition flex items-center gap-2">
                  <Github size={20} />
                  Voir sur GitHub
                </button>
              </div>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg">
              <h3 className="text-2xl font-bold mb-4">Structure du Portfolio</h3>
              <p className="text-gray-700 mb-6">
                Ce portfolio combine une présentation des concepts fondamentaux de la sûreté de fonctionnement (FMDS) 
                avec trois projets pratiques démontrant l'application de ces concepts dans différents contextes industriels.
              </p>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="border-l-4 border-blue-500 pl-4">
                  <h4 className="font-bold text-lg mb-2">Partie Théorique</h4>
                  <p className="text-gray-600">Concepts FMDS, méthodes d'estimation, modélisation probabiliste, analyse des risques</p>
                </div>
                <div className="border-l-4 border-purple-500 pl-4">
                  <h4 className="font-bold text-lg mb-2">Partie Pratique</h4>
                  <p className="text-gray-600">Trois projets réels appliquant les concepts FMDS avec Machine Learning et Deep Learning</p>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-lg border-t-4 border-blue-500 hover:shadow-xl transition cursor-pointer"
                   onClick={() => setActiveSection('projet-roulements')}>
                <Settings className="text-blue-500 mb-4" size={40} />
                <h3 className="text-xl font-bold mb-2">Projet Roulements</h3>
                <p className="text-gray-600 mb-4">Maintenance prédictive des roulements industriels avec données réelles et simulées</p>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <ChevronRight size={16} className="text-blue-500" />
                    <span>Disponibilité: 96.82%</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ChevronRight size={16} className="text-blue-500" />
                    <span>LSTM-GRU: MAE = 7.34h</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ChevronRight size={16} className="text-blue-500" />
                    <span>XGBoost: R² = 0.9999</span>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-lg border-t-4 border-purple-500 hover:shadow-xl transition cursor-pointer"
                   onClick={() => setActiveSection('projet-cmapss')}>
                <Plane className="text-purple-500 mb-4" size={40} />
                <h3 className="text-xl font-bold mb-2">Projet NASA C-MAPSS</h3>
                <p className="text-gray-600 mb-4">Pronostic de turbomachines aéronautiques avec RandomForest et GRU</p>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <ChevronRight size={16} className="text-purple-500" />
                    <span>MTTF: 192.16 cycles</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ChevronRight size={16} className="text-purple-500" />
                    <span>RandomForest: MAE &lt; 2 cycles</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ChevronRight size={16} className="text-purple-500" />
                    <span>Weibull β = 2.23</span>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-lg border-t-4 border-green-500 hover:shadow-xl transition cursor-pointer"
                   onClick={() => setActiveSection('projet-assurance')}>
                <Target className="text-green-500 mb-4" size={40} />
                <h3 className="text-xl font-bold mb-2">Projet Assurance Auto</h3>
                <p className="text-gray-600 mb-4">Prédiction des réclamations et gestion des risques avec XGBoost</p>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <ChevronRight size={16} className="text-green-500" />
                    <span>Accuracy: 87%</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ChevronRight size={16} className="text-green-500" />
                    <span>F1-Score: 0.56</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ChevronRight size={16} className="text-green-500" />
                    <span>Application Streamlit</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-orange-50 to-yellow-50 p-6 rounded-xl border border-orange-200">
              <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
                <TrendingUp className="text-orange-600" />
                Impact et Résultats Globaux
              </h3>
              <div className="grid md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-orange-600">-70%</div>
                  <div className="text-sm text-gray-600">Arrêts non planifiés</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-orange-600">-35%</div>
                  <div className="text-sm text-gray-600">Coûts maintenance</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-orange-600">+15%</div>
                  <div className="text-sm text-gray-600">Disponibilité</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-orange-600">&gt;96%</div>
                  <div className="text-sm text-gray-600">Précision modèles</div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'concepts-fmds':
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold mb-6">Concepts Fondamentaux FMDS</h2>
            
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-xl border border-blue-200">
              <h3 className="text-2xl font-bold mb-4">Qu'est-ce que la Sûreté de Fonctionnement ?</h3>
              <p className="text-gray-700 mb-4">
                La sûreté de fonctionnement est la science qui permet de placer une confiance justifiée dans le service qu'un système délivre. 
                Elle englobe quatre dimensions essentielles représentées par l'acronyme FMDS.
              </p>
              <div className="bg-white p-4 rounded-lg">
                <p className="text-sm text-gray-600 italic">
                  "La capacité d'un système à accomplir sa mission dans des conditions données, 
                  pendant une période de temps donnée, avec un niveau de confiance spécifié."
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-lg">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-2xl font-bold text-blue-600">F</span>
                  </div>
                  <h3 className="text-xl font-bold">Fiabilité</h3>
                </div>
                <p className="text-gray-700 mb-3">
                  Probabilité qu'un système accomplisse sa fonction requise dans des conditions données pendant une période déterminée.
                </p>
                <div className="bg-gray-50 p-4 rounded">
                  <strong>Indicateurs clés:</strong>
                  <ul className="mt-2 space-y-1 text-sm">
                    <li>• MTBF (Mean Time Between Failures)</li>
                    <li>• Taux de défaillance λ(t)</li>
                    <li>• Distribution de Weibull</li>
                    <li>• Fonction de fiabilité R(t)</li>
                  </ul>
                </div>
                <div className="mt-3 p-3 bg-blue-50 rounded text-sm">
                  <strong className="text-blue-700">Formule:</strong>
                  <div className="font-mono mt-1">R(t) = exp(-(t/η)^β)</div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-lg">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="text-2xl font-bold text-green-600">M</span>
                  </div>
                  <h3 className="text-xl font-bold">Maintenabilité</h3>
                </div>
                <p className="text-gray-700 mb-3">
                  Aptitude d'un système à être maintenu ou rétabli dans un état où il peut accomplir sa fonction requise.
                </p>
                <div className="bg-gray-50 p-4 rounded">
                  <strong>Indicateurs clés:</strong>
                  <ul className="mt-2 space-y-1 text-sm">
                    <li>• MTTR (Mean Time To Repair)</li>
                    <li>• Taux de réparation μ</li>
                    <li>• Fonction de maintenabilité M(t)</li>
                    <li>• Distribution log-normale</li>
                  </ul>
                </div>
                <div className="mt-3 p-3 bg-green-50 rounded text-sm">
                  <strong className="text-green-700">Formule:</strong>
                  <div className="font-mono mt-1">M(t) = 1 - exp(-(μt))</div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-lg">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                    <span className="text-2xl font-bold text-purple-600">D</span>
                  </div>
                  <h3 className="text-xl font-bold">Disponibilité</h3>
                </div>
                <p className="text-gray-700 mb-3">
                  Proportion de temps pendant laquelle un système est en état d'accomplir sa fonction requise.
                </p>
                <div className="bg-gray-50 p-4 rounded">
                  <strong>Formule:</strong>
                  <div className="mt-2 font-mono text-sm bg-white p-3 rounded border-2 border-purple-200">
                    A = MTBF / (MTBF + MTTR)
                  </div>
                  <p className="mt-2 text-sm">Objectif industriel: A ≥ 0.96 (96%)</p>
                </div>
                <div className="mt-3 p-3 bg-purple-50 rounded text-sm">
                  <strong className="text-purple-700">Types:</strong>
                  <div className="mt-1">Instantanée, Moyenne, Opérationnelle</div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-lg">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                    <span className="text-2xl font-bold text-orange-600">S</span>
                  </div>
                  <h3 className="text-xl font-bold">Sécurité</h3>
                </div>
                <p className="text-gray-700 mb-3">
                  Caractéristique d'un système à fonctionner sans danger pour les personnes, les biens et l'environnement.
                </p>
                <div className="bg-gray-50 p-4 rounded">
                  <strong>Méthodes:</strong>
                  <ul className="mt-2 space-y-1 text-sm">
                    <li>• FMECA (Failure Mode Effects Analysis)</li>
                    <li>• RPN (Risk Priority Number)</li>
                    <li>• Arbres de défaillance (FTA)</li>
                    <li>• Bow-Tie Analysis</li>
                  </ul>
                </div>
                <div className="mt-3 p-3 bg-orange-50 rounded text-sm">
                  <strong className="text-orange-700">RPN:</strong>
                  <div className="font-mono mt-1">RPN = Sévérité × Occurrence × Détection</div>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h3 className="text-xl font-bold mb-4">Méthodes Mathématiques et Statistiques</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-bold mb-3 text-blue-600">Théorie de l'Estimation</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <ChevronRight className="text-blue-500 mt-1 flex-shrink-0" size={16} />
                      <span><strong>Méthode des moments:</strong> Estimation paramétrique simple basée sur les moments empiriques</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ChevronRight className="text-blue-500 mt-1 flex-shrink-0" size={16} />
                      <span><strong>Maximum de vraisemblance (MLE):</strong> Optimisation de la fonction de vraisemblance</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ChevronRight className="text-blue-500 mt-1 flex-shrink-0" size={16} />
                      <span><strong>Distribution de Weibull:</strong> Modélisation de la fiabilité avec paramètres β et η</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ChevronRight className="text-blue-500 mt-1 flex-shrink-0" size={16} />
                      <span><strong>Tests d'hypothèses:</strong> Validation statistique des modèles</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-bold mb-3 text-purple-600">Modélisation Stochastique</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <ChevronRight className="text-purple-500 mt-1 flex-shrink-0" size={16} />
                      <span><strong>Processus de Wiener:</strong> Modélisation de la dégradation continue D(t) = μt + σW(t)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ChevronRight className="text-purple-500 mt-1 flex-shrink-0" size={16} />
                      <span><strong>Chaînes de Markov:</strong> Transitions entre états de santé du système</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ChevronRight className="text-purple-500 mt-1 flex-shrink-0" size={16} />
                      <span><strong>Analyse de survie:</strong> Courbes de Kaplan-Meier pour données censurées</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ChevronRight className="text-purple-500 mt-1 flex-shrink-0" size={16} />
                      <span><strong>Monte Carlo:</strong> Simulation pour systèmes complexes</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-orange-50 to-red-50 p-6 rounded-xl border border-orange-200">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Brain className="text-orange-600" />
                Maintenance Prédictive 4.0
              </h3>
              <p className="text-gray-700 mb-4">
                L'Industrie 4.0 transforme la maintenance traditionnelle en intégrant IoT, Intelligence Artificielle et analyse de données en temps réel.
              </p>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-white p-4 rounded shadow">
                  <strong className="text-blue-600 flex items-center gap-2">
                    <Database size={20} />
                    Capteurs IoT
                  </strong>
                  <p className="text-sm mt-2">Surveillance continue des vibrations, température, courant électrique en temps réel</p>
                  <div className="mt-2 text-xs text-gray-500">
                    • Accéléromètres<br/>
                    • Thermocouples<br/>
                    • Capteurs de pression
                  </div>
                </div>
                <div className="bg-white p-4 rounded shadow">
                  <strong className="text-green-600 flex items-center gap-2">
                    <Code size={20} />
                    Machine Learning
                  </strong>
                  <p className="text-sm mt-2">XGBoost, Random Forest, SVM pour classification et régression</p>
                  <div className="mt-2 text-xs text-gray-500">
                    • Diagnostic d'état<br/>
                    • Détection anomalies<br/>
                    • Classification multi-classes
                  </div>
                </div>
                <div className="bg-white p-4 rounded shadow">
                  <strong className="text-purple-600 flex items-center gap-2">
                    <Brain size={20} />
                    Deep Learning
                  </strong>
                  <p className="text-sm mt-2">LSTM, GRU pour pronostic temporel du RUL (Remaining Useful Life)</p>
                  <div className="mt-2 text-xs text-gray-500">
                    • Prédiction RUL<br/>
                    • Séries temporelles<br/>
                    • Mémoire long-terme
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h3 className="text-xl font-bold mb-4">Pipeline Complet de Maintenance Prédictive</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">1</div>
                  <div className="flex-1">
                    <h4 className="font-bold">Acquisition des Données</h4>
                    <p className="text-sm text-gray-600">Collecte via capteurs IoT: vibrations, température, pression, courant</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-green-500 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">2</div>
                  <div className="flex-1">
                    <h4 className="font-bold">Prétraitement & Feature Engineering</h4>
                    <p className="text-sm text-gray-600">Extraction RMS, Kurtosis, FFT, normalisation, fenêtrage temporel</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-purple-500 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">3</div>
                  <div className="flex-1">
                    <h4 className="font-bold">Diagnostic - Classification d'État</h4>
                    <p className="text-sm text-gray-600">ML/DL pour classifier: Sain, Warning, Faulty (Isolation Forest, SVM, XGBoost)</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-orange-500 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">4</div>
                  <div className="flex-1">
                    <h4 className="font-bold">Pronostic - Prédiction RUL</h4>
                    <p className="text-sm text-gray-600">Deep Learning (LSTM-GRU) pour estimer la durée de vie résiduelle</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-red-500 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">5</div>
                  <div className="flex-1">
                    <h4 className="font-bold">Décision & Action</h4>
                    <p className="text-sm text-gray-600">Planification maintenance basée sur RUL: immédiate (&lt;20h), programmée (20-50h), surveillance (&gt;50h)</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'projet-roulements':
        return (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-8 rounded-xl shadow-lg">
              <div className="flex items-center gap-4 mb-4">
                <Settings size={48} />
                <div>
                  <h2 className="text-3xl font-bold">Projet 1: Maintenance Prédictive des Roulements</h2>
                  <p className="text-xl opacity-90 mt-2">Intelligence Artificielle et IoT pour la Maintenance Prédictive - Approche FMDS en Industrie 4.0</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h3 className="text-2xl font-bold mb-4">Contexte du Projet</h3>
              <p className="text-gray-700 mb-4">
                Ce projet combine deux approches complémentaires pour valider la maintenance prédictive des roulements industriels: 
                l'utilisation de données réelles (IMS Bearing Dataset 2004) et la génération de données simulées via processus stochastiques.
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-blue-50 p-4 rounded border-l-4 border-blue-500">
                  <strong className="text-blue-700 text-lg">Données Réelles (IMS 2004)</strong>
                  <ul className="mt-3 space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <ChevronRight size={16} className="text-blue-500 mt-0.5 flex-shrink-0" />
                      <span><strong>984 fichiers</strong> sur 7 jours de surveillance continue</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ChevronRight size={16} className="text-blue-500 mt-0.5 flex-shrink-0" />
                      <span><strong>4 roulements</strong> avec capteurs vibratoires biaxiaux</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ChevronRight size={16} className="text-blue-500 mt-0.5 flex-shrink-0" />
                      <span><strong>Échantillonnage:</strong> 10 minutes (20 480 points/fichier)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ChevronRight size={16} className="text-blue-500 mt-0.5 flex-shrink-0" />
                      <span><strong>Mode défaillance:</strong> Écaillage bague extérieure</span>
                    </li>
                  </ul>
                </div>
                <div className="bg-purple-50 p-4 rounded border-l-4 border-purple-500">
                  <strong className="text-purple-700 text-lg">Données Simulées</strong>
                  <ul className="mt-3 space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <ChevronRight size={16} className="text-purple-500 mt-0.5 flex-shrink-0" />
                      <span><strong>15 roulements</strong> synthétiques générés</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ChevronRight size={16} className="text-purple-500 mt-0.5 flex-shrink-0" />
                      <span><strong>168h de simulation</strong> (7 jours complets)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ChevronRight size={16} className="text-purple-500 mt-0.5 flex-shrink-0" />
                      <span><strong>Processus de Wiener:</strong> D(t) = μt + σW(t)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ChevronRight size={16} className="text-purple-500 mt-0.5 flex-shrink-0" />
                      <span><strong>Modèle physique:</strong> Vibrations harmoniques + dégradation</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h3 className="text-2xl font-bold mb-4">Résultats FMDS</h3>
              <div className="grid md:grid-cols-4 gap-4 mb-6">
                <div className="text-center p-4 bg-blue-50 rounded-lg border-2 border-blue-200">
                  <div className="text-3xl font-bold text-blue-600">143.39h</div>
                  <div className="text-sm text-gray-600 mt-1">MTBF</div>
                  <div className="text-xs text-gray-500 mt-1">Temps Moyen Entre Pannes</div>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-lg border-2 border-green-200">
                  <div className="text-3xl font-bold text-green-600">4.71h</div>
                  <div className="text-sm text-gray-600 mt-1">MTTR</div>
                  <div className="text-xs text-gray-500 mt-1">Temps Moyen de Réparation</div>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg border-2 border-purple-200">
                  <div className="text-3xl font-bold text-purple-600">96.82%</div>
                  <div className="text-sm text-gray-600 mt-1">Disponibilité</div>
                  <div className="text-xs text-gray-500 mt-1">A = MTBF/(MTBF+MTTR)</div>
                </div>
                <div className="text-center p-4 bg-orange-50 rounded-lg border-2 border-orange-200">
                  <div className="text-3xl font-bold text-orange-600">15.728</div>
                  <div className="text-sm text-gray-600 mt-1">Weibull β</div>
                  <div className="text-xs text-gray-500 mt-1">Usure croissante</div>
                </div>
              </div>
              <div className="bg-yellow-50 p-4 rounded border border-yellow-300">
                <p className="text-sm text-gray-700">
                  <strong>⚠️ Interprétation:</strong> Le paramètre Weibull β = 15.728 &gt; 1 indique une phase d'usure prononcée avec taux de défaillance croissant, 
                  typique des roulements en fin de vie. La disponibilité de 96.82% satisfait les exigences industrielles standard (≥ 96%).
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-lg">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <Database className="text-blue-500" />
                  Approche Données Réelles
                </h3>
                <div className="space-y-3">
                  <div className="border-l-4 border-blue-500 pl-4 bg-blue-50 p-3 rounded">
                    <strong className="text-blue-700">Prétraitement</strong>
                    <p className="text-sm text-gray-600 mt-1">Extraction features temporelles et fréquentielles: RMS, Kurtosis, Spectral Centroid, Peak-to-Peak</p>
                  </div>
                  <div className="border-l-4 border-green-500 pl-4 bg-green-50 p-3 rounded">
                    <strong className="text-green-700">Diagnostic</strong>
                    <p className="text-sm text-gray-600 mt-1">Isolation Forest (contamination=5%) pour détection anomalies non supervisée</p>
                  </div>
                  <div className="border-l-4 border-purple-500 pl-4 bg-purple-50 p-3 rounded">
                    <strong className="text-purple-700">Pronostic</strong>
                    <p className="text-sm text-gray-600 mt-1">XGBoost: R² = 0.9999, MAE = 0.0011, RMSE = 0.0027</p>
                  </div>
                  <div className="bg-green-100 p-4 rounded-lg mt-3 border-2 border-green-300">
                    <strong className="text-green-800 flex items-center gap-2">
                      <TrendingUp size={20} />
                      Meilleur modèle: XGBoost
                    </strong>
                    <p className="text-sm mt-2 text-green-700">Performance quasi-parfaite sur roulement #3 avec reconstruction exacte du RUL</p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-lg">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <Code className="text-purple-500" />
                  Approche Simulation
                </h3>
                <div className="space-y-3">
                  <div className="border-l-4 border-blue-500 pl-4 bg-blue-50 p-3 rounded">
                    <strong className="text-blue-700">Modélisation</strong>
                    <p className="text-sm text-gray-600 mt-1">Processus Wiener avec dérive: D(t) = μt + σW(t), contrainte monotonie</p>
                  </div>
                  <div className="border-l-4 border-green-500 pl-4 bg-green-50 p-3 rounded">
                    <strong className="text-green-700">Classification</strong>
                    <p className="text-sm text-gray-600 mt-1">SVM (RBF): Accuracy 96%, AUC 0.995, F1-Score 0.96</p>
                  </div>
                  <div className="border-l-4 border-purple-500 pl-4 bg-purple-50 p-3 rounded">
                    <strong className="text-purple-700">Pronostic RUL</strong>
                    <p className="text-sm text-gray-600 mt-1">LSTM-GRU Bidirectionnel: MAE = 7.34h, R² = 0.965, RMSE = 9.23h</p>
                  </div>
                  <div className="bg-purple-100 p-4 rounded-lg mt-3 border-2 border-purple-300">
                    <strong className="text-purple-800 flex items-center gap-2">
                      <Brain size={20} />
                      Meilleur modèle: LSTM-GRU
                    </strong>
                    <p className="text-sm mt-2 text-purple-700">+12.4% vs XGBoost grâce à la mémoire temporelle et capture des dépendances long-terme</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h3 className="text-xl font-bold mb-4">Comparaison Complète des Modèles</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-100">
                    <tr>
                      <th className="p-3 text-left">Modèle</th>
                      <th className="p-3 text-center">Dataset</th>
                      <th className="p-3 text-center">MAE</th>
                      <th className="p-3 text-center">RMSE</th>
                      <th className="p-3 text-center">R²</th>
                      <th className="p-3 text-center">Type</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b bg-green-50">
                      <td className="p-3 font-bold">🏆 XGBoost</td>
                      <td className="p-3 text-center">Réel</td>
                      <td className="p-3 text-center font-bold text-green-600">0.0011</td>
                      <td className="p-3 text-center font-bold text-green-600">0.0027</td>
                      <td className="p-3 text-center font-bold text-green-600">0.9999</td>
                      <td className="p-3 text-center text-xs">Boosting</td>
                    </tr>
                    <tr className="border-b bg-blue-50">
                      <td className="p-3 font-bold">🏆 LSTM-GRU</td>
                      <td className="p-3 text-center">Simulé</td>
                      <td className="p-3 text-center font-bold text-blue-600">7.34h</td>
                      <td className="p-3 text-center font-bold text-blue-600">9.23h</td>
                      <td className="p-3 text-center font-bold text-blue-600">0.965</td>
                      <td className="p-3 text-center text-xs">Deep Learning</td>
                    </tr>
                    <tr className="border-b">
                      <td className="p-3 font-bold">Random Forest</td>
                      <td className="p-3 text-center">Réel</td>
                      <td className="p-3 text-center">0.0022</td>
                      <td className="p-3 text-center">0.0206</td>
                      <td className="p-3 text-center">0.9749</td>
                      <td className="p-3 text-center text-xs">Ensemble</td>
                    </tr>
                    <tr className="border-b">
                      <td className="p-3 font-bold">SVR</td>
                      <td className="p-3 text-center">Réel</td>
                      <td className="p-3 text-center">Variable</td>
                      <td className="p-3 text-center">Variable</td>
                      <td className="p-3 text-center">0.83-0.91</td>
                      <td className="p-3 text-center text-xs">Kernel</td>
                    </tr>
                    <tr className="border-b bg-purple-50">
                      <td className="p-3 font-bold">SVM (Classification)</td>
                      <td className="p-3 text-center">Simulé</td>
                      <td className="p-3 text-center">-</td>
                      <td className="p-3 text-center">-</td>
                      <td className="p-3 text-center">Acc: 96%</td>
                      <td className="p-3 text-center text-xs">Classification</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="mt-4 p-3 bg-gray-50 rounded text-sm">
                <strong>📊 Analyse:</strong> XGBoost excelle sur données réelles structurées, tandis que LSTM-GRU capture mieux 
                les dépendances temporelles sur données simulées. Le choix dépend du contexte et de la nature des données.
              </div>
            </div>

            <div className="bg-gradient-to-r from-green-50 to-blue-50 p-6 rounded-xl border border-green-200">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <TrendingUp className="text-green-600" />
                Gains Industriels Estimés
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                <ul className="space-y-3">
                  <li className="flex items-start gap-3 bg-white p-3 rounded shadow-sm">
                    <ChevronRight className="text-green-500 mt-1 flex-shrink-0" />
                    <div>
                      <strong>Réduction arrêts non planifiés:</strong>
                      <div className="text-2xl font-bold text-green-600">-70%</div>
                      <p className="text-xs text-gray-600">Détection précoce et planification optimale</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3 bg-white p-3 rounded shadow-sm">
                    <ChevronRight className="text-green-500 mt-1 flex-shrink-0" />
                    <div>
                      <strong>Coûts de maintenance:</strong>
                      <div className="text-2xl font-bold text-green-600">-30 à 40%</div>
                      <p className="text-xs text-gray-600">Optimisation des interventions</p>
                    </div>
                  </li>
                </ul>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3 bg-white p-3 rounded shadow-sm">
                    <ChevronRight className="text-blue-500 mt-1 flex-shrink-0" />
                    <div>
                      <strong>Disponibilité équipements:</strong>
                      <div className="text-2xl font-bold text-blue-600">+10 à 20%</div>
                      <p className="text-xs text-gray-600">Réduction temps d'arrêt</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3 bg-white p-3 rounded shadow-sm">
                    <ChevronRight className="text-blue-500 mt-1 flex-shrink-0" />
                    <div>
                      <strong>Sécurité:</strong>
                      <div className="text-2xl font-bold text-blue-600">Améliorée</div>
                      <p className="text-xs text-gray-600">Détection précoce des risques</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        );

      case 'projet-cmapss':
        return (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-purple-600 to-purple-700 text-white p-8 rounded-xl shadow-lg">
              <div className="flex items-center gap-4 mb-4">
                <Plane size={48} />
                <div>
                  <h2 className="text-3xl font-bold">Projet 2: NASA C-MAPSS Turbomachines</h2>
                  <p className="text-xl opacity-90 mt-2">Analyse Prédictive et FMDS appliquées aux Turbomachines Aéronautiques</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h3 className="text-2xl font-bold mb-4">Dataset NASA C-MAPSS</h3>
              <p className="text-gray-700 mb-4">
                <strong>Commercial Modular Aero-Propulsion System Simulation</strong> - Simulation de turbomachines aéronautiques 
                en conditions réelles de dégradation progressive jusqu'à défaillance complète.
              </p>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-purple-50 p-4 rounded border-l-4 border-purple-500">
                  <strong className="text-purple-700">Instrumentation</strong>
                  <p className="text-sm mt-2"><strong>21 capteurs</strong> multivariés</p>
                  <ul className="text-xs mt-2 space-y-1 text-gray-600">
                    <li>• Température (T24, T30, T50)</li>
                    <li>• Pression (P2, P15, P30)</li>
                    <li>• Vitesses rotation (Nf, Nc)</li>
                    <li>• Débits (Wf)</li>
                  </ul>
                </div>
                <div className="bg-blue-50 p-4 rounded border-l-4 border-blue-500">
                  <strong className="text-blue-700">Durée de vie</strong>
                  <p className="text-sm mt-2"><strong>150 à 350 cycles</strong> par moteur</p>
                  <ul className="text-xs mt-2 space-y-1 text-gray-600">
                    <li>• Dégradation progressive</li>
                    <li>• 100 moteurs d'entraînement</li>
                    <li>• Conditions opératoires variées</li>
                  </ul>
                </div>
                <div className="bg-orange-50 p-4 rounded border-l-4 border-orange-500">
                  <strong className="text-orange-700">Mode de défaillance</strong>
                  <p className="text-sm mt-2"><strong>Usure HPC</strong> (High Pressure Compressor)</p>
                  <ul className="text-xs mt-2 space-y-1 text-gray-600">
                    <li>• Défaillance unique</li>
                    <li>• Dégradation monotone</li>
                    <li>• Simulation réaliste</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h3 className="text-2xl font-bold mb-4">Analyse FMDS Complète</h3>
              <div className="grid md:grid-cols-3 gap-4 mb-6">
                <div className="text-center p-4 bg-purple-50 rounded-lg border-2 border-purple-200">
                  <div className="text-3xl font-bold text-purple-600">192.16</div>
                  <div className="text-sm text-gray-600 mt-1">MTTF (cycles)</div>
                  <div className="text-xs text-gray-500 mt-1">Mean Time To Failure</div>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-lg border-2 border-blue-200">
                  <div className="text-3xl font-bold text-blue-600">0.0052</div>
                  <div className="text-sm text-gray-600 mt-1">Taux de défaillance</div>
                  <div className="text-xs text-gray-500 mt-1">pannes/cycle</div>
                </div>
                <div className="text-center p-4 bg-orange-50 rounded-lg border-2 border-orange-200">
                  <div className="text-3xl font-bold text-orange-600">2.23</div>
                  <div className="text-sm text-gray-600 mt-1">Weibull β</div>
                  <div className="text-xs text-gray-500 mt-1">Usure croissante</div>
                </div>
              </div>
              <div className="bg-yellow-50 p-4 rounded border border-yellow-300">
                <p className="text-sm text-gray-700">
                  <strong>📊 Interprétation:</strong> Le paramètre Weibull β = 2.23 &gt; 1 indique une défaillance par usure 
                  avec taux de risque croissant. Ce comportement justifie pleinement l'implémentation d'une stratégie de maintenance prédictive.
                </p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h3 className="text-2xl font-bold mb-4">Modélisation et Résultats</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="border-2 border-purple-200 rounded-lg p-4">
                  <h4 className="font-bold text-purple-600 mb-3 flex items-center gap-2">
                    <AlertTriangle size={20} />
                    Diagnostic - Classification d'État
                  </h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between p-2 bg-gray-50 rounded">
                      <span>Modèle:</span>
                      <strong className="text-purple-600">RandomForest Classifier</strong>
                    </div>
                    <div className="flex justify-between p-2 bg-green-50 rounded">
                      <span>États:</span>
                      <strong>Faulty / Warning / Healthy</strong>
                    </div>
                    <div className="bg-purple-50 p-3 rounded mt-2">
                      <div className="text-xs text-gray-600 mb-1">Classification basée sur RUL:</div>
                      <ul className="text-xs space-y-1">
                        <li>• Faulty: RUL &lt; 15 cycles</li>
                        <li>• Warning: 15 ≤ RUL &lt; 40 cycles</li>
                        <li>• Healthy: RUL ≥ 40 cycles</li>
                      </ul>
                    </div>
                  </div>
                </div>
                <div className="border-2 border-blue-200 rounded-lg p-4">
                  <h4 className="font-bold text-blue-600 mb-3 flex items-center gap-2">
                    <TrendingUp size={20} />
                    Pronostic - Estimation RUL
                  </h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between p-2 bg-gray-50 rounded">
                      <span>Meilleur modèle:</span>
                      <strong className="text-blue-600">RandomForest Regressor</strong>
                    </div>
                    <div className="flex justify-between p-2 bg-green-50 rounded">
                      <span>MAE court terme:</span>
                      <strong className="text-green-600">&lt; 2 cycles ✓</strong>
                    </div>
                    <div className="flex justify-between p-2 bg-blue-50 rounded">
                      <span>R²:</span>
                      <strong className="text-blue-600">&gt; 0.95 ✓</strong>
                    </div>
                    <div className="bg-blue-50 p-3 rounded mt-2">
                      <div className="text-xs text-gray-600">Stratégie hybride optimale:</div>
                      <div className="text-xs mt-1">RF pour RUL &lt; 20, GRU sinon</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h3 className="text-xl font-bold mb-4">Comparaison Exhaustive des Modèles de Pronostic</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-100">
                    <tr>
                      <th className="p-3 text-left">Modèle</th>
                      <th className="p-3 text-center">RMSE</th>
                      <th className="p-3 text-center">MAE</th>
                      <th className="p-3 text-center">R²</th>
                      <th className="p-3 text-center">Avantages</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b bg-green-50">
                      <td className="p-3 font-bold">🏆 RandomForest</td>
                      <td className="p-3 text-center font-bold text-green-600">6.46</td>
                      <td className="p-3 text-center font-bold text-green-600">3.55</td>
                      <td className="p-3 text-center font-bold text-green-600">0.956</td>
                      <td className="p-3 text-xs">Robuste, interprétable</td>
                    </tr>
                    <tr className="border-b">
                      <td className="p-3 font-bold">XGBoost</td>
                      <td className="p-3 text-center">6.45</td>
                      <td className="p-3 text-center">3.58</td>
                      <td className="p-3 text-center">0.956</td>
                      <td className="p-3 text-xs">Rapide, performant</td>
                    </tr>
                    <tr className="border-b">
                      <td className="p-3 font-bold">GRU</td>
                      <td className="p-3 text-center">7.25</td>
                      <td className="p-3 text-center">4.72</td>
                      <td className="p-3 text-center">0.944</td>
                      <td className="p-3 text-xs">Mémoire temporelle</td>
                    </tr>
                    <tr className="border-b bg-blue-50">
                      <td className="p-3 font-bold">Hybrid (RF+GRU)</td>
                      <td className="p-3 text-center">7.06</td>
                      <td className="p-3 text-center">4.43</td>
                      <td className="p-3 text-center">0.947</td>
                      <td className="p-3 text-xs">Adaptatif par horizon</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="mt-4 grid md:grid-cols-2 gap-4">
                <div className="bg-green-50 p-3 rounded text-sm border border-green-200">
                  <strong className="text-green-700">✓ Conclusion:</strong> RandomForest offre le meilleur compromis 
                  performance/robustesse/interprétabilité sur tous les horizons de prédiction.
                </div>
                <div className="bg-blue-50 p-3 rounded text-sm border border-blue-200">
                  <strong className="text-blue-700">💡 Recommandation:</strong> Pas besoin de deep learning complexe ici, 
                  RF est plus stable et explicable pour le déploiement industriel.
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-purple-50 to-blue-50 p-6 rounded-xl border border-purple-200">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Settings className="text-purple-600" />
                Recommandations Opérationnelles
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                <ul className="space-y-3">
                  <li className="flex items-start gap-3 bg-white p-3 rounded shadow-sm">
                    <ChevronRight className="text-purple-500 mt-1 flex-shrink-0" />
                    <div>
                      <strong>Déploiement:</strong>
                      <p className="text-sm text-gray-600">RandomForest comme modèle principal pour tous horizons</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3 bg-white p-3 rounded shadow-sm">
                    <ChevronRight className="text-purple-500 mt-1 flex-shrink-0" />
                    <div>
                      <strong>Monitoring:</strong>
                      <p className="text-sm text-gray-600">Alerter si MAE dépasse 3 cycles sur validation continue</p>
                    </div>
                  </li>
                </ul>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3 bg-white p-3 rounded shadow-sm">
                    <ChevronRight className="text-blue-500 mt-1 flex-shrink-0" />
                    <div>
                      <strong>Avantage RF:</strong>
                      <p className="text-sm text-gray-600">Plus robuste et interprétable que Deep Learning pour industrie</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3 bg-white p-3 rounded shadow-sm">
                    <ChevronRight className="text-blue-500 mt-1 flex-shrink-0" />
                    <div>
                      <strong>Prochaine étape:</strong>
                      <p className="text-sm text-gray-600">Tester sur données réelles bruitées en environnement de production</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h3 className="text-xl font-bold mb-4">Bilan vs Standards Industriels</h3>
              <p className="text-gray-700 mb-4">Validation des performances par rapport aux objectifs aéronautiques:</p>
              <div className="space-y-3">
                <div className="flex items-center gap-4 p-3 bg-green-50 rounded border-l-4 border-green-500">
                  <div className="text-3xl">✓</div>
                  <div className="flex-1">
                    <strong className="text-green-700">MAE court terme</strong>
                    <div className="text-sm text-gray-600">
                      &lt; 2 cycles <span className="font-bold">(objectif: 5 cycles)</span> - Performance exceptionnelle
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-3 bg-green-50 rounded border-l-4 border-green-500">
                  <div className="text-3xl">✓</div>
                  <div className="flex-1">
                    <strong className="text-green-700">RMSE global</strong>
                    <div className="text-sm text-gray-600">
                      &lt; 7 cycles <span className="font-bold">(objectif: 10 cycles)</span> - Largement dans la norme
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-3 bg-green-50 rounded border-l-4 border-green-500">
                  <div className="text-3xl">✓</div>
                  <div className="flex-1">
                    <strong className="text-green-700">Coefficient R²</strong>
                    <div className="text-sm text-gray-600">
                      &gt; 0.95 <span className="font-bold">(objectif: 0.90)</span> - Excellent pouvoir prédictif
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-orange-50 to-yellow-50 p-6 rounded-xl border border-orange-200">
              <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
                <Brain className="text-orange-600" />
                Perspectives d'Amélioration
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-white p-4 rounded shadow-sm">
                  <strong className="text-purple-600">SHAP Analysis</strong>
                  <p className="text-sm text-gray-600 mt-2">Interprétabilité des prédictions RF avec valeurs de Shapley pour explicabilité</p>
                </div>
                <div className="bg-white p-4 rounded shadow-sm">
                  <strong className="text-blue-600">Digital Twin</strong>
                  <p className="text-sm text-gray-600 mt-2">Jumeau numérique pour simulation scénarios en temps réel</p>
                </div>
                <div className="bg-white p-4 rounded shadow-sm">
                  <strong className="text-green-600">Online Learning</strong>
                  <p className="text-sm text-gray-600 mt-2">Adaptation continue aux nouvelles données opérationnelles</p>
                </div>
                <div className="bg-white p-4 rounded shadow-sm">
                  <strong className="text-orange-600">Transfer Learning</strong>
                  <p className="text-sm text-gray-600 mt-2">Adaptation rapide sur nouveaux types de moteurs</p>
                </div>
              </div>
            </div>
          </div>
        );

      case 'projet-assurance':
        return (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-green-600 to-green-700 text-white p-8 rounded-xl shadow-lg">
              <div className="flex items-center gap-4 mb-4">
                <Target size={48} />
                <div>
                  <h2 className="text-3xl font-bold">Projet 3: Gestion des Risques en Assurance Auto</h2>
                  <p className="text-xl opacity-90 mt-2">Prédiction des Réclamations et Optimisation de la Tarification avec XGBoost</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h3 className="text-2xl font-bold mb-4">Contexte et Objectifs</h3>
              <p className="text-gray-700 mb-4">
                Développer un système prédictif pour identifier les clients à haut risque de réclamation et optimiser 
                les stratégies de tarification dans l'assurance automobile.
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-green-50 p-4 rounded border-l-4 border-green-500">
                  <strong className="text-green-700 text-lg">Variables Principales</strong>
                  <ul className="mt-3 space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <ChevronRight size={16} className="text-green-500 mt-0.5 flex-shrink-0" />
                      <span><strong>Démographiques:</strong> AGE, INCOME, HOME_VAL</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ChevronRight size={16} className="text-green-500 mt-0.5 flex-shrink-0" />
                      <span><strong>Véhicule:</strong> BLUEBOOK, CAR_AGE, TYPE</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ChevronRight size={16} className="text-green-500 mt-0.5 flex-shrink-0" />
                      <span><strong>Conduite:</strong> MVR_PTS (points permis), TRAVTIME</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ChevronRight size={16} className="text-green-500 mt-0.5 flex-shrink-0" />
                      <span><strong>Historique:</strong> CLM_FREQ (fréquence réclamations)</span>
                    </li>
                  </ul>
                </div>
                <div className="bg-blue-50 p-4 rounded border-l-4 border-blue-500">
                  <strong className="text-blue-700 text-lg">Défi: Déséquilibre des Classes</strong>
                  <div className="mt-3 space-y-3">
                    <div className="bg-white p-3 rounded">
                      <div className="flex justify-between mb-1">
                        <span className="text-sm">Non-Réclamation (0)</span>
                        <strong className="text-blue-600">75%</strong>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-blue-600 h-2 rounded-full" style={{width: '75%'}}></div>
                      </div>
                    </div>
                    <div className="bg-white p-3 rounded">
                      <div className="flex justify-between mb-1">
                        <span className="text-sm">Réclamation (1)</span>
                        <strong className="text-orange-600">25%</strong>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-orange-600 h-2 rounded-full" style={{width: '25%'}}></div>
                      </div>
                    </div>
                    <p className="text-xs text-gray-600 mt-2">
                      <strong>Ratio 3:1</strong> - Nécessite méthode de rééquilibrage (SMOTE hybride)
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h3 className="text-2xl font-bold mb-4">Modèle XGBoost Final</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="border-2 border-green-200 rounded-lg p-4">
                  <h4 className="font-bold text-green-600 mb-3">Hyperparamètres Optimisés</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between p-2 bg-gray-50 rounded">
                      <span>n_estimators:</span>
                      <strong>200</strong>
                    </div>
                    <div className="flex justify-between p-2 bg-gray-50 rounded">
                      <span>max_depth:</span>
                      <strong>6</strong>
                    </div>
                    <div className="flex justify-between p-2 bg-gray-50 rounded">
                      <span>learning_rate:</span>
                      <strong>0.1</strong>
                    </div>
                    <div className="flex justify-between p-2 bg-gray-50 rounded">
                      <span>scale_pos_weight:</span>
                      <strong>3</strong>
                    </div>
                    <div className="flex justify-between p-2 bg-gray-50 rounded">
                      <span>subsample:</span>
                      <strong>0.8</strong>
                    </div>
                    <div className="flex justify-between p-2 bg-gray-50 rounded">
                      <span>colsample_bytree:</span>
                      <strong>0.9</strong>
                    </div>
                  </div>
                </div>
                <div className="border-2 border-blue-200 rounded-lg p-4">
                  <h4 className="font-bold text-blue-600 mb-3">Métriques de Performance</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between p-2 bg-green-50 rounded">
                      <span>Accuracy:</span>
                      <strong className="text-green-600">87%</strong>
                    </div>
                    <div className="flex justify-between p-2 bg-green-50 rounded">
                      <span>Précision (classe 1):</span>
                      <strong className="text-green-600">48%</strong>
                    </div>
                    <div className="flex justify-between p-2 bg-green-50 rounded">
                      <span>Recall (classe 1):</span>
                      <strong className="text-green-600">68%</strong>
                    </div>
                    <div className="flex justify-between p-2 bg-green-50 rounded">
                      <span>F1-Score:</span>
                      <strong className="text-green-600">0.56</strong>
                    </div>
                    <div className="bg-blue-50 p-3 rounded mt-2">
                      <strong>Validation croisée 5-fold:</strong>
                      <div className="text-xs mt-1">AUC moyen: 0.912 ± 0.015</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h3 className="text-xl font-bold mb-4">Comparaison des Méthodes de Rééquilibrage</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-100">
                    <tr>
                      <th className="p-3 text-left">Méthode</th>
                      <th className="p-3 text-center">Accuracy</th>
                      <th className="p-3 text-center">Précision (1)</th>
                      <th className="p-3 text-center">Rappel (1)</th>
                      <th className="p-3 text-center">F1 (1)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b">
                      <td className="p-3 font-bold">Class Weights</td>
                      <td className="p-3 text-center">0.86</td>
                      <td className="p-3 text-center">0.45</td>
                      <td className="p-3 text-center">0.65</td>
                      <td className="p-3 text-center">0.53</td>
                    </tr>
                    <tr className="border-b bg-green-50">
                      <td className="p-3 font-bold">🏆 SMOTE</td>
                      <td className="p-3 text-center font-bold text-green-600">0.87</td>
                      <td className="p-3 text-center font-bold text-green-600">0.48</td>
                      <td className="p-3 text-center font-bold text-green-600">0.68</td>
                      <td className="p-3 text-center font-bold text-green-600">0.56</td>
                    </tr>
                    <tr className="border-b">
                      <td className="p-3 font-bold">Undersampling</td>
                      <td className="p-3 text-center">0.85</td>
                      <td className="p-3 text-center">0.43</td>
                      <td className="p-3 text-center">0.70</td>
                      <td className="p-3 text-center">0.53</td>
                    </tr>
                    <tr className="border-b bg-green-50">
                      <td className="p-3 font-bold">🏆 Hybride (final)</td>
                      <td className="p-3 text-center font-bold text-green-600">0.87</td>
                      <td className="p-3 text-center font-bold text-green-600">0.48</td>
                      <td className="p-3 text-center font-bold text-green-600">0.68</td>
                      <td className="p-3 text-center font-bold text-green-600">0.56</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="mt-4 p-3 bg-green-50 rounded border border-green-200 text-sm">
                <strong className="text-green-700">📊 Conclusion:</strong> La méthode hybride (SMOTE + Undersampling) 
                offre le meilleur équilibre entre précision (48%) et rappel (68%), minimisant les faux négatifs coûteux.
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h3 className="text-xl font-bold mb-4">Importance des Variables (Top 5)</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 text-center font-bold text-green-600 text-xl">1</div>
                  <div className="flex-1 bg-green-50 p-3 rounded border-l-4 border-green-500">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-semibold">MVR_PTS (points permis)</span>
                      <span className="text-2xl font-bold text-green-700">31%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div className="bg-green-600 h-3 rounded-full" style={{width: '31%'}}></div>
                    </div>
                    <p className="text-xs text-gray-600 mt-1">Forte corrélation avec probabilité de réclamation</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 text-center font-bold text-blue-600 text-xl">2</div>
                  <div className="flex-1 bg-blue-50 p-3 rounded border-l-4 border-blue-500">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-semibold">AGE (âge conducteur)</span>
                      <span className="text-2xl font-bold text-blue-700">18%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div className="bg-blue-600 h-3 rounded-full" style={{width: '18%'}}></div>
                    </div>
                    <p className="text-xs text-gray-600 mt-1">Relation non-linéaire avec le risque</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 text-center font-bold text-purple-600 text-xl">3</div>
                  <div className="flex-1 bg-purple-50 p-3 rounded border-l-4 border-purple-500">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-semibold">CAR_AGE (âge véhicule)</span>
                      <span className="text-2xl font-bold text-purple-700">15%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div className="bg-purple-600 h-3 rounded-full" style={{width: '15%'}}></div>
                    </div>
                    <p className="text-xs text-gray-600 mt-1">Véhicules anciens = risque accru</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 text-center font-bold text-orange-600 text-xl">4</div>
                  <div className="flex-1 bg-orange-50 p-3 rounded border-l-4 border-orange-500">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-semibold">BLUEBOOK (valeur véhicule)</span>
                      <span className="text-xl font-bold text-orange-700">9%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div className="bg-orange-600 h-3 rounded-full" style={{width: '9%'}}></div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 text-center font-bold text-yellow-600 text-xl">5</div>
                  <div className="flex-1 bg-yellow-50 p-3 rounded border-l-4 border-yellow-500">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-semibold">TRAVTIME (temps trajet)</span>
                      <span className="text-xl font-bold text-yellow-700">7%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div className="bg-yellow-600 h-3 rounded-full" style={{width: '7%'}}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Code className="text-green-600" />
                Application Streamlit Interactive
              </h3>
              <p className="text-gray-700 mb-4">
                Une application web complète développée pour faciliter l'utilisation du modèle par les équipes opérationnelles et commerciales.
              </p>
              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <div className="border-l-4 border-green-500 pl-4 bg-green-50 p-3 rounded">
                  <strong className="text-green-700">Fonctionnalités Principales</strong>
                  <ul className="mt-2 space-y-1 text-sm">
                    <li>• Prédiction en temps réel (&lt; 500ms)</li>
                    <li>• Jauge interactive de niveau de risque</li>
                    <li>• Dashboard analytique avec métriques</li>
                    <li>• Gestion des seuils de décision</li>
                    <li>• Historique et sauvegarde des prédictions</li>
                  </ul>
                </div>
                <div className="border-l-4 border-blue-500 pl-4 bg-blue-50 p-3 rounded">
                  <strong className="text-blue-700">Interface Utilisateur</strong>
                  <ul className="mt-2 space-y-1 text-sm">
                    <li>• Onglet 1: Saisie profil client</li>
                    <li>• Onglet 2: Informations véhicule</li>
                    <li>• Onglet 3: Historique de conduite</li>
                    <li>• Onglet 4: Résultats et recommandations</li>
                    <li>• Compatible desktop et mobile</li>
                  </ul>
                </div>
              </div>
              <div className="bg-gradient-to-r from-green-100 to-blue-100 p-4 rounded-lg border-2 border-green-300">
                <div className="flex items-center gap-3 mb-2">
                  <div className="text-2xl">🎯</div>
                  <strong className="text-lg">Logique de Classification par Niveau de Risque</strong>
                </div>
                <div className="grid grid-cols-3 gap-2 text-sm mt-3">
                  <div className="bg-red-50 p-2 rounded border border-red-300 text-center">
                    <div className="font-bold text-red-700">Élevé</div>
                    <div className="text-xs">Proba ≥ 70%</div>
                  </div>
                  <div className="bg-orange-50 p-2 rounded border border-orange-300 text-center">
                    <div className="font-bold text-orange-700">Moyen</div>
                    <div className="text-xs">40% ≤ Proba &lt; 70%</div>
                  </div>
                  <div className="bg-green-50 p-2 rounded border border-green-300 text-center">
                    <div className="font-bold text-green-700">Faible</div>
                    <div className="text-xs">Proba &lt; 40%</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-green-50 to-blue-50 p-6 rounded-xl border border-green-200">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <TrendingUp className="text-green-600" />
                Perspectives et Améliorations Futures
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-bold text-green-600 mb-3">Extensions Fonctionnelles</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2 bg-white p-2 rounded">
                      <ChevronRight className="text-green-500 mt-1 flex-shrink-0" size={16} />
                      <div>
                        <strong>Prédiction sévérité:</strong>
                        <span className="text-gray-600"> Montant estimé des sinistres</span>
                      </div>
                    </li>
                    <li className="flex items-start gap-2 bg-white p-2 rounded">
                      <ChevronRight className="text-green-500 mt-1 flex-shrink-0" size={16} />
                      <div>
                        <strong>Détection fraude:</strong>
                        <span className="text-gray-600"> Module anti-fraude complémentaire</span>
                      </div>
                    </li>
                    <li className="flex items-start gap-2 bg-white p-2 rounded">
                      <ChevronRight className="text-green-500 mt-1 flex-shrink-0" size={16} />
                      <div>
                        <strong>Score dynamique:</strong>
                        <span className="text-gray-600"> Télématique temps réel</span>
                      </div>
                    </li>
                    <li className="flex items-start gap-2 bg-white p-2 rounded">
                      <ChevronRight className="text-green-500 mt-1 flex-shrink-0" size={16} />
                      <div>
                        <strong>Interface API:</strong>
                        <span className="text-gray-600"> Intégration CRM/Salesforce</span>
                      </div>
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-bold text-blue-600 mb-3">Améliorations Techniques</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2 bg-white p-2 rounded">
                      <ChevronRight className="text-blue-500 mt-1 flex-shrink-0" size={16} />
                      <div>
                        <strong>Feature engineering:</strong>
                        <span className="text-gray-600"> Variables interactives avancées</span>
                      </div>
                    </li>
                    <li className="flex items-start gap-2 bg-white p-2 rounded">
                      <ChevronRight className="text-blue-500 mt-1 flex-shrink-0" size={16} />
                      <div>
                        <strong>Deep Learning:</strong>
                        <span className="text-gray-600"> Réseaux neuronaux pour relations complexes</span>
                      </div>
                    </li>
                    <li className="flex items-start gap-2 bg-white p-2 rounded">
                      <ChevronRight className="text-blue-500 mt-1 flex-shrink-0" size={16} />
                      <div>
                        <strong>Ensemble methods:</strong>
                        <span className="text-gray-600"> Stacking XGBoost + LightGBM + CatBoost</span>
                      </div>
                    </li>
                    <li className="flex items-start gap-2 bg-white p-2 rounded">
                      <ChevronRight className="text-blue-500 mt-1 flex-shrink-0" size={16} />
                      <div>
                        <strong>Explicabilité:</strong>
                        <span className="text-gray-600"> Intégration SHAP/LIME pour transparence</span>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h3 className="text-xl font-bold mb-4">Stratégie de Déploiement</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-green-500 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">1</div>
                  <div className="flex-1">
                    <h4 className="font-bold">Mise en Production</h4>
                    <p className="text-sm text-gray-600">Conteneurisation Docker + Kubernetes pour scalabilité</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">2</div>
                  <div className="flex-1">
                    <h4 className="font-bold">Monitoring Continue</h4>
                    <p className="text-sm text-gray-600">Surveillance performances en temps réel avec alertes automatiques</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-purple-500 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">3</div>
                  <div className="flex-1">
                    <h4 className="font-bold">Re-entraînement Automatisé</h4>
                    <p className="text-sm text-gray-600">Pipeline MLOps mensuel pour adaptation aux nouvelles données</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-orange-500 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">4</div>
                  <div className="flex-1">
                    <h4 className="font-bold">A/B Testing</h4>
                    <p className="text-sm text-gray-600">Validation d'impact sur résultats commerciaux avant déploiement complet</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'ressources':
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold mb-6">Ressources et Documentation</h2>
            
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-lg border-t-4 border-blue-500 hover:shadow-xl transition">
                <FileText className="text-blue-500 mb-4" size={40} />
                <h3 className="text-xl font-bold mb-2">Rapports Techniques</h3>
                <p className="text-gray-600 mb-4">Documentation complète des projets avec analyses détaillées</p>
                <div className="space-y-2">
                  <button className="w-full text-left p-3 bg-blue-50 rounded hover:bg-blue-100 transition text-sm flex items-center justify-between group">
                    <span>📄 Rapport Roulements</span>
                    <span className="text-xs text-gray-500 group-hover:text-blue-600">46 pages</span>
                  </button>
                  <button className="w-full text-left p-3 bg-purple-50 rounded hover:bg-purple-100 transition text-sm flex items-center justify-between group">
                    <span>📄 Rapport C-MAPSS</span>
                    <span className="text-xs text-gray-500 group-hover:text-purple-600">9 pages</span>
                  </button>
                  <button className="w-full text-left p-3 bg-green-50 rounded hover:bg-green-100 transition text-sm flex items-center justify-between group">
                    <span>📄 Rapport Assurance</span>
                    <span className="text-xs text-gray-500 group-hover:text-green-600">7 pages</span>
                  </button>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-lg border-t-4 border-purple-500 hover:shadow-xl transition">
                <Github className="text-purple-500 mb-4" size={40} />
                <h3 className="text-xl font-bold mb-2">Code Source</h3>
                <p className="text-gray-600 mb-4">Notebooks Python, MATLAB et scripts d'analyse</p>
                <div className="space-y-2">
                  <a href={githubLinks.roulements} target="_blank" rel="noopener noreferrer" 
                     className="block w-full text-left p-3 bg-blue-50 rounded hover:bg-blue-100 transition text-sm flex items-center gap-2 group">
                    <Code size={16} className="text-blue-500" />
                    <span className="flex-1">Projet Roulements</span>
                    <ExternalLink size={14} className="text-gray-400 group-hover:text-blue-600" />
                  </a>
                  <a href={githubLinks.cmapss} target="_blank" rel="noopener noreferrer"
                     className="block w-full text-left p-3 bg-purple-50 rounded hover:bg-purple-100 transition text-sm flex items-center gap-2 group">
                    <Code size={16} className="text-purple-500" />
                    <span className="flex-1">Projet C-MAPSS</span>
                    <ExternalLink size={14} className="text-gray-400 group-hover:text-purple-600" />
                  </a>
                  <a href={githubLinks.assurance} target="_blank" rel="noopener noreferrer"
                     className="block w-full text-left p-3 bg-green-50 rounded hover:bg-green-100 transition text-sm flex items-center gap-2 group">
                    <Code size={16} className="text-green-500" />
                    <span className="flex-1">Projet Assurance</span>
                    <ExternalLink size={14} className="text-gray-400 group-hover:text-green-600" />
                  </a>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-lg border-t-4 border-green-500 hover:shadow-xl transition">
                <Database className="text-green-500 mb-4" size={40} />
                <h3 className="text-xl font-bold mb-2">Datasets</h3>
                <p className="text-gray-600 mb-4">Données réelles et simulées utilisées dans les projets</p>
                <div className="space-y-2">
                  <button className="w-full text-left p-3 bg-blue-50 rounded hover:bg-blue-100 transition text-sm flex items-center gap-2">
                    <Database size={16} className="text-blue-500" />
                    <span>IMS Bearing Dataset (2004)</span>
                  </button>
                  <button className="w-full text-left p-3 bg-purple-50 rounded hover:bg-purple-100 transition text-sm flex items-center gap-2">
                    <Database size={16} className="text-purple-500" />
                    <span>NASA C-MAPSS</span>
                  </button>
                  <button className="w-full text-left p-3 bg-green-50 rounded hover:bg-green-100 transition text-sm flex items-center gap-2">
                    <Database size={16} className="text-green-500" />
                    <span>Insurance Risk Dataset</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h3 className="text-2xl font-bold mb-4">Bibliographie et Références</h3>
              <div className="space-y-4">
                <div className="border-l-4 border-blue-500 pl-4 bg-blue-50 p-4 rounded">
                  <strong className="text-blue-700 text-lg">Maintenance Prédictive & Roulements</strong>
                  <ul className="mt-3 space-y-2 text-sm text-gray-700">
                    <li className="flex items-start gap-2">
                      <ChevronRight size={16} className="text-blue-500 mt-1 flex-shrink-0" />
                      <span>IMS Bearing Data Set - University of Cincinnati (2004)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ChevronRight size={16} className="text-blue-500 mt-1 flex-shrink-0" />
                      <span>MATLAB Predictive Maintenance Toolbox - Official Documentation</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ChevronRight size={16} className="text-blue-500 mt-1 flex-shrink-0" />
                      <span>Deep Learning for Remaining Useful Life Prediction - IEEE Trans.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ChevronRight size={16} className="text-blue-500 mt-1 flex-shrink-0" />
                      <span>Wiener Process for Degradation Modeling - Reliability Engineering</span>
                    </li>
                  </ul>
                </div>
                <div className="border-l-4 border-purple-500 pl-4 bg-purple-50 p-4 rounded">
                  <strong className="text-purple-700 text-lg">Turbomachines et Aéronautique</strong>
                  <ul className="mt-3 space-y-2 text-sm text-gray-700">
                    <li className="flex items-start gap-2">
                      <ChevronRight size={16} className="text-purple-500 mt-1 flex-shrink-0" />
                      <span>NASA C-MAPSS Dataset - Prognostics Data Repository</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ChevronRight size={16} className="text-purple-500 mt-1 flex-shrink-0" />
                      <span>PHM Society Data Challenge - Competition Resources</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ChevronRight size={16} className="text-purple-500 mt-1 flex-shrink-0" />
                      <span>Weibull Analysis for Failure Prediction - Journal of Quality Technology</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ChevronRight size={16} className="text-purple-500 mt-1 flex-shrink-0" />
                      <span>Kaplan-Meier Survival Analysis - Statistical Methods</span>
                    </li>
                  </ul>
                </div>
                <div className="border-l-4 border-green-500 pl-4 bg-green-50 p-4 rounded">
                  <strong className="text-green-700 text-lg">Machine Learning et IA</strong>
                  <ul className="mt-3 space-y-2 text-sm text-gray-700">
                    <li className="flex items-start gap-2">
                      <ChevronRight size={16} className="text-green-500 mt-1 flex-shrink-0" />
                      <span>XGBoost: A Scalable Tree Boosting System - Chen & Guestrin (2016)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ChevronRight size={16} className="text-green-500 mt-1 flex-shrink-0" />
                      <span>LSTM Networks for Time Series Prediction - Hochreiter & Schmidhuber</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ChevronRight size={16} className="text-green-500 mt-1 flex-shrink-0" />
                      <span>SMOTE: Synthetic Minority Over-sampling Technique - Chawla et al.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ChevronRight size={16} className="text-green-500 mt-1 flex-shrink-0" />
                      <span>Isolation Forest Algorithm - Liu, Ting & Zhou (2008)</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-xl border border-blue-200">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Wrench className="text-blue-600" />
                Outils et Technologies Utilisés
              </h3>
              <div className="grid md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition">
                    <Code className="mx-auto mb-2 text-blue-600" size={32} />
                    <strong className="text-sm">Python 3.10</strong>
                    <p className="text-xs text-gray-500 mt-1">Langage principal</p>
                  </div>
                </div>
                <div className="text-center">
                  <div className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition">
                    <BarChart3 className="mx-auto mb-2 text-orange-600" size={32} />
                    <strong className="text-sm">MATLAB R2023</strong>
                    <p className="text-xs text-gray-500 mt-1">Modélisation</p>
                  </div>
                </div>
                <div className="text-center">
                  <div className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition">
                    <Brain className="mx-auto mb-2 text-purple-600" size={32} />
                    <strong className="text-sm">TensorFlow</strong>
                    <p className="text-xs text-gray-500 mt-1">Deep Learning</p>
                  </div>
                </div>
                <div className="text-center">
                  <div className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition">
                    <TrendingUp className="mx-auto mb-2 text-green-600" size={32} />
                    <strong className="text-sm">XGBoost</strong>
                    <p className="text-xs text-gray-500 mt-1">Gradient Boosting</p>
                  </div>
                </div>
                <div className="text-center">
                  <div className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition">
                    <Database className="mx-auto mb-2 text-red-600" size={32} />
                    <strong className="text-sm">Scikit-learn</strong>
                    <p className="text-xs text-gray-500 mt-1">ML classique</p>
                  </div>
                </div>
                <div className="text-center">
                  <div className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition">
                    <BarChart3 className="mx-auto mb-2 text-yellow-600" size={32} />
                    <strong className="text-sm">Power BI</strong>
                    <p className="text-xs text-gray-500 mt-1">Dashboards</p>
                  </div>
                </div>
                <div className="text-center">
                  <div className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition">
                    <Code className="mx-auto mb-2 text-pink-600" size={32} />
                    <strong className="text-sm">Streamlit</strong>
                    <p className="text-xs text-gray-500 mt-1">Web apps</p>
                  </div>
                </div>
                <div className="text-center">
                  <div className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition">
                    <Github className="mx-auto mb-2 text-gray-800" size={32} />
                    <strong className="text-sm">Git/GitHub</strong>
                    <p className="text-xs text-gray-500 mt-1">Versioning</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-lg">
                <h3 className="text-xl font-bold mb-4">Auteures du Projet</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg">
                    <div className="w-16 h-16 bg-blue-500 text-white rounded-full flex items-center justify-center text-2xl font-bold">
                      SB
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">Sarra BEN DOUB</h4>
                      <p className="text-sm text-gray-600">3ème Année Génie MAM</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
                    <div className="w-16 h-16 bg-purple-500 text-white rounded-full flex items-center justify-center text-2xl font-bold">
                      MK
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">Marwa KHALFALLAH</h4>
                      <p className="text-sm text-gray-600">3ème Année Génie MAM</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-lg">
                <h3 className="text-xl font-bold mb-4">Institution</h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <BookOpen className="text-blue-600 mt-1" size={24} />
                    <div>
                      <h4 className="font-bold">École Nationale Supérieure d'Ingénieurs de Tunis</h4>
                      <p className="text-sm text-gray-600">ENSIT - Université de Tunis</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Brain className="text-purple-600 mt-1" size={24} />
                    <div>
                      <h4 className="font-bold">Département</h4>
                      <p className="text-sm text-gray-600">Mathématiques Appliquées et Modélisation</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Settings className="text-green-600 mt-1" size={24} />
                    <div>
                      <h4 className="font-bold">Projet de Matière</h4>
                      <p className="text-sm text-gray-600">Sûreté de Fonctionnement - Année Universitaire 2025-2026</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return (
          <div className="bg-white p-8 rounded-xl shadow-lg">
            <h2 className="text-2xl font-bold mb-4">{sections.find(s => s.id === activeSection)?.name}</h2>
            <p className="text-gray-600">Contenu en cours de développement...</p>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Settings className="text-blue-600" size={32} />
            <div>
              <h1 className="text-xl font-bold text-gray-800">Portfolio FMDS</h1>
              <p className="text-xs text-gray-600">Maintenance Prédictive 4.0</p>
            </div>
          </div>
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 hover:bg-gray-100 rounded"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          <div className="hidden md:flex gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
              <Download size={18} />
              Rapports PDF
            </button>
            <a href={githubLinks.roulements} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-900 transition">
              <Github size={18} />
              GitHub
            </a>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row gap-6">
          {/* Sidebar Navigation */}
          <nav className={`${mobileMenuOpen ? 'block' : 'hidden'} md:block w-full md:w-64 flex-shrink-0`}>
            <div className="bg-white rounded-xl shadow-lg p-4 sticky top-24">
              <h3 className="font-bold text-gray-700 mb-4 px-2">Navigation</h3>
              <ul className="space-y-1">
                {sections.map(section => {
                  const Icon = section.icon;
                  return (
                    <li key={section.id}>
                      <button
                        onClick={() => {
                          setActiveSection(section.id);
                          setMobileMenuOpen(false);
                        }}
                        className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition ${
                          activeSection === section.id
                            ? 'bg-blue-600 text-white'
                            : 'text-gray-700 hover:bg-gray-100'
                        }`}
                      >
                        <Icon size={20} />
                        <span className="text-sm font-medium">{section.name}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-6 pt-6 border-t">
                <h4 className="font-bold text-gray-700 mb-3 px-2 text-sm">Liens Rapides</h4>
                <div className="space-y-2">
                  <a href={githubLinks.roulements} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-gray-600 hover:text-blue-600 px-2 py-1 rounded hover:bg-blue-50 transition">
                    <Github size={16} />
                    Roulements
                  </a>
                  <a href={githubLinks.cmapss} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-gray-600 hover:text-purple-600 px-2 py-1 rounded hover:bg-purple-50 transition">
                    <Github size={16} />
                    C-MAPSS
                  </a>
                  <a href={githubLinks.assurance} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-gray-600 hover:text-green-600 px-2 py-1 rounded hover:bg-green-50 transition">
                    <Github size={16} />
                    Assurance
                  </a>
                </div>
              </div>
            </div>
          </nav>

          {/* Main Content */}
          <main className="flex-1">
            <SectionContent />
          </main>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-12 py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-bold mb-3 flex items-center gap-2">
                <BookOpen size={20} />
                Projet Académique
              </h3>
              <p className="text-sm text-gray-400">
                École Nationale Supérieure d'Ingénieurs de Tunis<br />
                Département Mathématiques Appliquées et Modélisation<br />
                Année Universitaire 2025-2026
              </p>
            </div>
            <div>
              <h3 className="font-bold mb-3">Auteures</h3>
              <p className="text-sm text-gray-400">
                Marwa KHALFALLAH<br />
                Aya Nejlaoui <br/> 
                Sarra BEN DOUB<br />
                Manel karoui <br/> 
                Aziz Houli <br />
                Hamza sallami <br/>
                3ème Année Génie MAM
              </p>
            </div>
            <div>
              <h3 className="font-bold mb-3">Projets</h3>
              <div className="space-y-2 text-sm">
                <button onClick={() => setActiveSection('projet-roulements')} className="block text-gray-400 hover:text-white transition">
                  Maintenance Roulements →
                </button>
                <button onClick={() => setActiveSection('projet-cmapss')} className="block text-gray-400 hover:text-white transition">
                  NASA C-MAPSS →
                </button>
                <button onClick={() => setActiveSection('projet-assurance')} className="block text-gray-400 hover:text-white transition">
                  Assurance Auto →
                </button>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-6 text-center text-sm text-gray-400">
            © 2025 Portfolio FMDS - Maintenance Prédictive. Tous droits réservés.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;