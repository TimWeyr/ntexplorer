// ============================================================
// Neurotransmitter Atlas – Constants & Design Tokens
// ============================================================

export const NEUROTRANSMITTER_COLORS: Record<string, { primary: string; accent: string; glow: string }> = {
  dopamine: {
    primary: '#F5A623',
    accent: '#FFD166',
    glow: 'rgba(245, 166, 35, 0.4)',
  },
  serotonin: {
    primary: '#7BC67E',
    accent: '#B5EAD7',
    glow: 'rgba(123, 198, 126, 0.4)',
  },
  noradrenaline: {
    primary: '#4ECDC4',
    accent: '#A8E6E2',
    glow: 'rgba(78, 205, 196, 0.4)',
  },
  gaba: {
    primary: '#C77DFF',
    accent: '#E0AAFF',
    glow: 'rgba(199, 125, 255, 0.4)',
  },
  glutamate: {
    primary: '#FF6B6B',
    accent: '#FFB3B3',
    glow: 'rgba(255, 107, 107, 0.4)',
  },
  acetylcholine: {
    primary: '#4FC3F7',
    accent: '#B3E5FC',
    glow: 'rgba(79, 195, 247, 0.4)',
  },
};

export const PATHWAY_COLORS: Record<string, { normal: string; active: string; dim: string }> = {
  mesolimbic: {
    normal: '#F5A623',
    active: '#FFD166',
    dim: 'rgba(245, 166, 35, 0.2)',
  },
  mesocortical: {
    normal: '#00B4D8',
    active: '#90E0EF',
    dim: 'rgba(0, 180, 216, 0.2)',
  },
  nigrostriatal: {
    normal: '#38B000',
    active: '#9EF01A',
    dim: 'rgba(56, 176, 0, 0.2)',
  },
  tuberoinfundibular: {
    normal: '#C77DFF',
    active: '#E0AAFF',
    dim: 'rgba(199, 125, 255, 0.2)',
  },
  incertohypothalamic: {
    normal: '#FF9F1C',
    active: '#FFBF69',
    dim: 'rgba(255, 159, 28, 0.2)',
  },
  cerebellar_dopaminergic: {
    normal: '#06D6A0',
    active: '#80FFDB',
    dim: 'rgba(6, 214, 160, 0.2)',
  },
};

export const STATE_COLORS = {
  increased: '#FFD166',
  decreased: '#4895EF',
  blocked: '#E63946',
  modulated: '#7209B7',
  partial: '#9B5DE5',
  normal: '#6B7280',
};

export const LAYER_NAMES = {
  pathways: 'Bahnen',
  brainRegions: 'Hirnareale (Dopamin)',
  brainDivisions: 'Hirnabschnitte',
  receptors: 'Rezeptoren',
  disorders: 'Störungen',
  symptoms: 'Symptome',
  medicationPrinciples: 'Wirkprinzipien',
  overactivity: 'Überfunktion',
  underactivity: 'Unterfunktion',
  modelStatus: 'Modellstatus',
  extensionRegions: 'Erweiterungsareale',
} as const;

export const MODEL_STATUS_LABELS: Record<string, string> = {
  established: 'Etabliert',
  teaching_model: 'Lehrmodell',
  simplified: 'Vereinfacht',
  controversial: 'Kontrovers',
  research_model: 'Forschungsmodell',
};

export const EVIDENCE_LEVEL_LABELS: Record<string, string> = {
  textbook: 'Lehrbuch',
  review: 'Review',
  guideline: 'Leitlinie',
  primary_research: 'Primärforschung',
  clinical_teaching: 'Klinische Lehre',
  didactic_simplification: 'Didaktische Vereinfachung',
};

export const CONFIDENCE_LABELS: Record<string, string> = {
  high: 'Hoch',
  medium: 'Mittel',
  low: 'Niedrig',
};

export const DEFAULT_FILTERS = {
  showPathways: true,
  showBrainRegions: true,
  showBrainDivisions: false,
  showReceptors: false,
  showDisorders: false,
  showSymptoms: false,
  showMedicationPrinciples: false,
  showOveractivity: true,
  showUnderactivity: true,
  showModelStatus: true,
  showExtensionRegions: false,
};

export const LOCAL_STORAGE_KEY = 'neurotransmitter-atlas-state';

export const SVG_VIEWBOX = {
  width: 560,
  height: 400,
  minX: 0,
  minY: 0,
};

export const APP_NAME = 'Neurotransmitter-Atlas';
export const APP_VERSION = '1.0.0';

export const DISCLAIMER_TEXT =
  'Diese App zeigt vereinfachte Lehrmodelle. Sie ersetzt keine klinische Diagnostik, sondern hilft, psychopharmakologische Wirklogiken räumlich und funktional zu verstehen.';
