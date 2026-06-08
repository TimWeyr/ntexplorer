// ============================================================
// Neurotransmitter Atlas – Pathway Data
// SVG paths are drawn within the brain silhouette coordinate system
// ============================================================

import type { Pathway } from '@/lib/types';

export const pathways: Pathway[] = [
  // ── Mesolimbic ─────────────────────────────────────────────
  {
    id: 'mesolimbic',
    name: 'Mesolimbische Bahn',
    shortName: 'Mesolimbisch',
    description:
      'Verläuft vom ventralen Tegmentum (VTA) zum Nucleus accumbens, zur Amygdala und zum Hippocampus. Klassische Belohnungsbahn.',
    summary: 'VTA → Nucleus accumbens / Amygdala / Hippocampus – Belohnung, Salienz, Verstärkungslernen',
    tags: ['belohnung', 'salienz', 'motivation', 'sucht', 'psychose'],
    modelStatus: 'teaching_model',
    evidenceLevel: 'textbook',
    confidence: 'high',
    relatedIds: ['mesocortical', 'nigrostriatal', 'tuberoinfundibular'],
    neurotransmitterId: 'dopamine',
    originRegionIds: ['vta'],
    targetRegionIds: ['nucleus_accumbens', 'amygdala', 'hippocampus'],
    svgPath: {
      d: 'M 342 262 C 304 250 265 240 185 210',
      labelX: 266,
      labelY: 228,
    },
    color: '#F5A623',
    colorActive: '#FFD166',
    functions: [
      'Motivation',
      'Verstärkungslernen',
      'Salienz',
      'Neuheitsreaktion',
      'Annäherungsverhalten',
      'Belohnungserwartung',
    ],
    overactivity: {
      direction: 'increase',
      description: 'Psychose/Positivsymptomatik, Salienzfehlzuweisung, cue-getriebene Motivation',
      symptomIds: ['delusion', 'hallucination', 'salience_misattribution', 'formal_thought_disorder'],
      disorderIds: ['psychosis', 'addiction'],
    },
    underactivity: {
      direction: 'decrease',
      description: 'Anhedonie, Motivationsverlust, reduzierte Verstärkung',
      symptomIds: ['anhedonia', 'avolition', 'reduced_motivation'],
      disorderIds: ['depression_anhedonia', 'schizophrenia_negative_cognitive'],
    },
    disorderIds: ['psychosis', 'addiction', 'adhd', 'depression_anhedonia'],
    medicationPrincipleIds: ['D2_BLOCKADE', 'D2_PARTIAL_AGONISM', 'DAT_NET_INHIBITION', 'DOPAMINE_RELEASING_AGENT'],
    memorySentence: '„Mesolimbisch macht Reize wichtig – zu wenig: nichts zieht; zu viel: alles meint mich."',
  },

  // ── Mesocortical ───────────────────────────────────────────
  {
    id: 'mesocortical',
    name: 'Mesokortikale Bahn',
    shortName: 'Mesokortikal',
    description:
      'Verläuft vom VTA zum präfrontalen Cortex, ACC und weiteren kortikalen Zielstrukturen. Wesentlich für Exekutivfunktionen.',
    summary: 'VTA → PFC / ACC – Exekutivfunktionen, Arbeitsgedächtnis, kognitive Kontrolle',
    tags: ['kognition', 'planung', 'exekutiv', 'negativsymptome', 'adhs'],
    modelStatus: 'teaching_model',
    evidenceLevel: 'textbook',
    confidence: 'high',
    relatedIds: ['mesolimbic', 'nigrostriatal', 'tuberoinfundibular'],
    neurotransmitterId: 'dopamine',
    originRegionIds: ['vta'],
    targetRegionIds: ['pfc', 'acc'],
    svgPath: {
      d: 'M 342 262 C 284 218 218 160 168 108',
      labelX: 248,
      labelY: 178,
    },
    color: '#00B4D8',
    colorActive: '#90E0EF',
    functions: [
      'Exekutivfunktionen',
      'Planung',
      'Arbeitsgedächtnis',
      'Aufmerksamkeit',
      'Impulskontrolle',
      'top-down-Regulation',
    ],
    overactivity: {
      direction: 'increase',
      description: 'Mögliche Überfokussierung, Stress-/Kontrollspannung (vorsichtig formuliert)',
      symptomIds: [],
      disorderIds: [],
    },
    underactivity: {
      direction: 'decrease',
      description: 'Negativsymptome, kognitive Defizite, Aufmerksamkeitsstörungen, Antriebsarmut',
      symptomIds: [
        'attention_disorder',
        'working_memory_deficit',
        'affect_flattening',
        'apathy',
        'alogia',
        'anhedonia',
      ],
      disorderIds: ['adhd', 'schizophrenia_negative_cognitive', 'depression_anhedonia'],
    },
    disorderIds: ['adhd', 'schizophrenia_negative_cognitive', 'depression_anhedonia'],
    medicationPrincipleIds: ['DAT_NET_INHIBITION', 'D2_PARTIAL_AGONISM', 'DOPAMINE_RELEASING_AGENT'],
    memorySentence: '„Mesokortikal ist Dopamin als Planungs- und Steuerungssaft relevant."',
  },

  // ── Nigrostriatal ──────────────────────────────────────────
  {
    id: 'nigrostriatal',
    name: 'Nigrostriatale Bahn',
    shortName: 'Nigrostriatal',
    description:
      'Verläuft von der Substantia nigra pars compacta zum dorsalen Striatum. Hauptbahn für motorische Kontrolle. Bei Parkinson degeneriert.',
    summary: 'SNpc → Dorsales Striatum – Motorik, Gewohnheitslernen, Aktionselektion',
    tags: ['motorik', 'parkinson', 'eps', 'basalganglien'],
    modelStatus: 'established',
    evidenceLevel: 'textbook',
    confidence: 'high',
    relatedIds: ['mesolimbic', 'mesocortical', 'tuberoinfundibular'],
    neurotransmitterId: 'dopamine',
    originRegionIds: ['snpc'],
    targetRegionIds: ['dorsal_striatum'],
    svgPath: {
      d: 'M 320 276 C 294 250 262 218 224 168',
      labelX: 270,
      labelY: 216,
    },
    color: '#38B000',
    colorActive: '#9EF01A',
    functions: ['Motorik', 'Aktionselektion', 'Feinabstimmung', 'Gewohnheitslernen', 'implizites Lernen'],
    overactivity: {
      direction: 'increase',
      description: 'Hyperkinesen, Dyskinesien bei übermäßiger dopaminerger Therapie',
      symptomIds: ['dyskinesia'],
      disorderIds: [],
    },
    underactivity: {
      direction: 'decrease',
      description: 'Parkinson-Symptomatik: Rigor, Tremor, Hypo-/Akinese, Bradykinese',
      symptomIds: ['rigidity', 'tremor', 'hypokinesia', 'akinesia', 'bradykinesia'],
      disorderIds: ['parkinson', 'eps'],
    },
    disorderIds: ['parkinson', 'eps'],
    medicationPrincipleIds: [
      'D2_BLOCKADE',
      'DOPAMINE_PRECURSOR',
      'DOPAMINE_AGONISM',
      'MAO_B_INHIBITION',
      'COMT_INHIBITION',
    ],
    memorySentence:
      '„Nigrostriatal ist die Bewegungswippe: zu wenig Dopamin macht starr, Blockade macht EPS."',
  },

  // ── Tuberoinfundibular ─────────────────────────────────────
  {
    id: 'tuberoinfundibular',
    name: 'Tuberoinfundibuläre Bahn',
    shortName: 'Tuberoinfundibulär',
    description:
      'Verläuft vom Nucleus arcuatus des Hypothalamus zur Hypophyse. Dopamin hemmt hier die Prolaktinfreisetzung.',
    summary: 'Hypothalamus (ARC) → HVL – Hemmung der Prolaktinfreisetzung',
    tags: ['endokrin', 'prolaktin', 'hyperprolaktinämie', 'antipsychotikum'],
    modelStatus: 'established',
    evidenceLevel: 'textbook',
    confidence: 'high',
    relatedIds: ['mesolimbic', 'mesocortical', 'nigrostriatal'],
    neurotransmitterId: 'dopamine',
    originRegionIds: ['hypothalamus_arcuate'],
    targetRegionIds: ['pituitary_anterior'],
    svgPath: {
      d: 'M 240 260 C 234 269, 229 278, 222 290',
      labelX: 208,
      labelY: 275,
    },
    color: '#C77DFF',
    colorActive: '#E0AAFF',
    functions: ['Hemmung der Prolaktinfreisetzung', 'endokrine Homöostase'],
    overactivity: {
      direction: 'increase',
      description: 'Niedrigeres Prolaktin (klinisch selten relevant als isoliertes Problem)',
      symptomIds: [],
      disorderIds: [],
    },
    underactivity: {
      direction: 'decrease',
      description:
        'Prolaktinanstieg → Hyperprolaktinämie, Galaktorrhoe, sexuelle Funktionsstörungen, Zyklusstörungen',
      symptomIds: ['galactorrhea', 'sexual_dysfunction', 'cycle_disorder'],
      disorderIds: ['hyperprolactinemia'],
    },
    disorderIds: ['hyperprolactinemia'],
    medicationPrincipleIds: ['D2_BLOCKADE', 'D2_PARTIAL_AGONISM'],
    memorySentence: '„Tuberoinfundibulär hält Dopamin Prolaktin an der Leine."',
  },

  // ── Incertohypothalamic (Erweiterungsbahn) ─────────────────
  {
    id: 'incertohypothalamic',
    name: 'Incertohypothalamische Bahn',
    shortName: 'Incertohypothalam.',
    description:
      'Hypothalamische Verbindungen der A13/A14-Zellgruppen. Relevant für Nahrungsverhalten, Sexualverhalten und reproduktive Steuerung.',
    summary: 'A13/A14 Hypothalamus → PVN/POA – Nahrung, Sexualverhalten, Reproduktion',
    tags: ['hypothalamus', 'sexualverhalten', 'nahrung', 'forschung'],
    modelStatus: 'research_model',
    evidenceLevel: 'review',
    confidence: 'medium',
    relatedIds: ['tuberoinfundibular'],
    neurotransmitterId: 'dopamine',
    originRegionIds: ['hypothalamus_arcuate'],
    targetRegionIds: ['hypothalamus_arcuate'],
    svgPath: {
      d: 'M 240 260 C 232 256 225 252 218 248',
      labelX: 205,
      labelY: 248,
    },
    color: '#FF9F1C',
    colorActive: '#FFBF69',
    functions: ['Nahrungsverhalten', 'sexuelles Verhalten', 'reproduktive Steuerung'],
    overactivity: {
      direction: 'increase',
      description: 'Forschungsmodell, klinisch unklar',
      symptomIds: [],
      disorderIds: [],
    },
    underactivity: {
      direction: 'decrease',
      description: 'Forschungsmodell, klinisch unklar',
      symptomIds: [],
      disorderIds: [],
    },
    disorderIds: [],
    medicationPrincipleIds: [],
    isExtensionPathway: true,
  },

  // ── Cerebellar dopaminergic (Forschungsmodell) ─────────────
  {
    id: 'cerebellar_dopaminergic',
    name: 'Zerebello-dopaminerge Schleifen',
    shortName: 'Zerebellar (DA)',
    description:
      'Moderne Forschungsperspektive: Dopaminerge Einflüsse auf cerebelläre Schleifen über VTA, SNpc und Nucleus retrorubralis.',
    summary: 'VTA/SNpc → Cerebellum – kognitive Koordination, Timing, Sequenzierung (Forschungsmodell)',
    tags: ['cerebellum', 'forschung', 'kognition', 'timing', 'adhs', 'autismus'],
    modelStatus: 'research_model',
    evidenceLevel: 'primary_research',
    confidence: 'low',
    relatedIds: ['nigrostriatal', 'mesocortical'],
    neurotransmitterId: 'dopamine',
    originRegionIds: ['vta', 'snpc'],
    targetRegionIds: ['cerebellum'],
    svgPath: {
      d: 'M 342 262 C 360 272 380 280 394 288',
      labelX: 368,
      labelY: 268,
    },
    color: '#06D6A0',
    colorActive: '#80FFDB',
    functions: ['kognitive Koordination', 'Sequenzierung', 'Timing', 'Sprachfluss', 'Verhaltensflexibilität'],
    overactivity: {
      direction: 'increase',
      description: 'Forschungsmodell, nicht hinreichend belegt',
      symptomIds: [],
      disorderIds: [],
    },
    underactivity: {
      direction: 'decrease',
      description: 'Forschungsmodell: Timing-Defizite, Sequenzierungsprobleme (z.B. ADHS)',
      symptomIds: [],
      disorderIds: ['adhd'],
    },
    disorderIds: ['adhd'],
    medicationPrincipleIds: [],
    isExtensionPathway: true,
  },
];

export const pathwaysById = Object.fromEntries(
  pathways.map((p) => [p.id, p])
) as Record<string, Pathway>;
