// ============================================================
// Neurotransmitter Atlas – Disorders Data
// ============================================================

import type { Disorder } from '@/lib/types';

export const disorders: Disorder[] = [
  // ── Psychosis ──────────────────────────────────────────────
  {
    id: 'psychosis',
    name: 'Psychose / Positivsymptomatik',
    shortName: 'Psychose',
    description:
      'Psychose ist ein klinisches Syndrom aus Positivsymptomen (Wahn, Halluzinationen, Denkstörungen). Das Dopaminmodell erklärt mesolimbische Überaktivität als wesentlichen Teilmechanismus der Positivsymptomatik.',
    summary: 'Mesolimbische Überaktivität als Lehrmodell für Positivsymptome',
    tags: ['psychose', 'mesolimbisch', 'antipsychotisch', 'positiv'],
    modelStatus: 'teaching_model',
    evidenceLevel: 'textbook',
    confidence: 'high',
    relatedIds: ['schizophrenia_negative_cognitive', 'eps'],
    neurotransmitterIds: ['dopamine'],
    pathwayDysfunctions: [
      {
        pathwayId: 'mesolimbic',
        direction: 'overactive',
        description: 'Mesolimbische Überaktivität → Positivsymptome, Salienzfehlzuweisung',
      },
    ],
    highlightRegionIds: ['vta', 'nucleus_accumbens', 'amygdala', 'hippocampus'],
    highlightPathwayIds: ['mesolimbic'],
    symptomIds: ['delusion', 'hallucination', 'salience_misattribution', 'formal_thought_disorder'],
    medicationPrincipleIds: ['D2_BLOCKADE', 'D2_PARTIAL_AGONISM', 'D2_5HT2A_ANTAGONISM'],
    bodySystems: ['cns'],
    warningNote:
      'Psychose ist ein Symptomkomplex, keine Ursache. Organische, substanzinduzierte und primär psychiatrische Ursachen müssen differenzialdiagnostisch berücksichtigt werden.',
  },

  // ── Schizophrenia (Negative/Cognitive) ─────────────────────
  {
    id: 'schizophrenia_negative_cognitive',
    name: 'Schizophrenie – Negativsymptome/kognitive Defizite',
    shortName: 'Schizophrenie (neg.)',
    description:
      'Mesokortikale Hypodopaminergie als Lehrmodell für Negativsymptome und kognitive Defizite bei Schizophrenie. Dieser Aspekt ist klinisch schwerer zu behandeln als die Positivsymptomatik.',
    summary: 'Mesokortikale Hypodopaminergie als Modell für Negativsymptome',
    tags: ['schizophrenie', 'mesokortical', 'negativ', 'kognition'],
    modelStatus: 'teaching_model',
    evidenceLevel: 'review',
    confidence: 'medium',
    relatedIds: ['psychosis'],
    neurotransmitterIds: ['dopamine'],
    pathwayDysfunctions: [
      {
        pathwayId: 'mesocortical',
        direction: 'underactive',
        description: 'Mesokortikale Hypodopaminergie → Negativsymptome, kognitive Defizite',
      },
    ],
    highlightRegionIds: ['vta', 'pfc', 'acc'],
    highlightPathwayIds: ['mesocortical'],
    symptomIds: ['affect_flattening', 'apathy', 'alogia', 'anhedonia', 'attention_disorder', 'working_memory_deficit'],
    medicationPrincipleIds: ['D2_PARTIAL_AGONISM'],
    bodySystems: ['cns'],
    warningNote:
      'Das mesokortikale Hypodopaminergie-Modell ist didaktisch vereinfacht. Negative Symptome sind klinisch heterogen und nicht vollständig durch Dopamin allein erklärbar.',
  },

  // ── Parkinson ──────────────────────────────────────────────
  {
    id: 'parkinson',
    name: 'Parkinson-Syndrom',
    shortName: 'Parkinson',
    description:
      'Neurodegenerative Erkrankung mit Verlust nigrostriataler dopaminerger Neurone. Klassische Motorikstörung mit Rigor, Tremor, Hypo- und Akinese.',
    summary: 'Nigrostriataler Dopaminmangel → Motorikstörung',
    tags: ['parkinson', 'nigrostriatal', 'motorik', 'neurodegenerativ'],
    modelStatus: 'established',
    evidenceLevel: 'textbook',
    confidence: 'high',
    relatedIds: ['eps'],
    neurotransmitterIds: ['dopamine'],
    pathwayDysfunctions: [
      {
        pathwayId: 'nigrostriatal',
        direction: 'underactive',
        description: 'Dopaminmangel im nigrostriatalen System → klassische Motorikstörung',
      },
    ],
    highlightRegionIds: ['snpc', 'dorsal_striatum'],
    highlightPathwayIds: ['nigrostriatal'],
    symptomIds: ['rigidity', 'tremor', 'hypokinesia', 'akinesia', 'bradykinesia'],
    medicationPrincipleIds: ['DOPAMINE_PRECURSOR', 'DOPAMINE_AGONISM', 'MAO_B_INHIBITION', 'COMT_INHIBITION'],
    bodySystems: ['cns'],
  },

  // ── EPS ────────────────────────────────────────────────────
  {
    id: 'eps',
    name: 'Extrapyramidale Symptome (EPS)',
    shortName: 'EPS',
    description:
      'Medikamentös induzierte motorische Nebenwirkungen durch D2-Blockade im nigrostriatalen System. Umfasst Parkinsonoid, Akathisie, Dystonie und Spätdyskinesien.',
    summary: 'D2-Blockade im nigrostriatalen System → motorische Nebenwirkungen',
    tags: ['eps', 'nigrostriatal', 'antipsychotikum', 'nebenwirkung'],
    modelStatus: 'established',
    evidenceLevel: 'textbook',
    confidence: 'high',
    relatedIds: ['parkinson', 'psychosis'],
    neurotransmitterIds: ['dopamine'],
    pathwayDysfunctions: [
      {
        pathwayId: 'nigrostriatal',
        direction: 'underactive',
        description: 'Iatrogene D2-Blockade im nigrostriatalen System → EPS',
      },
    ],
    highlightRegionIds: ['snpc', 'dorsal_striatum'],
    highlightPathwayIds: ['nigrostriatal'],
    symptomIds: ['parkinsonism', 'akathisia', 'dystonia', 'dyskinesia'],
    medicationPrincipleIds: ['D2_BLOCKADE'],
    bodySystems: ['cns'],
  },

  // ── ADHS ───────────────────────────────────────────────────
  {
    id: 'adhd',
    name: 'ADHS',
    shortName: 'ADHS',
    description:
      'Aufmerksamkeitsdefizit-/Hyperaktivitätsstörung. Dopaminerge und noradrenerge Dysregulation frontostriataler Netzwerke als wichtiger Teilmechanismus.',
    summary: 'Mesokortikale und frontostriatale Dysregulation als Teilmodell',
    tags: ['adhs', 'mesokortical', 'frontostriatal', 'kognition', 'aufmerksamkeit'],
    modelStatus: 'teaching_model',
    evidenceLevel: 'review',
    confidence: 'medium',
    relatedIds: ['depression_anhedonia'],
    neurotransmitterIds: ['dopamine'],
    pathwayDysfunctions: [
      {
        pathwayId: 'mesocortical',
        direction: 'underactive',
        description: 'Mesokortikale Dysregulation → Aufmerksamkeitsstörungen',
      },
      {
        pathwayId: 'mesolimbic',
        direction: 'dysregulated',
        description: 'Limbische Dysregulation → Motivationssteuerung, Belohnungsaufschub',
      },
    ],
    highlightRegionIds: ['pfc', 'acc', 'dorsal_striatum', 'nucleus_accumbens'],
    highlightPathwayIds: ['mesocortical', 'mesolimbic'],
    symptomIds: ['attention_disorder', 'impulsivity', 'hyperactivity', 'working_memory_deficit', 'reduced_motivation'],
    medicationPrincipleIds: ['DAT_NET_INHIBITION', 'DOPAMINE_RELEASING_AGENT'],
    bodySystems: ['cns'],
    warningNote: 'Das dopaminerge Modell bei ADHS ist vereinfacht. Noradrenerge und weitere Systeme spielen ebenfalls wichtige Rollen.',
  },

  // ── Addiction ──────────────────────────────────────────────
  {
    id: 'addiction',
    name: 'Sucht / Abhängigkeit',
    shortName: 'Sucht',
    description:
      'Mesolimbische Sensibilisierung, cue-getriggerte Motivation und Craving als dopaminabhängige Kernmechanismen.',
    summary: 'Mesolimbische Sensibilisierung → Craving, Kontrollverlust, cue-getriggerte Motivation',
    tags: ['sucht', 'craving', 'mesolimbisch', 'belohnung'],
    modelStatus: 'teaching_model',
    evidenceLevel: 'review',
    confidence: 'high',
    relatedIds: ['depression_anhedonia'],
    neurotransmitterIds: ['dopamine'],
    pathwayDysfunctions: [
      {
        pathwayId: 'mesolimbic',
        direction: 'overactive',
        description: 'Sensibilisierung des mesolimbischen Systems → Craving und cue-getriggerte Motivation',
      },
    ],
    highlightRegionIds: ['vta', 'nucleus_accumbens', 'amygdala'],
    highlightPathwayIds: ['mesolimbic'],
    symptomIds: ['craving', 'impulsivity', 'reduced_motivation'],
    medicationPrincipleIds: ['DAT_NET_INHIBITION', 'DOPAMINE_RELEASING_AGENT'],
    bodySystems: ['cns'],
  },

  // ── Depression/Anhedonie ────────────────────────────────────
  {
    id: 'depression_anhedonia',
    name: 'Depression / Anhedonie',
    shortName: 'Depression',
    description:
      'Dopaminerge Teilperspektive: Mesolimbische und mesokortikale Minderaktivität als Modell für Anhedonie, Antriebsmangel und Motivationsverlust.',
    summary: 'Mesolimbische/mesokortikale Minderaktivität als dopaminerges Teilmodell',
    tags: ['depression', 'anhedonie', 'mesolimbisch', 'mesokortical', 'antrieb'],
    modelStatus: 'teaching_model',
    evidenceLevel: 'review',
    confidence: 'medium',
    relatedIds: ['schizophrenia_negative_cognitive', 'addiction'],
    neurotransmitterIds: ['dopamine'],
    pathwayDysfunctions: [
      {
        pathwayId: 'mesolimbic',
        direction: 'underactive',
        description: 'Mesolimbische Minderaktivität → Anhedonie, Motivationsverlust',
      },
      {
        pathwayId: 'mesocortical',
        direction: 'underactive',
        description: 'Mesokortikale Minderaktivität → Antriebsarmut, kognitive Verlangsamung',
      },
    ],
    highlightRegionIds: ['vta', 'nucleus_accumbens', 'pfc'],
    highlightPathwayIds: ['mesolimbic', 'mesocortical'],
    symptomIds: ['anhedonia', 'avolition', 'reduced_motivation'],
    medicationPrincipleIds: ['DAT_NET_INHIBITION'],
    bodySystems: ['cns'],
    warningNote: 'Depression ist multifaktoriell. Das reine Dopaminmodell ist ein vereinfachter Teilaspekt; serotonerge, noradrenerge und weitere Mechanismen spielen ebenfalls eine Rolle.',
  },

  // ── Hyperprolactinemia ─────────────────────────────────────
  {
    id: 'hyperprolactinemia',
    name: 'Hyperprolaktinämie',
    shortName: 'Hyperprolakt.',
    description:
      'Erhöhte Prolaktinspiegel durch aufgehobene dopaminerge Hemmung im tuberoinfundibulären System; häufig als Nebenwirkung von D2-Antagonisten.',
    summary: 'Tuberoinfundibuläre D2-Blockade hebt Prolaktinhemmung auf → Hyperprolaktinämie',
    tags: ['prolaktin', 'tuberoinfundibulär', 'endokrin', 'antipsychotikum', 'nebenwirkung'],
    modelStatus: 'established',
    evidenceLevel: 'textbook',
    confidence: 'high',
    relatedIds: ['eps', 'psychosis'],
    neurotransmitterIds: ['dopamine'],
    pathwayDysfunctions: [
      {
        pathwayId: 'tuberoinfundibular',
        direction: 'underactive',
        description: 'Aufgehobene dopaminerge Hemmung → Prolaktinanstieg',
      },
    ],
    highlightRegionIds: ['hypothalamus_arcuate', 'pituitary_anterior'],
    highlightPathwayIds: ['tuberoinfundibular'],
    symptomIds: ['galactorrhea', 'sexual_dysfunction', 'cycle_disorder'],
    medicationPrincipleIds: ['D2_BLOCKADE', 'D2_PARTIAL_AGONISM'],
    bodySystems: ['endocrine', 'cns'],
  },
];

export const disordersById = Object.fromEntries(
  disorders.map((d) => [d.id, d])
) as Record<string, Disorder>;
