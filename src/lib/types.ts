// ============================================================
// Neurotransmitter Atlas – Core Type Definitions
// ============================================================

// ─── Evidence & Model Quality ───────────────────────────────

export type EvidenceLevel =
  | 'textbook'
  | 'review'
  | 'guideline'
  | 'primary_research'
  | 'clinical_teaching'
  | 'didactic_simplification';

export type ModelStatus =
  | 'established'
  | 'teaching_model'
  | 'simplified'
  | 'controversial'
  | 'research_model';

export type Confidence = 'high' | 'medium' | 'low';

export type EffectDirection =
  | 'increase'
  | 'decrease'
  | 'modulate'
  | 'block'
  | 'partial_agonism'
  | 'unknown';

// ─── Body / System Classification ───────────────────────────

export type BodySystem =
  | 'cns'
  | 'pns'
  | 'autonomic'
  | 'enteric'
  | 'endocrine'
  | 'immune'
  | 'sensory'
  | 'cranial_nerves'
  | 'vagus'
  | 'other';

// ─── Reference Notes ─────────────────────────────────────────

export interface ReferenceNote {
  text: string;
  url?: string;
  type?: EvidenceLevel;
}

// ─── Base Knowledge Element ──────────────────────────────────

export interface KnowledgeBase {
  id: string;
  name: string;
  shortName?: string;
  description: string;
  summary: string;
  tags: string[];
  modelStatus: ModelStatus;
  evidenceLevel: EvidenceLevel;
  confidence: Confidence;
  references?: ReferenceNote[];
  relatedIds: string[];
}

// ─── Neurotransmitter ────────────────────────────────────────

export type NeurotransmitterClass =
  | 'biogenic_amine'
  | 'catecholamine'
  | 'indolamine'
  | 'amino_acid'
  | 'peptide'
  | 'purine'
  | 'gas'
  | 'other';

export interface SynthesisStep {
  precursor: string;
  enzyme: string;
  product: string;
}

export interface Neurotransmitter extends KnowledgeBase {
  class: NeurotransmitterClass[];
  synonyms: string[];
  synthesis: SynthesisStep[];
  storageNotes: string;
  signalTermination: string[];
  metabolites: string[];
  receptorIds: string[];
  pathwayIds: string[];
  color: string; // CSS color for the NT in the UI
  colorAccent: string;
  functions: string[];
  bodySystems: BodySystem[];
  modelNote?: string;
  // Future: transporterIds, enzymeIds
}

// ─── Brain Region ─────────────────────────────────────────────

export interface SVGCoordinate {
  cx: number; // center x in the SVG coordinate system
  cy: number; // center y in the SVG coordinate system
  rx?: number; // optional ellipse rx
  ry?: number; // optional ellipse ry
  labelOffsetX?: number;
  labelOffsetY?: number;
}

export interface BrainRegion extends KnowledgeBase {
  abbreviation?: string;
  subregions?: string[];
  svgCoordinate: SVGCoordinate;
  functions: string[];
  bodySystems: BodySystem[];
  // Connectivity
  afferentPathwayIds: string[];
  efferentPathwayIds: string[];
  // Cross-NT support
  neurotransmitterIds: string[];
  disorderIds: string[];
  // Peripheral extension fields (for future versions)
  cranialNerveIds?: string[];
  isExtensionRegion?: boolean; // e.g. retina, olfactory bulb – available but not prominent in V1
}

// ─── Pathway ─────────────────────────────────────────────────

export interface PathwayEffect {
  direction: EffectDirection;
  description: string;
  symptomIds?: string[];
  disorderIds?: string[];
}

export interface SVGPathDefinition {
  d: string; // SVG path data
  labelX?: number;
  labelY?: number;
}

export interface Pathway extends KnowledgeBase {
  neurotransmitterId: string;
  originRegionIds: string[];
  targetRegionIds: string[];
  svgPath: SVGPathDefinition;
  color: string;
  colorActive: string;
  functions: string[];
  overactivity: PathwayEffect;
  underactivity: PathwayEffect;
  disorderIds: string[];
  medicationPrincipleIds: string[];
  memorySentence?: string;
  isExtensionPathway?: boolean;
}

// ─── Receptor ────────────────────────────────────────────────

export type ReceptorFamily = 'D1-like' | 'D2-like' | 'ionotropic' | 'metabotropic' | 'other';
export type SignalCoupling = 'Gs' | 'Gi/o' | 'Gq' | 'ion_channel' | 'other';

export interface Receptor extends KnowledgeBase {
  neurotransmitterId: string;
  family: ReceptorFamily;
  signalCoupling: SignalCoupling[];
  cAMPEffect: 'increase' | 'decrease' | 'none' | 'variable';
  isAutoreceptor: boolean;
  brainRegionIds: string[];
  functions: string[];
  clinicalRelevance?: string;
}

// ─── Disorder ────────────────────────────────────────────────

export interface PathwayDysfunction {
  pathwayId: string;
  direction: 'overactive' | 'underactive' | 'dysregulated';
  description: string;
}

export interface Disorder extends KnowledgeBase {
  neurotransmitterIds: string[]; // supports multi-NT in future
  pathwayDysfunctions: PathwayDysfunction[];
  highlightRegionIds: string[];
  highlightPathwayIds: string[];
  symptomIds: string[];
  medicationPrincipleIds: string[];
  bodySystems: BodySystem[];
  warningNote?: string;
  icdHint?: string;
}

// ─── Symptom ─────────────────────────────────────────────────

export interface Symptom extends KnowledgeBase {
  neurotransmitterIds: string[];
  pathwayIds: string[];
  brainRegionIds: string[];
  disorderIds: string[];
  domain:
    | 'positive_psychotic'
    | 'negative'
    | 'cognitive'
    | 'motor'
    | 'autonomic'
    | 'endocrine'
    | 'affective'
    | 'motivational'
    | 'other';
}

// ─── Medication Principle ────────────────────────────────────

export interface PathwayPrincipleEffect {
  pathwayId: string;
  direction: EffectDirection;
  primaryEffect: string;
  sideEffectRisk?: string;
  visualMarker?: 'blocked' | 'increased' | 'decreased' | 'modulated' | 'partial';
}

export interface MedicationPrinciple extends KnowledgeBase {
  mechanism: string;
  targetIds: string[]; // receptor / transporter / enzyme ids
  neurotransmitterIds: string[];
  pathwayEffects: PathwayPrincipleEffect[];
  exampleMedications: string[];
  risks: string[];
  clinicalUse: string[];
  disorderIds: string[];
  visualSymbol: 'block' | 'activate' | 'partial' | 'inhibit_reuptake' | 'release' | 'inhibit_enzyme';
}

// ─── Atlas State (Simulation) ────────────────────────────────

export interface HighlightInstruction {
  pathwayId: string;
  state: 'increased' | 'decreased' | 'blocked' | 'modulated' | 'normal';
  intensity?: 'mild' | 'moderate' | 'strong';
  note?: string;
}

export interface RegionHighlight {
  regionId: string;
  state: 'highlighted' | 'dimmed' | 'normal';
  note?: string;
}

export interface AtlasState extends KnowledgeBase {
  triggerType: 'disorder' | 'medication_principle' | 'manual';
  triggerId: string; // disorderId or medicationPrincipleId
  pathwayHighlights: HighlightInstruction[];
  regionHighlights: RegionHighlight[];
  displayedSymptomIds: string[];
  displayedEffects: string[];
  didacticNote?: string;
  disclaimer?: string;
}

// ─── Filter State ────────────────────────────────────────────

export interface FilterState {
  showPathways: boolean;
  showBrainRegions: boolean;
  showBrainDivisions: boolean;  // Anzeigeebenen: Groß-/Zwischen-/Kleinhirn, Hirnstamm
  showReceptors: boolean;
  showDisorders: boolean;
  showSymptoms: boolean;
  showMedicationPrinciples: boolean;
  showOveractivity: boolean;
  showUnderactivity: boolean;
  showModelStatus: boolean;
  showExtensionRegions: boolean;
}

// ─── App-Level State ─────────────────────────────────────────

export type ActiveMode = 'neurotransmitters' | 'disorders' | 'medicationPrinciples';

export interface AppState {
  activeMode: ActiveMode;
  activeNeurotransmitterId: string | null;
  activePathwayId: string | null;
  activeBrainRegionId: string | null;
  activeDisorderId: string | null;
  activeMedicationPrincipleId: string | null;
  activeAtlasStateId: string | null;
  filters: FilterState;
  favorites: string[];
  lastUpdated: number;
}

// ─── Functional Domain ───────────────────────────────────────

export interface FunctionalDomain {
  id: string;
  name: string;
  description: string;
  relatedRegionIds: string[];
  relatedPathwayIds: string[];
  relatedNeurotransmitterIds: string[];
}

// ─── Future Extension Types (stubs for V2+) ─────────────────

export interface Transporter extends KnowledgeBase {
  neurotransmitterId: string;
  type: 'reuptake' | 'vesicular' | 'other';
  inhibitorMechanismIds: string[];
}

export interface Enzyme extends KnowledgeBase {
  neurotransmitterId: string;
  role: 'synthesis' | 'degradation' | 'both';
  inhibitorMechanismIds: string[];
}
