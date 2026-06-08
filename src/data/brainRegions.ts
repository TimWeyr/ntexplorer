// ============================================================
// Neurotransmitter Atlas – Brain Regions Data
//
// SVG-Koordinatensystem: ViewBox 0 0 560 400
// Ansicht: Mediale Sagittalansicht (linke Hemisphäre)
//
// Großhirn:     x 78–430, y 18–298
// Corpus Call.: x 152–368, y 90–202
// Thalamus:     cx 290, cy 232 (Oval rx=70, ry=43)
// Kleinhirn:    x 314–468, y 234–340
// Hirnstamm:    x 298–382, y 252–374
//
// Strukturpositionen orientieren sich an der tatsächlichen
// neuroanatomischen Lage in der medialen Sagittalansicht.
// ============================================================

import type { BrainRegion } from '@/lib/types';

export const brainRegions: BrainRegion[] = [
  // ── VTA ────────────────────────────────────────────────────
  // Ventrales Tegmentum: Mittelhirn, dorsal des Hirnstamms
  // In der Sagittalansicht: am oberen Rand des Hirnstamms
  {
    id: 'vta',
    name: 'Ventrales Tegmentum',
    shortName: 'VTA',
    abbreviation: 'VTA',
    description:
      'Das ventrale tegmentale Areal ist der Ursprung mesolimbischer und mesokortikaler dopaminerger Projektionen.',
    summary: 'Ursprung des mesolimbischen und mesokortikalen dopaminergen Systems',
    tags: ['dopamin', 'origin', 'motivation', 'reward'],
    modelStatus: 'established',
    evidenceLevel: 'textbook',
    confidence: 'high',
    relatedIds: ['snpc', 'nucleus_accumbens', 'pfc', 'amygdala', 'hippocampus'],
    svgCoordinate: {
      cx: 342,
      cy: 262,
      rx: 16,
      ry: 11,
      labelOffsetX: 26,
      labelOffsetY: 0,
    },
    functions: ['Motivation', 'Salienz', 'Verstärkungslernen', 'emotionale Modulation', 'kognitive Modulation'],
    bodySystems: ['cns'],
    afferentPathwayIds: [],
    efferentPathwayIds: ['mesolimbic', 'mesocortical', 'cerebellar_dopaminergic'],
    neurotransmitterIds: ['dopamine'],
    disorderIds: ['psychosis', 'addiction', 'depression_anhedonia', 'adhd'],
  },

  // ── SNpc ───────────────────────────────────────────────────
  // Substantia nigra: direkt inferior/lateral zum VTA im Mittelhirn
  {
    id: 'snpc',
    name: 'Substantia nigra pars compacta',
    shortName: 'SNpc',
    abbreviation: 'SNpc',
    description: 'Wichtigstes nigrostriatales Ursprungsgebiet; Dopaminverlust führt zu Parkinson-Symptomatik.',
    summary: 'Ursprung des nigrostriatalen dopaminergen Systems',
    tags: ['dopamin', 'motorik', 'parkinson', 'nigrostriatal'],
    modelStatus: 'established',
    evidenceLevel: 'textbook',
    confidence: 'high',
    relatedIds: ['dorsal_striatum', 'vta'],
    svgCoordinate: {
      cx: 320,
      cy: 276,
      rx: 16,
      ry: 11,
      labelOffsetX: -28,
      labelOffsetY: 0,
    },
    functions: ['Motorik', 'Bewegungsauswahl', 'Feinabstimmung', 'Gewohnheitslernen'],
    bodySystems: ['cns'],
    afferentPathwayIds: [],
    efferentPathwayIds: ['nigrostriatal'],
    neurotransmitterIds: ['dopamine'],
    disorderIds: ['parkinson', 'eps'],
  },

  // ── Nucleus accumbens ───────────────────────────────────────
  // Basales Vorderhirn, unterhalb des Corpus Callosum-Knies
  {
    id: 'nucleus_accumbens',
    name: 'Nucleus accumbens',
    shortName: 'NAc',
    abbreviation: 'NAc',
    description:
      'Zentrales Ziel des mesolimbischen Systems. Schlüsselregion für Belohnung, Motivation und Sucht.',
    summary: 'Zentrales Belohnungs- und Motivationsareal des mesolimbischen Systems',
    tags: ['belohnung', 'sucht', 'motivation', 'dopamin'],
    modelStatus: 'established',
    evidenceLevel: 'textbook',
    confidence: 'high',
    relatedIds: ['vta', 'pfc', 'amygdala', 'hippocampus'],
    svgCoordinate: {
      cx: 185,
      cy: 210,
      rx: 18,
      ry: 12,
      labelOffsetX: -10,
      labelOffsetY: 22,
    },
    functions: ['Motivation', 'Belohnung', 'Salienz', 'Annäherungsverhalten', 'Craving', 'Sucht'],
    bodySystems: ['cns'],
    afferentPathwayIds: ['mesolimbic'],
    efferentPathwayIds: [],
    neurotransmitterIds: ['dopamine'],
    disorderIds: ['psychosis', 'addiction', 'depression_anhedonia'],
  },

  // ── Dorsales Striatum ───────────────────────────────────────
  // Zentral, etwa auf Höhe des Corpus Callosum, lateral davon
  {
    id: 'dorsal_striatum',
    name: 'Dorsales Striatum',
    shortName: 'Striatum',
    description:
      'Hauptziel des nigrostriatalen Systems. Umfasst Nucleus caudatus und Putamen.',
    summary: 'Motorisches Hauptziel des nigrostriatalen dopaminergen Systems',
    tags: ['motorik', 'basalganglien', 'nigrostriatal', 'gewohnheitslernen'],
    modelStatus: 'established',
    evidenceLevel: 'textbook',
    confidence: 'high',
    relatedIds: ['snpc', 'vta', 'pfc'],
    svgCoordinate: {
      cx: 224,
      cy: 168,
      rx: 30,
      ry: 18,
      labelOffsetX: 8,
      labelOffsetY: -25,
    },
    subregions: ['Nucleus caudatus', 'Putamen'],
    functions: ['Motorik', 'Gewohnheitslernen', 'Handlungsauswahl'],
    bodySystems: ['cns'],
    afferentPathwayIds: ['nigrostriatal'],
    efferentPathwayIds: [],
    neurotransmitterIds: ['dopamine'],
    disorderIds: ['parkinson', 'eps', 'adhd'],
  },

  // ── PFC ────────────────────────────────────────────────────
  // Präfrontaler Kortex: oberer linker Frontallappen (anterior-superior)
  {
    id: 'pfc',
    name: 'Präfrontaler Cortex',
    shortName: 'PFC',
    abbreviation: 'PFC',
    description:
      'Ziel mesokortikaler Projektionen. Umfasst dlPFC, mPFC, OFC.',
    summary: 'Zentraler Kortex für Planung, Arbeitsgedächtnis und Exekutivfunktionen',
    tags: ['kognition', 'planung', 'exekutiv', 'mesokortical'],
    modelStatus: 'established',
    evidenceLevel: 'textbook',
    confidence: 'high',
    relatedIds: ['vta', 'acc', 'nucleus_accumbens', 'dorsal_striatum'],
    svgCoordinate: {
      cx: 110,
      cy: 148,
      rx: 34,
      ry: 22,
      labelOffsetX: 0,
      labelOffsetY: -28,
    },
    subregions: ['dlPFC', 'mPFC', 'orbitofrontaler Cortex (OFC)'],
    functions: ['Planung', 'Arbeitsgedächtnis', 'Aufmerksamkeit', 'Verhaltensinhibition', 'Zielsteuerung'],
    bodySystems: ['cns'],
    afferentPathwayIds: ['mesocortical'],
    efferentPathwayIds: [],
    neurotransmitterIds: ['dopamine'],
    disorderIds: ['adhd', 'schizophrenia_negative_cognitive', 'depression_anhedonia'],
  },

  // ── ACC ────────────────────────────────────────────────────
  // Anteriorer cingulärer Kortex: entlang des Sulcus cinguli, oberhalb CC-Knie
  {
    id: 'acc',
    name: 'Anteriorer cingulärer Cortex',
    shortName: 'ACC',
    abbreviation: 'ACC',
    description:
      'Mediofrontale Struktur; zentral für Konfliktmonitoring, Motivation und kognitive Kontrolle.',
    summary: 'Konfliktmonitoring, Motivation und kognitive Kontrolle',
    tags: ['kognition', 'motivation', 'fehlerverarbeitung', 'mesokortical'],
    modelStatus: 'established',
    evidenceLevel: 'textbook',
    confidence: 'high',
    relatedIds: ['pfc', 'vta', 'nucleus_accumbens'],
    svgCoordinate: {
      cx: 168,
      cy: 108,
      rx: 24,
      ry: 16,
      labelOffsetX: 14,
      labelOffsetY: -22,
    },
    functions: ['Konfliktmonitoring', 'Motivation', 'Fehlerverarbeitung', 'kognitive Kontrolle'],
    bodySystems: ['cns'],
    afferentPathwayIds: ['mesocortical'],
    efferentPathwayIds: [],
    neurotransmitterIds: ['dopamine'],
    disorderIds: ['adhd', 'depression_anhedonia'],
  },

  // ── Amygdala ───────────────────────────────────────────────
  // Medialer Temporallappen, inferior zum Striatum
  {
    id: 'amygdala',
    name: 'Amygdala',
    shortName: 'Amy',
    description:
      'Temporale Struktur; zentral für emotionale Bewertung, Bedrohungs- und Salienzverarbeitung.',
    summary: 'Emotionale Bewertung und Salienzverarbeitung',
    tags: ['emotion', 'bedrohung', 'salienz', 'mesolimbisch'],
    modelStatus: 'established',
    evidenceLevel: 'textbook',
    confidence: 'high',
    relatedIds: ['vta', 'nucleus_accumbens', 'hippocampus'],
    svgCoordinate: {
      cx: 248,
      cy: 238,
      rx: 18,
      ry: 12,
      labelOffsetX: 28,
      labelOffsetY: 0,
    },
    functions: ['emotionale Bewertung', 'Bedrohungsverarbeitung', 'Salienzverarbeitung', 'Furchtlernen'],
    bodySystems: ['cns'],
    afferentPathwayIds: ['mesolimbic'],
    efferentPathwayIds: [],
    neurotransmitterIds: ['dopamine'],
    disorderIds: ['psychosis', 'addiction'],
  },

  // ── Hippocampus ─────────────────────────────────────────────
  // Medialer Temporallappen, posterior zur Amygdala – charakteristisch elongiert
  {
    id: 'hippocampus',
    name: 'Hippocampus',
    shortName: 'Hipp',
    description:
      'Temporale mediale Struktur; zentral für Kontextgedächtnis und Einbettung motivationaler Reize.',
    summary: 'Kontextgedächtnis und motivationale Einbettung',
    tags: ['gedächtnis', 'kontext', 'mesolimbisch'],
    modelStatus: 'established',
    evidenceLevel: 'textbook',
    confidence: 'high',
    relatedIds: ['vta', 'amygdala', 'nucleus_accumbens'],
    svgCoordinate: {
      cx: 296,
      cy: 244,
      rx: 36,   // Sehr elongiert: Seepferd-Form des Hippocampus
      ry: 11,
      labelOffsetX: 0,
      labelOffsetY: 20,
    },
    functions: ['Kontext', 'deklaratives Gedächtnis', 'Einbettung motivationaler Reize'],
    bodySystems: ['cns'],
    afferentPathwayIds: ['mesolimbic'],
    efferentPathwayIds: [],
    neurotransmitterIds: ['dopamine'],
    disorderIds: ['psychosis', 'depression_anhedonia'],
  },

  // ── Hypothalamus (arcuate) ──────────────────────────────────
  // Zwischenhirn, inferior zum Thalamus – in der Sagittalansicht gut sichtbar
  {
    id: 'hypothalamus_arcuate',
    name: 'Hypothalamus / Nucleus arcuatus',
    shortName: 'Hyp',
    abbreviation: 'ARC',
    description:
      'Hypothalamisches Ursprungsgebiet des tuberoinfundibulären Systems. Kontrolliert über Dopamin die Prolaktinfreisetzung.',
    summary: 'Ursprung des tuberoinfundibulären dopaminergen Systems; Prolaktinhemmung',
    tags: ['dopamin', 'endokrin', 'prolaktin', 'tuberoinfundibulär'],
    modelStatus: 'established',
    evidenceLevel: 'textbook',
    confidence: 'high',
    relatedIds: ['pituitary_anterior'],
    svgCoordinate: {
      cx: 240,
      cy: 260,
      rx: 20,
      ry: 13,
      labelOffsetX: -34,
      labelOffsetY: 14,
    },
    functions: ['endokrine Regulation', 'Prolaktinhemmung', 'Nahrungsverhalten'],
    bodySystems: ['cns', 'endocrine'],
    afferentPathwayIds: [],
    efferentPathwayIds: ['tuberoinfundibular', 'incertohypothalamic'],
    neurotransmitterIds: ['dopamine'],
    disorderIds: ['hyperprolactinemia'],
  },

  // ── Hypophysenvorderlappen ──────────────────────────────────
  // Hängt via Infundibulum (Stiel) am Hypothalamus
  {
    id: 'pituitary_anterior',
    name: 'Hypophysenvorderlappen',
    shortName: 'HVL',
    abbreviation: 'AP',
    description:
      'Zielstruktur des tuberoinfundibulären Systems. Produziert Prolaktin, dessen Freisetzung durch Dopamin gehemmt wird.',
    summary: 'Prolaktinfreisetzung unter dopaminerger Kontrolle',
    tags: ['endokrin', 'prolaktin', 'tuberoinfundibulär'],
    modelStatus: 'established',
    evidenceLevel: 'textbook',
    confidence: 'high',
    relatedIds: ['hypothalamus_arcuate'],
    svgCoordinate: {
      cx: 222,
      cy: 290,
      rx: 13,
      ry: 9,
      labelOffsetX: -26,
      labelOffsetY: 16,
    },
    functions: ['Prolaktinfreisetzung', 'Hormonproduktion'],
    bodySystems: ['endocrine'],
    afferentPathwayIds: ['tuberoinfundibular'],
    efferentPathwayIds: [],
    neurotransmitterIds: ['dopamine'],
    disorderIds: ['hyperprolactinemia'],
  },

  // ── Cerebellum ──────────────────────────────────────────────
  // Posterior-inferior, charakteristische Faltung
  {
    id: 'cerebellum',
    name: 'Cerebellum',
    shortName: 'Cb',
    description:
      'Posteriore Struktur; klassisch für Motorik, Timing, kognitive Koordination und Sequenzierung.',
    summary: 'Motorik, Timing, kognitive Koordination',
    tags: ['motorik', 'timing', 'kognition', 'forschung'],
    modelStatus: 'research_model',
    evidenceLevel: 'review',
    confidence: 'medium',
    relatedIds: ['vta', 'snpc', 'dorsal_striatum'],
    svgCoordinate: {
      cx: 394,
      cy: 288,
      rx: 30,
      ry: 20,
      labelOffsetX: 0,
      labelOffsetY: 28,
    },
    functions: ['Motorik', 'Timing', 'kognitive Koordination', 'Sequenzierung'],
    bodySystems: ['cns'],
    afferentPathwayIds: ['cerebellar_dopaminergic'],
    efferentPathwayIds: [],
    neurotransmitterIds: ['dopamine'],
    disorderIds: ['adhd'],
    isExtensionRegion: false,
  },

  // ── Retina (Erweiterungsareal) ──────────────────────────────
  {
    id: 'retina',
    name: 'Retina',
    shortName: 'Ret',
    description: 'Dopaminerge amakrinen Zellen in der Retina; Lichtadaptation und circadiane Kopplung.',
    summary: 'Lokale dopaminerge Modulation in der Retina',
    tags: ['dopamin', 'visuell', 'circadian'],
    modelStatus: 'established',
    evidenceLevel: 'primary_research',
    confidence: 'medium',
    relatedIds: [],
    svgCoordinate: { cx: 84, cy: 188, rx: 10, ry: 8, labelOffsetX: -18, labelOffsetY: 0 },
    functions: ['Lichtadaptation', 'circadiane Kopplung'],
    bodySystems: ['sensory'],
    afferentPathwayIds: [],
    efferentPathwayIds: [],
    neurotransmitterIds: ['dopamine'],
    disorderIds: [],
    isExtensionRegion: true,
  },

  // ── Bulbus olfactorius (Erweiterungsareal) ──────────────────
  {
    id: 'olfactory_bulb',
    name: 'Bulbus olfactorius',
    shortName: 'OB',
    description: 'Lokale dopaminerge Interneurone; Modulation olfaktorischer Verarbeitung.',
    summary: 'Lokale dopaminerge Modulation des Riechsystems',
    tags: ['dopamin', 'olfaktorisch'],
    modelStatus: 'established',
    evidenceLevel: 'primary_research',
    confidence: 'medium',
    relatedIds: [],
    svgCoordinate: { cx: 78, cy: 212, rx: 10, ry: 8, labelOffsetX: -18, labelOffsetY: 0 },
    functions: ['Modulation olfaktorischer Verschaltung'],
    bodySystems: ['sensory', 'cns'],
    afferentPathwayIds: [],
    efferentPathwayIds: [],
    neurotransmitterIds: ['dopamine'],
    disorderIds: [],
    isExtensionRegion: true,
  },
];

export const brainRegionsById = Object.fromEntries(
  brainRegions.map((r) => [r.id, r])
) as Record<string, BrainRegion>;
