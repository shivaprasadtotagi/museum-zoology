export type PreservationMethod =
  | 'Wet Preservation (Formalin)'
  | 'Wet Preservation (Ethanol)'
  | 'Dry Mount / Pinned'
  | 'Taxidermy Mount'
  | 'Whole Mount Microscope Slide'
  | 'Osteological / Skeletal Mount'
  | 'Dried Calcareous Test'
  | 'Shell / Dry Specimen';

export type ExhibitStyle =
  | 'wet-jar'
  | 'dry-pedestal'
  | 'entomology-case'
  | 'skeleton-stand'
  | 'microscope-slide';

export type ConservationStatus =
  | 'Least Concern (LC)'
  | 'Near Threatened (NT)'
  | 'Vulnerable (VU)'
  | 'Endangered (EN)'
  | 'Critically Endangered (CR)'
  | 'Data Deficient (DD)'
  | 'Not Evaluated (NE)'
  | 'Not recorded';

export type TaxonomicRankNote = 'Formal Phylum' | 'Traditional Teaching Grouping';

export interface TaxonomicClassification {
  kingdom: string;
  phylum: string;
  subphylum?: string;
  class: string;
  order: string;
  family: string;
  genus: string;
  species: string;
}

export interface SpecimenImage {
  src: string;
  alt: string;
  caption?: string;
  attribution: string;
  isIllustrative?: boolean;
}

export interface Specimen {
  id: string;
  slug: string;
  commonName: string;
  scientificName: string;
  categoryId: string;
  subcategoryId?: string;
  featured: boolean;
  displayStyle?: ExhibitStyle;
  magnification?: string;
  images: SpecimenImage[];
  taxonomy: TaxonomicClassification;
  description: string;
  identifyingCharacteristics: string[];
  habitat: string;
  distribution: string;
  feedingHabits: string;
  reproduction?: string;
  biologicalImportance: string;
  interestingFacts?: string[];
  preservationMethod: PreservationMethod;
  conservationStatus: ConservationStatus;
  collectionNotes: string;
  dateCatalogued: string;
  localityCollected: string;
  donorOrCollector: string;
  references?: string[];
  tags: string[];
  relatedIds: string[];
}

export interface Subcategory {
  id: string;
  slug: string;
  name: string;
  scientificName: string;
  rankLabel: string;
  description: string;
  image?: string;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  scientificName: string;
  rankNote: TaxonomicRankNote;
  shortDescription: string;
  description: string;
  image: string;
  imageAttribution: string;
  cabinetNumber: string;
  keyTraits: string[];
  subcategories?: Subcategory[];
}

export interface MuseumStats {
  totalSpecimens: number;
  totalCategories: number;
  featuredSpecimens: number;
  collectionGroups: number;
}
