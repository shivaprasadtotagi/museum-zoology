import { Category, ExhibitStyle, MuseumStats, Specimen } from '../types/museum';

export function computeMuseumStats(
  specimens: Specimen[],
  categories: Category[]
): MuseumStats {
  const featuredSpecimens = specimens.filter((s) => s.featured).length;
  const totalSubcategories = categories.reduce(
    (sum, cat) => sum + (cat.subcategories?.length ?? 0),
    0
  );
  const collectionGroups = categories.length + totalSubcategories;

  return {
    totalSpecimens: specimens.length,
    totalCategories: categories.length,
    featuredSpecimens,
    collectionGroups,
  };
}

export function inferExhibitStyle(specimen: Specimen): ExhibitStyle {
  if (specimen.displayStyle) return specimen.displayStyle;
  const m = specimen.preservationMethod;
  if (m === 'Whole Mount Microscope Slide') return 'microscope-slide';
  if (m === 'Dry Mount / Pinned') return 'entomology-case';
  if (m === 'Osteological / Skeletal Mount') return 'skeleton-stand';
  if (m === 'Wet Preservation (Formalin)' || m === 'Wet Preservation (Ethanol)') {
    return 'wet-jar';
  }
  return 'dry-pedestal';
}

export function getSpecimenCountForCategory(
  specimens: Specimen[],
  categoryId: string
): number {
  return specimens.filter((s) => s.categoryId === categoryId).length;
}

export function getSpecimenCountForSubcategory(
  specimens: Specimen[],
  categoryId: string,
  subcategoryId: string
): number {
  return specimens.filter(
    (s) => s.categoryId === categoryId && s.subcategoryId === subcategoryId
  ).length;
}

export function getUniquePhyla(specimens: Specimen[]): string[] {
  return Array.from(new Set(specimens.map((s) => s.taxonomy.phylum))).sort();
}

export function getUniqueClasses(specimens: Specimen[]): string[] {
  return Array.from(new Set(specimens.map((s) => s.taxonomy.class))).sort();
}

export function getUniquePreservationMethods(specimens: Specimen[]): string[] {
  return Array.from(new Set(specimens.map((s) => s.preservationMethod))).sort();
}

export function getRelatedSpecimens(
  specimen: Specimen,
  allSpecimens: Specimen[],
  limit = 4
): Specimen[] {
  const explicit = specimen.relatedIds
    .map((id) => allSpecimens.find((s) => s.id === id))
    .filter((s): s is Specimen => Boolean(s));

  if (explicit.length >= limit) {
    return explicit.slice(0, limit);
  }

  const sameCategory = allSpecimens.filter(
    (s) =>
      s.id !== specimen.id &&
      s.categoryId === specimen.categoryId &&
      !explicit.some((e) => e.id === s.id)
  );

  return [...explicit, ...sameCategory].slice(0, limit);
}

export function getFallbackImage(categoryId?: string): string {
  const map: Record<string, string> = {
    protozoa: '/images/categories/protozoa.jpg',
    porifera: '/images/categories/porifera.jpg',
    cnidaria: '/images/categories/cnidaria.jpg',
    ctenophora: '/images/categories/ctenophora.jpg',
    platyhelminthes: '/images/categories/platyhelminthes.jpg',
    nematoda: '/images/categories/nematoda.jpg',
    rotifera: '/images/categories/rotifera.jpg',
    annelida: '/images/categories/annelida.jpg',
    arthropoda: '/images/categories/arthropoda.jpg',
    mollusca: '/images/categories/mollusca.jpg',
    echinodermata: '/images/categories/echinodermata.jpg',
    hemichordata: '/images/categories/hemichordata.jpg',
    chordata: '/images/categories/chordata.jpg',
  };
  return (categoryId && map[categoryId]) || '/images/museum-intro.jpg';
}
