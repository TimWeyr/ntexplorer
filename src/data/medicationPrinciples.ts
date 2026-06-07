// ============================================================
// Neurotransmitter Atlas – Medication Principles Data
// ============================================================

import type { MedicationPrinciple } from '@/lib/types';

export const medicationPrinciples: MedicationPrinciple[] = [
  // ── D2_BLOCKADE ────────────────────────────────────────────
  {
    id: 'D2_BLOCKADE',
    name: 'D2-Blockade',
    shortName: 'D2-Blockade',
    description:
      'Kompetitive Antagonisten am D2-Rezeptor. Antipsychotische Wirkung über mesolimbische Dämpfung; Nebenwirkungen über nigrostriatale und tuberoinfundibuläre Blockade.',
    summary: 'D2-Antagonismus: antipsychotisch (mesolimbisch), EPS-Risiko (nigrostriatal), Prolaktin↑ (tuberoinfundibulär)',
    tags: ['d2', 'antipsychotisch', 'eps', 'prolaktin'],
    modelStatus: 'established',
    evidenceLevel: 'textbook',
    confidence: 'high',
    relatedIds: ['D2_PARTIAL_AGONISM', 'D2_5HT2A_ANTAGONISM'],
    mechanism: 'Kompetitiver D2-Rezeptor-Antagonismus',
    targetIds: ['d2'],
    neurotransmitterIds: ['dopamine'],
    pathwayEffects: [
      {
        pathwayId: 'mesolimbic',
        direction: 'decrease',
        primaryEffect: 'Positivsymptome ↓ – antipsychotische Hauptwirkung',
        visualMarker: 'blocked',
      },
      {
        pathwayId: 'nigrostriatal',
        direction: 'decrease',
        primaryEffect: 'EPS-Risiko ↑: Parkinsonoid, Akathisie, Dystonie, Spätdyskinesie',
        sideEffectRisk: 'Extrapyramidale Symptome',
        visualMarker: 'blocked',
      },
      {
        pathwayId: 'tuberoinfundibular',
        direction: 'decrease',
        primaryEffect: 'Prolaktin ↑ → Hyperprolaktinämie, Galaktorrhoe, Zyklusstörungen',
        sideEffectRisk: 'Hyperprolaktinämie',
        visualMarker: 'blocked',
      },
      {
        pathwayId: 'mesocortical',
        direction: 'modulate',
        primaryEffect: 'Kognitive/negative Symptome nicht primär verbessert; mögliche Dämpfung',
        sideEffectRisk: 'Verschlechterung von Negativsymptomen möglich',
        visualMarker: 'blocked',
      },
    ],
    exampleMedications: ['Haloperidol', 'Fluphenazin', 'Melperon'],
    risks: [
      'Extrapyramidale Symptome (EPS)',
      'Tardive Dyskinesie bei Langzeittherapie',
      'Hyperprolaktinämie',
      'Malignes neuroleptisches Syndrom (selten)',
    ],
    clinicalUse: ['Psychose', 'Schizophrenie (Positivsymptome)', 'akute Manie', 'Erregungszustände'],
    disorderIds: ['psychosis', 'eps', 'hyperprolactinemia'],
    visualSymbol: 'block',
  },

  // ── D2_5HT2A_ANTAGONISM ────────────────────────────────────
  {
    id: 'D2_5HT2A_ANTAGONISM',
    name: 'D2 + 5-HT2A-Antagonismus',
    shortName: 'Atypisches AP',
    description:
      'Kombination aus D2-Blockade und 5-HT2A-Antagonismus (bzw. -Inversion). Grundmechanismus vieler atypischer Antipsychotika. Der serotonerge Anteil moduliert EPS-Risiko und weitere Wirkprofile.',
    summary: 'Atypische Antipsychotika: D2-Blockade + serotonerge Modulation',
    tags: ['atypisch', 'antipsychotisch', 'd2', 'serotonin', '5ht2a'],
    modelStatus: 'simplified',
    evidenceLevel: 'textbook',
    confidence: 'medium',
    relatedIds: ['D2_BLOCKADE', 'D2_PARTIAL_AGONISM'],
    mechanism: 'D2-Antagonismus kombiniert mit 5-HT2A-Antagonismus/-Inversion',
    targetIds: ['d2'],
    neurotransmitterIds: ['dopamine'],
    pathwayEffects: [
      {
        pathwayId: 'mesolimbic',
        direction: 'decrease',
        primaryEffect: 'Positivsymptome ↓ – antipsychotische Wirkung',
        visualMarker: 'blocked',
      },
      {
        pathwayId: 'nigrostriatal',
        direction: 'modulate',
        primaryEffect: 'EPS-Risiko variabel; 5-HT2A-Komponente kann EPS-Risiko mindern',
        visualMarker: 'modulated',
      },
      {
        pathwayId: 'tuberoinfundibular',
        direction: 'modulate',
        primaryEffect: 'Prolaktineffekte substanzspezifisch; variabel je nach D2-Affinität',
        visualMarker: 'modulated',
      },
    ],
    exampleMedications: ['Risperidon', 'Olanzapin', 'Quetiapin', 'Clozapin'],
    risks: [
      'EPS-Risiko substanzspezifisch',
      'Metabolische Nebenwirkungen (Gewicht, Glukose)',
      'Sedierung',
      'QTc-Verlängerung bei einigen Substanzen',
    ],
    clinicalUse: ['Schizophrenie', 'Psychose', 'bipolare Störung'],
    disorderIds: ['psychosis', 'schizophrenia_negative_cognitive'],
    visualSymbol: 'block',
  },

  // ── D2_PARTIAL_AGONISM ─────────────────────────────────────
  {
    id: 'D2_PARTIAL_AGONISM',
    name: 'D2-Partialagonismus',
    shortName: 'D2-Partial',
    description:
      'Partialagonisten am D2-Rezeptor wirken als funktionelle Stabilisatoren: bei hoher dopaminerger Aktivität dämpfend, bei niedriger Aktivität nicht wie reine Antagonisten.',
    summary: 'D2-Stabilisator: dämpfend bei Überaktivität, nicht voll hemmend bei Unteraktivität',
    tags: ['d2', 'partialagonist', 'stabilisator', 'aripiprazol'],
    modelStatus: 'simplified',
    evidenceLevel: 'textbook',
    confidence: 'high',
    relatedIds: ['D2_BLOCKADE'],
    mechanism: 'Partieller D2-Agonismus – intrinsische Aktivität < voller Agonist, > reiner Antagonist',
    targetIds: ['d2', 'd3'],
    neurotransmitterIds: ['dopamine'],
    pathwayEffects: [
      {
        pathwayId: 'mesolimbic',
        direction: 'modulate',
        primaryEffect: 'Dämpfend bei hoher dopaminerger Aktivität → Positivsymptome ↓',
        visualMarker: 'partial',
      },
      {
        pathwayId: 'mesocortical',
        direction: 'modulate',
        primaryEffect: 'Weniger starke Unterdrückung als reine D2-Blockade; potenziell günstiger für kognitive Funktionen',
        visualMarker: 'partial',
      },
      {
        pathwayId: 'nigrostriatal',
        direction: 'modulate',
        primaryEffect: 'EPS-Risiko geringer als bei starken D2-Antagonisten',
        visualMarker: 'partial',
      },
      {
        pathwayId: 'tuberoinfundibular',
        direction: 'modulate',
        primaryEffect: 'Tendenziell geringeres Prolaktinproblem als starke D2-Antagonisten',
        visualMarker: 'partial',
      },
    ],
    exampleMedications: ['Aripiprazol', 'Brexpiprazol', 'Cariprazin'],
    risks: [
      'Aktivierung / Unruhe (besonders initial)',
      'Schlafprobleme',
      'Akathisie möglich',
    ],
    clinicalUse: ['Schizophrenie', 'bipolare Störung', 'Major Depression (Add-on)', 'Reizbarkeitssymptome'],
    disorderIds: ['psychosis', 'schizophrenia_negative_cognitive', 'hyperprolactinemia'],
    visualSymbol: 'partial',
  },

  // ── DOPAMINE_PRECURSOR ─────────────────────────────────────
  {
    id: 'DOPAMINE_PRECURSOR',
    name: 'Dopaminvorstufe (L-Dopa)',
    shortName: 'L-Dopa',
    description:
      'L-Dopa wird zu Dopamin umgewandelt und erhöht so die dopaminerge Verfügbarkeit; primär nigrostriatal wirksam bei Parkinson. Risiko: mesolimbische Aktivierung → psychotische Symptome.',
    summary: 'L-Dopa → Dopaminerhöhung: nigrostriatal ↑ (Parkinson), mesolimbisches Risiko',
    tags: ['parkinson', 'l-dopa', 'nigrostriatal', 'dopaminvorstufe'],
    modelStatus: 'established',
    evidenceLevel: 'guideline',
    confidence: 'high',
    relatedIds: ['DOPAMINE_AGONISM', 'MAO_B_INHIBITION', 'COMT_INHIBITION'],
    mechanism: 'Hydroxylierung von L-Dopa zu Dopamin durch Dopa-Decarboxylase; überwindet Blut-Hirn-Schranke',
    targetIds: [],
    neurotransmitterIds: ['dopamine'],
    pathwayEffects: [
      {
        pathwayId: 'nigrostriatal',
        direction: 'increase',
        primaryEffect: 'Dopaminsubstitution → Verbesserung von Motorik, Akinese, Rigor',
        visualMarker: 'increased',
      },
      {
        pathwayId: 'mesolimbic',
        direction: 'increase',
        primaryEffect: 'Unerwünschte mesolimbische Aktivierung → Risiko für Dyskinesien, psychotische Symptome',
        sideEffectRisk: 'Dyskinesien, Dopamin-Dysregulations-Syndrom, psychotische Symptome',
        visualMarker: 'increased',
      },
    ],
    exampleMedications: ['L-Dopa/Carbidopa (Sinemet)', 'L-Dopa/Benserazid (Madopar)'],
    risks: [
      'Dyskinesien (motorische Komplikation)',
      'On-/Off-Fluktuationen',
      'Psychotische Symptome',
      'Dopamin-Dysregulations-Syndrom',
    ],
    clinicalUse: ['Parkinson-Syndrom (idiopathisch)', 'Sekundäre Parkinson-Syndrome (ausgewählt)'],
    disorderIds: ['parkinson'],
    visualSymbol: 'activate',
  },

  // ── DOPAMINE_AGONISM ───────────────────────────────────────
  {
    id: 'DOPAMINE_AGONISM',
    name: 'Dopaminagonismus',
    shortName: 'DA-Agonist',
    description:
      'Direkte Rezeptoraktivierung durch D2/D3-präferenziell wirkende Agonisten. Parkinson-Therapie als Alternative oder Ergänzung zu L-Dopa.',
    summary: 'Direkte Dopaminrezeptor-Aktivierung; Parkinson-Therapie mit Risiken',
    tags: ['parkinson', 'dopaminagonist', 'd2', 'd3'],
    modelStatus: 'established',
    evidenceLevel: 'guideline',
    confidence: 'high',
    relatedIds: ['DOPAMINE_PRECURSOR', 'MAO_B_INHIBITION'],
    mechanism: 'Direkte Aktivierung von D2/D3-Rezeptoren (und teils D1)',
    targetIds: ['d2', 'd3'],
    neurotransmitterIds: ['dopamine'],
    pathwayEffects: [
      {
        pathwayId: 'nigrostriatal',
        direction: 'increase',
        primaryEffect: 'Motorische Verbesserung durch direkte Rezeptoraktivierung',
        visualMarker: 'increased',
      },
      {
        pathwayId: 'mesolimbic',
        direction: 'increase',
        primaryEffect: 'Mesolimbische Aktivierung → Impulskontrollstörungen, psychotische Symptome möglich',
        sideEffectRisk: 'Impulskontrollstörungen (Spielsucht, Hypersexualität, Kaufsucht), Psychose',
        visualMarker: 'increased',
      },
    ],
    exampleMedications: ['Pramipexol', 'Ropinirol', 'Rotigotin', 'Apomorphin'],
    risks: [
      'Impulskontrollstörungen',
      'Psychotische Symptome',
      'Schläfrigkeit / Schlafattacken',
      'Beinödeme',
    ],
    clinicalUse: ['Parkinson-Syndrom', 'Restless-Legs-Syndrom'],
    disorderIds: ['parkinson'],
    visualSymbol: 'activate',
  },

  // ── DAT_NET_INHIBITION ─────────────────────────────────────
  {
    id: 'DAT_NET_INHIBITION',
    name: 'DAT/NET-Wiederaufnahmehemmung',
    shortName: 'DAT/NET-Hemmer',
    description:
      'Hemmung des Dopamintransporters (DAT) und Noradrenalintransporters (NET) erhöht Katecholaminverfügbarkeit im synaptischen Spalt. Relevant bei ADHS und Depression.',
    summary: 'DAT/NET-Hemmung → erhöhte Dopamin/Noradrenalin-Verfügbarkeit; ADHS, Depression',
    tags: ['dat', 'net', 'adhs', 'depression', 'methylphenidat'],
    modelStatus: 'established',
    evidenceLevel: 'guideline',
    confidence: 'high',
    relatedIds: ['DOPAMINE_RELEASING_AGENT'],
    mechanism: 'Kompetitive Hemmung von DAT und NET → verlängerte Katecholaminwirkung',
    targetIds: [],
    neurotransmitterIds: ['dopamine'],
    pathwayEffects: [
      {
        pathwayId: 'mesocortical',
        direction: 'increase',
        primaryEffect: 'Erhöhte kortikale Dopamin/Noradrenalin-Verfügbarkeit → Aufmerksamkeit ↑, Impulskontrolle ↑',
        visualMarker: 'increased',
      },
      {
        pathwayId: 'mesolimbic',
        direction: 'increase',
        primaryEffect: 'Mesolimbische Aktivierung → Motivationssteigerung (therapeutisch); Suchtrisiko bei Missbrauch',
        sideEffectRisk: 'Missbrauchspotenzial, Appetitminderung, Schlafprobleme',
        visualMarker: 'increased',
      },
    ],
    exampleMedications: ['Methylphenidat', 'Bupropion (vorwiegend NET, etwas DAT)'],
    risks: [
      'Appetitminderung',
      'Schlafprobleme',
      'Herzfrequenz-/Blutdruckerhöhung',
      'Missbrauchspotenzial (Methylphenidat)',
    ],
    clinicalUse: ['ADHS', 'Depression (Bupropion)', 'Narkolepsie (Methylphenidat)'],
    disorderIds: ['adhd', 'depression_anhedonia'],
    visualSymbol: 'inhibit_reuptake',
  },

  // ── DOPAMINE_RELEASING_AGENT ───────────────────────────────
  {
    id: 'DOPAMINE_RELEASING_AGENT',
    name: 'Dopaminfreisetzungssteigerung',
    shortName: 'DA-Releasing',
    description:
      'Steigern die Freisetzung von Dopamin und Noradrenalin aus präsynaptischen Vesikeln (Reverse Transport). Stärkere Wirkung als reine Wiederaufnahmehemmer; höheres Suchtpotenzial.',
    summary: 'Verstärkte Katecholaminfreisetzung; ADHS, Sucht-Assoziation',
    tags: ['amphetamin', 'adhs', 'freisetzung', 'dat', 'sucht'],
    modelStatus: 'established',
    evidenceLevel: 'textbook',
    confidence: 'high',
    relatedIds: ['DAT_NET_INHIBITION'],
    mechanism: 'Reverser Dopamintransport (Release-Steigerung) + DAT/NET-Hemmung',
    targetIds: [],
    neurotransmitterIds: ['dopamine'],
    pathwayEffects: [
      {
        pathwayId: 'mesocortical',
        direction: 'increase',
        primaryEffect: 'Starke kortikale Aktivierung → Aufmerksamkeit ↑↑, Wachheit ↑',
        visualMarker: 'increased',
      },
      {
        pathwayId: 'mesolimbic',
        direction: 'increase',
        primaryEffect: 'Starke mesolimbische Aktivierung → Euphorie, Suchtpotenzial',
        sideEffectRisk: 'Suchtpotenzial, Schlafprobleme, Überstimulation, Psychose bei Missbrauch',
        visualMarker: 'increased',
      },
    ],
    exampleMedications: ['Amphetamin', 'Lisdexamfetamin', 'Dextroamphetamin'],
    risks: [
      'Hohes Suchtpotenzial (besonders bei Missbrauch)',
      'Schlafprobleme',
      'Kardiovaskuläre Risiken',
      'Psychotische Symptome bei Überdosierung',
      'Appetitminderung / Gewichtsverlust',
    ],
    clinicalUse: ['ADHS', 'Narkolepsie'],
    disorderIds: ['adhd', 'addiction'],
    visualSymbol: 'release',
  },

  // ── MAO_B_INHIBITION ───────────────────────────────────────
  {
    id: 'MAO_B_INHIBITION',
    name: 'MAO-B-Hemmung',
    shortName: 'MAO-B-Hemmer',
    description:
      'Hemmung der Monoaminoxidase B vermindert den Dopaminabbau und verlängert/verstärkt die Dopaminwirkung. Parkinson-Therapie, oft kombiniert mit L-Dopa.',
    summary: 'MAO-B-Hemmung → verminderter Dopaminabbau; Parkinson-Therapie',
    tags: ['parkinson', 'mao-b', 'abbau', 'selegilin'],
    modelStatus: 'established',
    evidenceLevel: 'guideline',
    confidence: 'high',
    relatedIds: ['COMT_INHIBITION', 'DOPAMINE_PRECURSOR'],
    mechanism: 'Irreversible oder reversible Hemmung der MAO-B → verminderter Dopaminabbau zu DOPAC',
    targetIds: [],
    neurotransmitterIds: ['dopamine'],
    pathwayEffects: [
      {
        pathwayId: 'nigrostriatal',
        direction: 'increase',
        primaryEffect: 'Verlangsamter Dopaminabbau → verstärkte und verlängerte nigrostriatale Wirkung',
        visualMarker: 'increased',
      },
    ],
    exampleMedications: ['Selegilin', 'Rasagilin', 'Safinamid'],
    risks: [
      'Interaktionen mit Serotonergika (serotonerges Syndrom bei MAO-A-Beteiligung)',
      'Insomnie (Selegilin – Amphetamin-Metabolit)',
      'Mögliche Verstärkung von L-Dopa-Nebenwirkungen',
    ],
    clinicalUse: ['Parkinson-Syndrom (Monotherapie früh oder Kombinationstherapie)'],
    disorderIds: ['parkinson'],
    visualSymbol: 'inhibit_enzyme',
  },

  // ── COMT_INHIBITION ────────────────────────────────────────
  {
    id: 'COMT_INHIBITION',
    name: 'COMT-Hemmung',
    shortName: 'COMT-Hemmer',
    description:
      'Hemmung der Catechol-O-Methyltransferase verlängert die Wirkdauer von L-Dopa und Dopamin durch verminderter peripherer und/oder zentraler Metabolisierung.',
    summary: 'COMT-Hemmung → verlängerte L-Dopa/Dopamin-Wirkdauer; Parkinson-Therapie',
    tags: ['parkinson', 'comt', 'abbau', 'entacapon', 'l-dopa'],
    modelStatus: 'established',
    evidenceLevel: 'guideline',
    confidence: 'high',
    relatedIds: ['MAO_B_INHIBITION', 'DOPAMINE_PRECURSOR'],
    mechanism: 'Hemmung der COMT → verminderter Abbau von Dopamin zu 3-Methoxytyramin / L-Dopa zu 3-O-Methyldopa',
    targetIds: [],
    neurotransmitterIds: ['dopamine'],
    pathwayEffects: [
      {
        pathwayId: 'nigrostriatal',
        direction: 'increase',
        primaryEffect: 'Verlängerte L-Dopa-Wirkung → stabilere motorische Kontrolle, Reduktion von Off-Phasen',
        visualMarker: 'increased',
      },
    ],
    exampleMedications: ['Entacapon', 'Opicapon', 'Tolcapon (zentral + peripher)'],
    risks: [
      'Verstärkung von L-Dopa-Nebenwirkungen (Dyskinesien)',
      'Gastrointestinale Probleme (Diarrhoe)',
      'Tolcapon: Lebertoxizität (seltener, Monitoring)',
    ],
    clinicalUse: ['Parkinson-Syndrom (als Kombinationstherapie mit L-Dopa)'],
    disorderIds: ['parkinson'],
    visualSymbol: 'inhibit_enzyme',
  },
];

export const medicationPrinciplesById = Object.fromEntries(
  medicationPrinciples.map((m) => [m.id, m])
) as Record<string, MedicationPrinciple>;
