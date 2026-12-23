import { Category } from '../types/museum';

export const CATEGORIES: Category[] = [
  {
    id: 'protozoa',
    slug: 'protozoa',
    name: 'Protozoa',
    scientificName: 'Traditional Teaching Assemblage',
    rankNote: 'Traditional Teaching Grouping',
    shortDescription:
      'Microscopic single-celled eukaryotes historically grouped for teaching unicellular physiology and locomotion.',
    description:
      'In modern phylogenetic systematics, Protozoa is recognized as a polyphyletic traditional teaching grouping rather than a formal phylum within Animalia. It remains essential in undergraduate zoology practicals for studying pseudopodia, cilia, flagella, and osmoregulation.',
    image: '/images/categories/protozoa.jpg',
    imageAttribution: 'Ernst Haeckel, Kunstformen der Natur (1904), Plate 3: Ciliata — Public domain via Wikimedia Commons',
    cabinetNumber: 'Cabinet I · Slide Archive',
    keyTraits: [
      'Unicellular eukaryotic organization',
      'Locomotion via pseudopodia, cilia, or flagella',
      'Contractile vacuoles for osmoregulation',
      'Displayed as enlarged microscope slide representations',
    ],
  },
  {
    id: 'porifera',
    slug: 'porifera',
    name: 'Porifera',
    scientificName: 'Phylum Porifera',
    rankNote: 'Formal Phylum',
    shortDescription:
      'Pore-bearing aquatic sponges exhibiting cellular organization and internal aquiferous canal systems.',
    description:
      'Members of Phylum Porifera are predominantly marine, sessile filter-feeders supported by calcareous or siliceous spicules and spongin fibres, with flagellated choanocytes driving water flow.',
    image: '/images/categories/porifera.jpg',
    imageAttribution: 'Ernst Haeckel, Kunstformen der Natur (1904), Plate 5: Calcispongiae — Public domain via Wikimedia Commons',
    cabinetNumber: 'Cabinet II',
    keyTraits: [
      'Cellular-level grade of organization',
      'Asymmetrical or radially symmetrical body',
      'Ostia, spongocoel, and osculum canal system',
      'Calcareous, siliceous, or spongin skeleton',
    ],
  },
  {
    id: 'cnidaria',
    slug: 'cnidaria',
    name: 'Cnidaria',
    scientificName: 'Phylum Cnidaria',
    rankNote: 'Formal Phylum',
    shortDescription:
      'Radially symmetrical aquatic animals armed with specialized stinging cells (cnidocytes).',
    description:
      'Cnidarians exhibit diploblastic tissue organization and a central gastrovascular cavity. Many alternate between sessile polyp and free-swimming medusa stages.',
    image: '/images/categories/cnidaria.jpg',
    imageAttribution: 'Ernst Haeckel, Kunstformen der Natur (1904), Plate 8: Discomedusae — Public domain via Wikimedia Commons',
    cabinetNumber: 'Cabinet III',
    keyTraits: [
      'Radial or biradial symmetry',
      'Diploblastic body wall with mesoglea',
      'Cnidocytes containing stinging nematocysts',
      'Polymorphic polyp and medusa forms',
    ],
  },
  {
    id: 'ctenophora',
    slug: 'ctenophora',
    name: 'Ctenophora',
    scientificName: 'Phylum Ctenophora',
    rankNote: 'Formal Phylum',
    shortDescription:
      'Translucent marine comb jellies propelled by eight iridescent rows of fused ciliary plates.',
    description:
      'Ctenophores are delicate biradially symmetrical marine predators that lack stinging nematocysts, instead capturing zooplankton using sticky colloblast cells on retractable tentacles.',
    image: '/images/categories/ctenophora.jpg',
    imageAttribution: 'Wikimedia Commons — replace with college wet-mount jar photograph',
    cabinetNumber: 'Cabinet IV',
    keyTraits: [
      'Eight meridional comb rows (ctenes) of fused cilia',
      'Biradial symmetry and gelatinous mesoglea',
      'Adhesive colloblasts instead of nematocysts',
      'Remarkable bioluminescence in many species',
    ],
  },
  {
    id: 'platyhelminthes',
    slug: 'platyhelminthes',
    name: 'Platyhelminthes',
    scientificName: 'Phylum Platyhelminthes',
    rankNote: 'Formal Phylum',
    shortDescription:
      'Dorsoventrally flattened acoelomate worms including free-living planarians, flukes, and tapeworms.',
    description:
      'Flatworms mark the emergence of bilateral symmetry, cephalization, and triploblastic tissue layers without a true body cavity (acoelomate).',
    image: '/images/categories/platyhelminthes.jpg',
    imageAttribution: 'Wikimedia Commons contributor — CC BY-SA 3.0',
    cabinetNumber: 'Cabinet V',
    keyTraits: [
      'Bilaterally symmetrical, triploblastic, acoelomate',
      'Dorsoventrally flattened body profile',
      'Flame-cell protonephridia for osmoregulation',
      'Extraordinary regeneration in free-living taxa',
    ],
  },
  {
    id: 'nematoda',
    slug: 'nematoda',
    name: 'Nematoda',
    scientificName: 'Phylum Nematoda',
    rankNote: 'Formal Phylum',
    shortDescription:
      'Unsegmented cylindrical roundworms with a pseudocoelom and tough collagenous cuticle.',
    description:
      'Nematodes thrive in soil, marine sediments, freshwater, and host tissues, demonstrating a complete digestive tract and distinct sexual dimorphism.',
    image: '/images/categories/nematoda.jpg',
    imageAttribution: 'Public domain via Wikimedia Commons',
    cabinetNumber: 'Cabinet VI',
    keyTraits: [
      'Unsegmented tapered cylindrical body',
      'Pressurized pseudocoelomate cavity',
      'Complete digestive tract',
      'Resistant collagenous cuticle',
    ],
  },
  {
    id: 'rotifera',
    slug: 'rotifera',
    name: 'Rotifera',
    scientificName: 'Phylum Rotifera',
    rankNote: 'Formal Phylum',
    shortDescription:
      'Microscopic wheel-bearing pseudocoelomates dominating freshwater planktonic communities.',
    description:
      'Rotifers are tiny multicellular animals distinguished by an anterior ciliated corona that resembles a spinning wheel and a specialized muscular pharynx called the mastax.',
    image: '/images/categories/rotifera.jpg',
    imageAttribution: 'Wikimedia Commons — replace with college microscope slide photograph',
    cabinetNumber: 'Cabinet VII · Slide Archive',
    keyTraits: [
      'Anterior ciliated wheel organ (corona)',
      'Muscular grinding pharynx (mastax)',
      'Transparent lorica or flexible cuticle',
      'Displayed as enlarged microscope slide specimens',
    ],
  },
  {
    id: 'annelida',
    slug: 'annelida',
    name: 'Annelida',
    scientificName: 'Phylum Annelida',
    rankNote: 'Formal Phylum',
    shortDescription:
      'Metamerically segmented true coelomates encompassing earthworms, leeches, and marine ragworms.',
    description:
      'Annelids exemplify true metameric segmentation, closed circulatory loops, paired metanephridia, and specialized locomotor setae or parapodia.',
    image: '/images/categories/annelida.jpg',
    imageAttribution: 'Ernst Haeckel, Kunstformen der Natur (1904), Plate 96: Chaetopoda — Public domain via Wikimedia Commons',
    cabinetNumber: 'Cabinet VIII',
    keyTraits: [
      'True metameric segmentation (homonomous rings)',
      'Triploblastic eucoelomate body cavity',
      'Closed blood vascular system in most taxa',
      'Paired metanephridia per segment',
    ],
  },
  {
    id: 'arthropoda',
    slug: 'arthropoda',
    name: 'Arthropoda',
    scientificName: 'Phylum Arthropoda',
    rankNote: 'Formal Phylum',
    shortDescription:
      'The most speciose phylum, uniting insects, arachnids, crustaceans, and myriapods.',
    description:
      'Arthropods possess jointed appendages, segmented tagmata, and a chitinous exoskeleton shed through periodic ecdysis.',
    image: '/images/categories/arthropoda.jpg',
    imageAttribution: 'Ernst Haeckel, Kunstformen der Natur (1904), Plate 66: Arachnida — Public domain via Wikimedia Commons',
    cabinetNumber: 'Cabinet IX',
    keyTraits: [
      'Jointed appendages specialized by tagma',
      'Chitinous exoskeleton renewed via ecdysis',
      'Open haemocoelic circulatory system',
      'Tracheae, book lungs, or gills for respiration',
    ],
    subcategories: [
      {
        id: 'insects',
        slug: 'insects',
        name: 'Insecta',
        scientificName: 'Class Insecta',
        rankLabel: 'Class',
        description: 'Three tagmata, three pairs of legs, and tracheal respiration.',
      },
      {
        id: 'arachnids',
        slug: 'arachnids',
        name: 'Arachnida',
        scientificName: 'Class Arachnida',
        rankLabel: 'Class',
        description: 'Chelicerate arthropods bearing four pairs of walking legs.',
      },
      {
        id: 'crustaceans',
        slug: 'crustaceans',
        name: 'Crustaceans',
        scientificName: 'Subphylum Crustacea',
        rankLabel: 'Subphylum',
        description: 'Aquatic arthropods with biramous appendages and gills.',
      },
    ],
  },
  {
    id: 'mollusca',
    slug: 'mollusca',
    name: 'Mollusca',
    scientificName: 'Phylum Mollusca',
    rankNote: 'Formal Phylum',
    shortDescription:
      'Soft-bodied invertebrates exhibiting muscular feet, mantles, shells, and advanced cephalopod brains.',
    description:
      'From grazing gastropods and filter-feeding bivalves to jet-propelled octopuses and chambered nautiluses, Mollusca displays extraordinary evolutionary diversity.',
    image: '/images/categories/mollusca.jpg',
    imageAttribution: 'Ernst Haeckel, Kunstformen der Natur (1904) — Public domain via Wikimedia Commons',
    cabinetNumber: 'Cabinet X',
    keyTraits: [
      'Head, muscular foot, and visceral mass',
      'Mantle secreting calcareous shell in most groups',
      'Rasping radula feeding ribbon',
      'Ctenidia gills or pulmonary cavity',
    ],
  },
  {
    id: 'echinodermata',
    slug: 'echinodermata',
    name: 'Echinodermata',
    scientificName: 'Phylum Echinodermata',
    rankNote: 'Formal Phylum',
    shortDescription:
      'Exclusively marine deuterostomes with pentaradial symmetry and hydraulic water vascular systems.',
    description:
      'Echinoderms share deep embryonic affinities with chordates. Adults bear calcareous ossicles, dermal spines, and rows of tube feet powered by seawater pressure.',
    image: '/images/categories/echinodermata.jpg',
    imageAttribution: 'Ernst Haeckel, Kunstformen der Natur (1904), Plate 40: Asteridea — Public domain via Wikimedia Commons',
    cabinetNumber: 'Cabinet XI',
    keyTraits: [
      'Exclusively marine benthic fauna',
      'Pentaradial adult; bilateral larval symmetry',
      'Water vascular system with tube feet',
      'Mesodermal calcareous endoskeleton',
    ],
  },
  {
    id: 'hemichordata',
    slug: 'hemichordata',
    name: 'Hemichordata',
    scientificName: 'Phylum Hemichordata',
    rankNote: 'Formal Phylum',
    shortDescription:
      'Rare marine acorn worms linking echinoderm ancestry with key chordate anatomical hallmarks.',
    description:
      'Hemichordates are solitary, worm-like marine deuterostomes divided into proboscis, collar, and trunk. They possess pharyngeal gill slits and a stomochord.',
    image: '/images/categories/hemichordata.jpg',
    imageAttribution: 'Wikimedia Commons — replace with college wet-mount jar photograph',
    cabinetNumber: 'Cabinet XII',
    keyTraits: [
      'Tripartite body: proboscis, collar, and trunk',
      'Paired pharyngeal gill slits',
      'Stomochord (buccal diverticulum) in collar',
      'Tornaria larval stage resembling echinoderms',
    ],
  },
  {
    id: 'chordata',
    slug: 'chordata',
    name: 'Chordata',
    scientificName: 'Phylum Chordata',
    rankNote: 'Formal Phylum',
    shortDescription:
      'Animals united by a notochord, dorsal hollow nerve cord, pharyngeal slits, and post-anal tail.',
    description:
      'Spanning basal lancelets through fishes, amphibians, reptiles, birds, and mammals, Chordata chronicles the major evolutionary transitions of vertebrate life.',
    image: '/images/categories/chordata.jpg',
    imageAttribution: 'Ernst Haeckel, Kunstformen der Natur (1904), Plate 99: Trochilidae — Public domain via Wikimedia Commons',
    cabinetNumber: 'Cabinet XIII',
    keyTraits: [
      'Notochord present at least during development',
      'Dorsal hollow central nerve cord',
      'Pharyngeal slits or pouches',
      'Post-anal muscular tail',
    ],
    subcategories: [
      {
        id: 'fishes',
        slug: 'fishes',
        name: 'Fishes',
        scientificName: 'Pisces (Traditional Group)',
        rankLabel: 'Superclass / Group',
        description: 'Aquatic gill-breathing vertebrates with paired fins.',
      },
      {
        id: 'amphibians',
        slug: 'amphibians',
        name: 'Amphibia',
        scientificName: 'Class Amphibia',
        rankLabel: 'Class',
        description: 'Dual-life ectotherms bridging water and moist land.',
      },
      {
        id: 'reptiles',
        slug: 'reptiles',
        name: 'Reptilia',
        scientificName: 'Class Reptilia',
        rankLabel: 'Class',
        description: 'Amniotes shielded by keratinized epidermal scales.',
      },
      {
        id: 'birds',
        slug: 'birds',
        name: 'Aves',
        scientificName: 'Class Aves',
        rankLabel: 'Class',
        description: 'Feathered endothermic archosaurs adapted for flight.',
      },
      {
        id: 'mammals',
        slug: 'mammals',
        name: 'Mammalia',
        scientificName: 'Class Mammalia',
        rankLabel: 'Class',
        description: 'Hair-bearing endotherms with mammary glands.',
      },
    ],
  },
];
