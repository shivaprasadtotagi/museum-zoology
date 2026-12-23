# The Zoological Archive — College Department of Zoology Museum

A Victorian-era British natural history museum frontend built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, **Framer Motion**, **React Router DOM**, and **Lucide React**.

> **Demonstration Collection Notice:** The 25 specimen records currently bundled in `src/data/specimens.ts` are scientifically accurate educational reference entries intended for demonstration purposes only. They do **not** claim ownership by your college. Unknown museum-specific provenance fields (`dateCatalogued`, `localityCollected`, `donorOrCollector`) are explicitly marked as `Not recorded`.

## Quick Start

```bash
npm install
npm run dev
```

To create a production build and verify TypeScript:

```bash
npm run build
npm run preview
```

## Features

- **Victorian Museum Aesthetic:** Dark mahogany panels, antique brass borders and nameplates, vintage parchment surfaces with subtle paper grain, ornamental corner flourishes, and warm amber lighting.
- **Brief Skippable Entrance Animation:** Subtle wooden museum doors open on a visitor's first visit (`sessionStorage`), skippable with a click and respectful of `prefers-reduced-motion`.
- **Cabinets of Curiosity:** 10 interactive wooden specimen cabinets covering Protozoa (*traditional teaching grouping*, clearly distinguished from formal phyla), Porifera, Cnidaria, Platyhelminthes, Nematoda, Annelida, Arthropoda (with *Insects*, *Arachnids*, *Crustaceans* subcategories), Mollusca, Echinodermata, and Chordata (with *Fishes*, *Amphibians*, *Reptiles*, *Birds*, *Mammals* subcategories).
- **Searchable Specimen Catalogue (`/specimens`):** Search by common name, scientific name, ID, or taxonomy; filter by phylum, class, or preservation method; sort alphabetically or by ID; toggle Grid and List views; clear filters; graceful empty state.
- **Individual Specimen Records (`/specimens/:slug`):** Framed scientific sheet on parchment with fullscreen zoomable `ImageViewer`, animated `TaxonomyTree`, ecological notes, conservation status, museum ledger provenance, related specimens, and Previous / Next / Back to Collection navigation.
- **Dynamic Statistics:** All category counts and archive ledger statistics are computed directly from the local dataset in `src/data/`.

## Project Structure

```
├── public/
│   └── images/
│       ├── hero-museum.jpg
│       ├── museum-intro.jpg
│       ├── categories/        # 10 taxonomic cabinet plates
│       ├── specimens/         # 25 individual specimen photographs
│       └── textures/
└── src/
    ├── components/            # Reusable museum UI components
    ├── data/
    │   ├── categories.ts      # Cabinet definitions & scientific classification
    │   └── specimens.ts       # Demonstration specimen records
    ├── hooks/                 # useCountUp
    ├── layouts/               # MuseumLayout (Navbar + Footer + scroll-to-top)
    ├── pages/                 # Home, Collections, AllSpecimens, SpecimenDetail, About, Contact
    ├── styles/                # Tailwind + Victorian texture/animation utilities
    ├── types/                 # TypeScript interfaces ready for REST API migration
    └── utils/                 # Stats, filtering, and fallback image helpers
```

## Replacing Sample Data with Your College's Museum Records

1. **College Branding & Contact Info:**
   - Replace `[College Name]`, `[College Name Placeholder]`, email, phone, address, and visiting hours in:
     - `src/components/Navbar.tsx`
     - `src/components/Footer.tsx`
     - `src/pages/HomePage.tsx`
     - `src/pages/AboutPage.tsx`
     - `src/pages/ContactPage.tsx`
   - Replace the inline SVG crest in `Navbar.tsx` and `Footer.tsx` with your college's official logo image.

2. **Specimen Photographs:**
   - Place actual photographs from your Department of Zoology Museum in `public/images/specimens/` and `public/images/categories/`.
   - Keep filenames identical to overwrite seamlessly, or update each specimen's `images[].src` and `attribution` fields in `src/data/specimens.ts`.

3. **Specimen Records:**
   - Edit `src/data/specimens.ts` following the `Specimen` interface in `src/types/museum.ts`.
   - Ensure every entry has a unique `id`, unique `slug`, and a valid `categoryId` matching `src/data/categories.ts`.
   - Update `dateCatalogued`, `localityCollected`, `donorOrCollector`, and `collectionNotes` with verified accession ledger entries. Leave unknown values as `'Not recorded'`.

4. **Future Backend Integration:**
   - All data is isolated under `src/data/` and typed in `src/types/museum.ts`, so replacing static imports with REST API calls (e.g., `fetch('/api/specimens')`) requires no redesign of the UI components.

## Image Attribution

Reference photographs and historical plates bundled under `public/images/` were retrieved from Wikimedia Commons, including public-domain lithographs from Ernst Haeckel's *Kunstformen der Natur* (1904) and Creative Commons photographs of zoological specimens and the Natural History Museum, London. Attribution notes are recorded per category and per specimen inside `src/data/categories.ts` and `src/data/specimens.ts`.
