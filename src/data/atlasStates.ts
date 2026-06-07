// ============================================================
// Neurotransmitter Atlas – Atlas States (Simulation States)
// ============================================================

import type { AtlasState } from '@/lib/types';

export const atlasStates: AtlasState[] = [
  // ── PSYCHOSIS_STATE ────────────────────────────────────────
  {
    id: 'PSYCHOSIS_STATE',
    name: 'Psychose-Modell',
    shortName: 'Psychose',
    description:
      'Didaktisches Modell: Mesolimbische Überaktivität als Hauptmechanismus der Positivsymptomatik.',
    summary: 'Mesolimbische Überaktivität → Positivsymptome',
    tags: ['psychose', 'mesolimbisch', 'überaktivität', 'simulation'],
    modelStatus: 'teaching_model',
    evidenceLevel: 'didactic_simplification',
    confidence: 'medium',
    relatedIds: ['HALOPERIDOL_LIKE_D2_BLOCKADE'],
    triggerType: 'disorder',
    triggerId: 'psychosis',
    pathwayHighlights: [
      { pathwayId: 'mesolimbic', state: 'increased', intensity: 'strong', note: 'Überaktivität → Positivsymptome' },
      { pathwayId: 'mesocortical', state: 'decreased', intensity: 'mild', note: 'Oft gleichzeitig vermindert' },
      { pathwayId: 'nigrostriatal', state: 'normal' },
      { pathwayId: 'tuberoinfundibular', state: 'normal' },
    ],
    regionHighlights: [
      { regionId: 'vta', state: 'highlighted', note: 'Überaktive Ursprungsstruktur' },
      { regionId: 'nucleus_accumbens', state: 'highlighted', note: 'Verstärkte Dopaminwirkung' },
      { regionId: 'amygdala', state: 'highlighted', note: 'Emotionale Salienz erhöht' },
      { regionId: 'hippocampus', state: 'highlighted', note: 'Kontextintegration dysreguliert' },
      { regionId: 'pfc', state: 'dimmed', note: 'Mesokortikale Unterfunktion' },
    ],
    displayedSymptomIds: ['delusion', 'hallucination', 'salience_misattribution', 'formal_thought_disorder'],
    displayedEffects: [
      'Mesolimbische Überaktivität → Salienzfehlzuweisung',
      'Bedeutungszuweisung an irrelevante Reize',
      'Positivsymptome (Wahn, Halluzinationen)',
    ],
    didacticNote: 'Lehrmodell: Mesolimbische Überaktivität erklärt Positivsymptome, nicht alle Aspekte der Psychose.',
    disclaimer:
      'Psychose ist ein Symptomkomplex, keine Ursache. Organische, substanzinduzierte und primär psychiatrische Ursachen unterscheiden.',
  },

  // ── HALOPERIDOL_LIKE_D2_BLOCKADE ───────────────────────────
  {
    id: 'HALOPERIDOL_LIKE_D2_BLOCKADE',
    name: 'D2-Blockade (Haloperidol-ähnlich)',
    shortName: 'D2-Blockade',
    description:
      'Simulation: Vollständige D2-Blockade – Nutzen mesolimbisch, Risiken nigrostriatal und tuberoinfundibulär.',
    summary: 'D2-Blockade: antipsychotisch (mesolimbisch) + EPS (nigrostriatal) + Prolaktin↑ (tuberoinfundibulär)',
    tags: ['d2-blockade', 'antipsychotisch', 'eps', 'prolaktin', 'simulation'],
    modelStatus: 'teaching_model',
    evidenceLevel: 'didactic_simplification',
    confidence: 'high',
    relatedIds: ['ARIPIPRAZOLE_LIKE_PARTIAL_AGONISM', 'PSYCHOSIS_STATE'],
    triggerType: 'medication_principle',
    triggerId: 'D2_BLOCKADE',
    pathwayHighlights: [
      { pathwayId: 'mesolimbic', state: 'blocked', intensity: 'strong', note: 'Antipsychotische Wirkung → Positivsymptome ↓' },
      { pathwayId: 'nigrostriatal', state: 'blocked', intensity: 'strong', note: 'EPS-Risiko ↑: Parkinsonoid, Akathisie, Dystonie' },
      { pathwayId: 'tuberoinfundibular', state: 'blocked', intensity: 'strong', note: 'Prolaktin ↑ → Hyperprolaktinämie' },
      { pathwayId: 'mesocortical', state: 'blocked', intensity: 'moderate', note: 'Kognitive/negative Symptome nicht verbessert, ggf. ungünstig' },
    ],
    regionHighlights: [
      { regionId: 'nucleus_accumbens', state: 'dimmed', note: 'Mesolimbische Dämpfung' },
      { regionId: 'dorsal_striatum', state: 'dimmed', note: 'EPS-Risiko durch nigrostriatale Blockade' },
      { regionId: 'pituitary_anterior', state: 'highlighted', note: 'Prolaktinanstieg' },
      { regionId: 'hypothalamus_arcuate', state: 'highlighted', note: 'Tuberoinfundibuläre Blockade' },
      { regionId: 'pfc', state: 'dimmed', note: 'Mesokortikale Dämpfung' },
    ],
    displayedSymptomIds: ['parkinsonism', 'akathisia', 'dystonia', 'dyskinesia', 'galactorrhea'],
    displayedEffects: [
      'Mesolimbisch: Positivsymptome ↓ (Wirkung)',
      'Nigrostriatal: EPS ↑ – Parkinsonoid, Akathisie, Dystonie, Spätdyskinesie',
      'Tuberoinfundibulär: Prolaktin ↑ – Hyperprolaktinämie',
      'Mesokortikal: Kognition/Negativsymptome nicht verbessert',
    ],
    didacticNote: 'Klassisches Lehrbeispiel für den Zielkonflikt bei D2-Blockade: Nutzen und Risiko gleichzeitig sichtbar.',
  },

  // ── ARIPIPRAZOLE_LIKE_PARTIAL_AGONISM ──────────────────────
  {
    id: 'ARIPIPRAZOLE_LIKE_PARTIAL_AGONISM',
    name: 'D2-Partialagonismus (Aripiprazol-ähnlich)',
    shortName: 'D2-Partial',
    description:
      'Simulation: D2-Partialagonismus als funktioneller Stabilisator. Dämpfend bei hoher Aktivität, kein vollständiger Block.',
    summary: 'D2-Partialagonismus: Stabilisierung abhängig vom Ausgangstonus',
    tags: ['partialagonismus', 'aripiprazol', 'stabilisator', 'simulation'],
    modelStatus: 'simplified',
    evidenceLevel: 'didactic_simplification',
    confidence: 'medium',
    relatedIds: ['HALOPERIDOL_LIKE_D2_BLOCKADE'],
    triggerType: 'medication_principle',
    triggerId: 'D2_PARTIAL_AGONISM',
    pathwayHighlights: [
      { pathwayId: 'mesolimbic', state: 'modulated', intensity: 'moderate', note: 'Dämpfend bei hoher Aktivität → Positivsymptome ↓' },
      { pathwayId: 'mesocortical', state: 'modulated', intensity: 'mild', note: 'Weniger starke Unterdrückung als D2-Antagonist' },
      { pathwayId: 'nigrostriatal', state: 'modulated', intensity: 'mild', note: 'EPS-Risiko geringer als starke D2-Blockade' },
      { pathwayId: 'tuberoinfundibular', state: 'modulated', intensity: 'mild', note: 'Geringeres Prolaktinproblem' },
    ],
    regionHighlights: [
      { regionId: 'nucleus_accumbens', state: 'dimmed', note: 'Moderierte mesolimbische Aktivität' },
      { regionId: 'pfc', state: 'highlighted', note: 'Weniger kortikale Dämpfung als bei D2-Antagonist' },
      { regionId: 'pituitary_anterior', state: 'normal', note: 'Tendenziell weniger Prolaktinanstieg' },
    ],
    displayedSymptomIds: [],
    displayedEffects: [
      'Mesolimbisch: Modulierend dämpfend bei Überaktivität',
      'Mesokortikal: Potentiell vorteilhafter für kognitive Funktionen',
      'Nigrostriatal: Geringeres EPS-Risiko',
      'Tuberoinfundibulär: Geringerer Prolaktinanstieg',
    ],
    didacticNote: 'Vereinfachtes Modell: Partialagonismus als "Dimmer" statt "Schalter" – Intensität abhängig vom Ausgangszustand der dopaminergen Aktivität.',
  },

  // ── PARKINSON_DOPAMINE_DEFICIT ─────────────────────────────
  {
    id: 'PARKINSON_DOPAMINE_DEFICIT',
    name: 'Parkinson – Dopaminmangel',
    shortName: 'Parkinson',
    description:
      'Didaktisches Modell: Nigrostriataler Dopaminmangel als Kerrmechanismus des idiopathischen Parkinson-Syndroms.',
    summary: 'Nigrostriataler Dopaminmangel → Motorikstörung',
    tags: ['parkinson', 'nigrostriatal', 'simulation', 'dopaminmangel'],
    modelStatus: 'established',
    evidenceLevel: 'textbook',
    confidence: 'high',
    relatedIds: ['HALOPERIDOL_LIKE_D2_BLOCKADE'],
    triggerType: 'disorder',
    triggerId: 'parkinson',
    pathwayHighlights: [
      { pathwayId: 'nigrostriatal', state: 'decreased', intensity: 'strong', note: 'Dopaminmangel → Motorikstörung' },
      { pathwayId: 'mesolimbic', state: 'normal' },
      { pathwayId: 'mesocortical', state: 'normal' },
      { pathwayId: 'tuberoinfundibular', state: 'normal' },
    ],
    regionHighlights: [
      { regionId: 'snpc', state: 'dimmed', note: 'Degeneration dopaminerger Neurone' },
      { regionId: 'dorsal_striatum', state: 'dimmed', note: 'Dopaminmangel → Motorikstörung' },
    ],
    displayedSymptomIds: ['rigidity', 'tremor', 'hypokinesia', 'akinesia', 'bradykinesia'],
    displayedEffects: [
      'Nigrostriataler Dopaminmangel > 70–80% → klinische Symptome',
      'Rigor, Tremor, Hypokinese, Akinese, Bradykinese',
    ],
    didacticNote: 'Der Dopaminmangel im nigrostriatalen System ist gut belegt. Weitere Neurotransmitter sind beim Parkinson ebenfalls betroffen (Noradrenalin, Serotonin, Acetylcholin).',
  },

  // ── LDOPA_TREATMENT ─────────────────────────────────────────
  {
    id: 'LDOPA_TREATMENT',
    name: 'L-Dopa Therapie (Parkinson)',
    shortName: 'L-Dopa',
    description:
      'Simulation: L-Dopa erhöht Dopaminverfügbarkeit – Nutzen nigrostriatal, mesolimbisches Risiko.',
    summary: 'L-Dopa: Motorverbesserung (nigrostriatal) + mesolimbisches Risiko',
    tags: ['l-dopa', 'parkinson', 'nigrostriatal', 'simulation'],
    modelStatus: 'established',
    evidenceLevel: 'textbook',
    confidence: 'high',
    relatedIds: ['PARKINSON_DOPAMINE_DEFICIT'],
    triggerType: 'medication_principle',
    triggerId: 'DOPAMINE_PRECURSOR',
    pathwayHighlights: [
      { pathwayId: 'nigrostriatal', state: 'increased', intensity: 'strong', note: 'Motorische Verbesserung' },
      { pathwayId: 'mesolimbic', state: 'increased', intensity: 'moderate', note: 'Risiko: Dyskinesien, Psychose' },
      { pathwayId: 'mesocortical', state: 'increased', intensity: 'mild', note: 'Leichte kortikale Aktivierung' },
      { pathwayId: 'tuberoinfundibular', state: 'normal' },
    ],
    regionHighlights: [
      { regionId: 'snpc', state: 'highlighted', note: 'Kompensatorische Dopaminverfügbarkeit' },
      { regionId: 'dorsal_striatum', state: 'highlighted', note: 'Motorische Verbesserung' },
      { regionId: 'nucleus_accumbens', state: 'dimmed', note: 'Mesolimbisches Risiko (Warnsignal)' },
    ],
    displayedSymptomIds: ['dyskinesia'],
    displayedEffects: [
      'Nigrostriatal: Motorverbesserung (Rigor, Akinese ↓)',
      'Mesolimbisch: Dyskinesien, Dopamin-Dysregulations-Syndrom, Psychose (Risiken)',
    ],
    didacticNote: 'L-Dopa bleibt Goldstandard der Parkinson-Therapie, aber langfristige Dyskinesien sind ein klinisches Problem.',
  },

  // ── ADHD_STATE ─────────────────────────────────────────────
  {
    id: 'ADHD_STATE',
    name: 'ADHS – Dysregulation',
    shortName: 'ADHS',
    description:
      'Didaktisches Modell: Mesokortikale und frontostriatale Dysregulation als ADHS-Teilmechanismus.',
    summary: 'Mesokortikale und frontostriatale Dopamin-/Noradrenalin-Dysregulation',
    tags: ['adhs', 'mesokortical', 'frontostriatal', 'simulation'],
    modelStatus: 'teaching_model',
    evidenceLevel: 'didactic_simplification',
    confidence: 'medium',
    relatedIds: [],
    triggerType: 'disorder',
    triggerId: 'adhd',
    pathwayHighlights: [
      { pathwayId: 'mesocortical', state: 'decreased', intensity: 'moderate', note: 'Mesokortikale Dysregulation → Aufmerksamkeitsstörungen' },
      { pathwayId: 'mesolimbic', state: 'modulated', intensity: 'mild', note: 'Limbische Dysregulation → Motivationssteuerung' },
      { pathwayId: 'nigrostriatal', state: 'normal' },
      { pathwayId: 'tuberoinfundibular', state: 'normal' },
    ],
    regionHighlights: [
      { regionId: 'pfc', state: 'dimmed', note: 'Frontaler Dopamin/Noradrenalin-Mangel' },
      { regionId: 'acc', state: 'dimmed', note: 'Reduzierte Konflikt-/Fehlerkontrolle' },
      { regionId: 'dorsal_striatum', state: 'dimmed', note: 'Frontostriatale Dysregulation' },
    ],
    displayedSymptomIds: ['attention_disorder', 'impulsivity', 'hyperactivity', 'working_memory_deficit'],
    displayedEffects: [
      'Mesokortikale Dysregulation → Aufmerksamkeit ↓, Impulskontrolle ↓',
      'Frontostriatale Dysregulation → Motorische Unruhe',
    ],
    didacticNote: 'Das dopaminerge ADHS-Modell ist ein vereinfachter Teilaspekt. Noradrenerge Systeme spielen ebenfalls eine wichtige Rolle.',
  },
];

export const atlasStatesById = Object.fromEntries(
  atlasStates.map((s) => [s.id, s])
) as Record<string, AtlasState>;
