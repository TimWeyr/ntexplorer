// ============================================================
// Neurotransmitter Atlas – Neurotransmitters Data
// ============================================================

import type { Neurotransmitter } from '@/lib/types';

export const neurotransmitters: Neurotransmitter[] = [
  {
    id: 'dopamine',
    name: 'Dopamin',
    shortName: 'DA',
    description:
      'Dopamin ist ein biogenes Amin der Catecholamin-Klasse. Es wirkt als Neurotransmitter und Neuromodulator und spielt in verschiedenen Hirnbahnen grundlegend unterschiedliche Rollen – von Motivation und Belohnung über Motorik bis hin zur endokrinen Regulation.',
    summary:
      'Catecholamin-Neurotransmitter mit zentralen Rollen in Motivation, Motorik, Kognition und Endokrinologie',
    tags: ['catecholamin', 'motivation', 'belohnung', 'motorik', 'dopamin'],
    modelStatus: 'established',
    evidenceLevel: 'textbook',
    confidence: 'high',
    relatedIds: ['serotonin', 'noradrenaline'],
    class: ['biogenic_amine', 'catecholamine'],
    synonyms: ['DA', '3,4-Dihydroxyphenethylamin', 'Hydroxytyramin'],
    synthesis: [
      {
        precursor: 'Tyrosin',
        enzyme: 'Tyrosinhydroxylase (TH)',
        product: 'L-DOPA',
      },
      {
        precursor: 'L-DOPA',
        enzyme: 'Aromatische L-Aminosäure-Decarboxylase (AADC / Dopa-Decarboxylase)',
        product: 'Dopamin',
      },
    ],
    storageNotes:
      'Zytoplasmatische Synthese → vesikuläre Speicherung über VMAT2 → calciumabhängige Freisetzung bei Depolarisation',
    signalTermination: [
      'Wiederaufnahme über DAT (Dopamintransporter)',
      'Wiederverpackung in Vesikel über VMAT2',
      'Abbau durch MAO-B → DOPAC',
      'Abbau durch COMT → 3-Methoxytyramin',
      'Sequenzieller Abbau → HVA (Homovanillinsäure)',
    ],
    metabolites: ['DOPAC (3,4-Dihydroxyphenylessigsäure)', 'HVA (Homovanillinsäure)', '3-Methoxytyramin'],
    receptorIds: ['d1', 'd5', 'd2', 'd3', 'd4'],
    pathwayIds: [
      'mesolimbic',
      'mesocortical',
      'nigrostriatal',
      'tuberoinfundibular',
      'incertohypothalamic',
      'cerebellar_dopaminergic',
    ],
    color: '#F5A623',
    colorAccent: '#FFD166',
    functions: [
      'Motivation',
      'Salienz und Bedeutungszuweisung',
      'Verstärkungslernen',
      'Belohnungserwartung und -aufschub',
      'Handlungsinitiierung',
      'Handlungsauswahl',
      'Motorik und Feinabstimmung',
      'Exekutivfunktionen',
      'Arbeitsgedächtnis',
      'Prolaktinhemmung (tuberoinfundibulär)',
      'Stressverarbeitung',
      'Rhythmik und zirkadiane Modulation',
      'Sucht und Craving',
      'funktionelle Konnektivität',
    ],
    bodySystems: ['cns', 'endocrine'],
    modelNote:
      'Klassische Lehrmodelle trennen mesolimbisch, mesokortikal, nigrostriatal und tuberoinfundibulär. Diese Trennung ist didaktisch hilfreich, aber neurobiologisch nicht absolut – die Bahnen überschneiden sich anatomisch und funktionell.',
  },
  // Future neurotransmitters can be added here:
  // { id: 'serotonin', ... },
  // { id: 'noradrenaline', ... },
  // { id: 'gaba', ... },
  // { id: 'glutamate', ... },
];

export const neurotransmittersById = Object.fromEntries(
  neurotransmitters.map((n) => [n.id, n])
) as Record<string, Neurotransmitter>;
