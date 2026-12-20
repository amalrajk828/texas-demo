# `/products/` Existing Structure & UI Architecture Reference

> **Purpose:** Comprehensive, code-verified breakdown of how `http://localhost:3000/products/` and its downstream category/product pages are currently structured, populated, and styled — prepared as context for redesigning the `/products/` information architecture and UI.

---

## 1. Route & File Map

| Layer | Route | Entry / Data Files | Primary UI Components |
| :--- | :--- | :--- | :--- |
| **Tier 0 / Directory** | `/products/` | `app/(v3)/products/page.tsx` (contains hardcoded `CATEGORIES` + `STATS`) | `PageHero`, `ProductsPillarDirectory`, `CategoryMountainGrid`, `ServiceFaqAccordion`, `CTASection` |
| **Tier 1 & Tier 2** | `/products/[...slug]/` | `app/(v3)/products/[...slug]/page.tsx`, `lib/product-categories.ts`, `lib/product-hierarchy.ts` | `ProductCategoryTemplate` → branches into `ProductStackShowcase`, `ImageCard` (`CardGrid`), or `SaaSCatalogExplorer` |
| **Tier 3 / Detail** | `/portfolio/[slug]/` | `app/(v3)/portfolio/[slug]/page.tsx`, `lib/products.ts`, `data/catalog/*.ts`, `data/product-details.json` | `RedesignedProductDetailTemplate` |
| **Site Navigation** | Header & Mobile Drawer | `lib/nav-hierarchies.ts` (maps `PRODUCT_PILLARS`), `lib/product-hierarchy.ts` | `NavDropdownPanel` (1→2→3 col progressive mega-menu), `MobileProductsMenu` (accordion) |

---

## 2. How `/products/` Currently Renders (Top to Bottom)

Defined in `app/(v3)/products/page.tsx`:

1. **Structured Data (JSON-LD):** `BreadcrumbJsonLd`, `SpeakableJsonLd`, `FaqPageJsonLd`.
2. **`PageHero`** (`components/v3/PageHero.tsx`, `flatBg={true}`):
   - Badge: `"Product Catalog"`
   - Title: `"Industrial Automation & Measurement Products"`
   - Breadcrumbs: `Home / Products`
   - 4 Stat Cards (`STATS`):
     - `15` — Product Categories
     - `160+` — Engineered Models *(Note: 158 items currently have `parentPath` across the catalog TS files)*
     - `100%` — Certified Systems
     - `Full` — Warranty & Support
3. **Product Categories Section** (`Section tone="light"` on `#ffffff`):
   - Eyebrow: `"Equipment Spectrum"`
   - H2: `"Explore 15 Specialized Product Lines"`
   - Right caption: `"15 Product Categories & Flagship Lines Cataloged"`
   - Body: `<ProductsPillarDirectory categories={CATEGORIES} />`
4. **Technical FAQ** (`ServiceFaqAccordion` using `productsListingFaq` from `lib/pageFaqData.ts`).
5. **CTA Section** (`CTASection`, `variant="white"`): `"Request Official Datasheets & Commercial Pricing"` → `/contacts/`.

---

## 3. How `ProductsPillarDirectory` & `CategoryMountainGrid` Work

### 3.1 Grouping & Filter Tabs (`components/v3/product/ProductsPillarDirectory.tsx`)
- Receives the 15-item `CATEGORIES` array from `app/(v3)/products/page.tsx`.
- Joins `CATEGORIES` against `PRODUCT_PILLARS` (`lib/product-hierarchy.ts`) by matching `pillar.topLevelCategoryPaths` to `cat.href`.
- Renders a horizontal `role="tablist"` of filter pills:
  - `All Main Categories (15)` *(default active)*
  - `Flow & Field (5)`
  - `Analyzers & Sensors (2)`
  - `Automation & SCADA (6)`
  - `Drives & Motion (2)`
- Supports URL hash sync (e.g., `/products/#flow-field-instrumentation`) to auto-select a pillar and smooth-scroll to it.

### 3.2 Per-Pillar Section Anatomy
For each visible pillar, `ProductsPillarDirectory` renders three stacked blocks:

1. **Pillar Header Bar:**
   - Icon + monospace badge (e.g., `01 · Process & Custody Flow`)
   - Clickable H3 linking to `/products/${pillar.id}/` (which is a dedicated Tier-1 pillar landing page in `PRODUCT_CATEGORIES`)
   - One-sentence description
   - Right-aligned count label: `{cards.length} Product Lines · {pillar.subcategories.length} Sub-categories`
2. **Card Grid (`components/v3/product/CategoryMountainGrid.tsx` + `CategoryMountainGrid.css`):**
   - CSS Grid: `3 columns` desktop → `2 columns` (`<=1000px`) → `1 column` (`<=640px`), `gap: 34px 30px`.
   - **Card Design ("Mountain Card"):**
     - White card, `border-radius: 48px`, `border: 1px solid #e5e5e5`, `IntersectionObserver` fade-up reveal (`translateY(26px)` → `0` with staggered `(idx % 3) * 90ms` delay).
     - Top image well (`.mountain-shot`): `height: 262px`, `border-radius: 40px`, warm-sand radial/linear gradient (`#c9c1ad` → `#efebdf`), `object-fit: contain` image with `mix-blend-mode: multiply`, top-right circular arrow pill (`.mountain-go`).
     - Bottom text block (`.mountain-txt`): uppercase `#8a302f` label (`cat.label || cat.title`) + description (`cat.statement` rendered via `dangerouslySetInnerHTML` with `<b>` keyword highlights).
     - **Important:** `CATEGORIES` defines `title` and `meta` (e.g., `"Bidirectional · Piston · Mobile"`), **but `CategoryMountainGrid` never renders `cat.meta` or `cat.title` (when `cat.label` is present)**.
3. **Direct Sub-Categories Pill Box:**
   - Light gray box (`bg-[#fafafa]`, `rounded-[20px]`, `border-black/[0.06]`) directly beneath each pillar's card grid.
   - Lists every entry in `pillar.subcategories` as a pill `<Link>` with icon, label, optional `countLabel` (e.g., `(22 Models)`), and arrow.

---

## 4. Complete Product Hierarchy & Current Inventory Counts

### 4.1 Data Sources
- **Tier 1 & 2 Hierarchy:** `PRODUCT_PILLARS` and `LEAF_SUBGROUP_FILTERS` in `lib/product-hierarchy.ts`.
- **Category Route Configs (24 routes):** `PRODUCT_CATEGORIES` in `lib/product-categories.ts`.
- **Tier 3 Product Catalog (158 items with `parentPath`):**
  - `lib/products.ts` (`RAW_PRODUCTS`)
  - `data/catalog/flow-meters-additions.ts`
  - `data/catalog/provers.ts`
  - `data/catalog/sampling-and-skids.ts`
  - `data/catalog/analyzers-and-instruments.ts`
  - `data/catalog/automation-and-control-room.ts`
  - Enriched by `PRODUCT_ENRICHMENTS` (`data/catalog/product-enrichments.ts`) and `data/product-details.json`.

### 4.2 Hierarchy Tree (4 Pillars → 15 Top-Level Cards → 21 Subcategory Nodes → 158 Products)

#### Pillar 1: `flow-field-instrumentation` — Flow & Field Instrumentation
- **Top-level cards on `/products/` (5):**
  1. **Custody Metering Solutions** (`/products/custody-metering-solutions/`) — `label`: `"Custody Transfer"`, `meta`: `"Fiscal Metering Skids"` — **7 products**
  2. **Meter Provers & Calibration** (`/products/provers/`) — `label`: `"Fiscal Proving"`, `meta`: `"Bidirectional · Piston · Mobile"` — **5 products**
  3. **Auto Sampling & Blending** (`/products/sampling-systems/`) — `label`: `"ISO 3171 / API 8.2"`, `meta`: `"Samplers · BS&W · Blending"` — **9 products**
  4. **Flow Meters** (`/products/flow-meters/`) — `label`: `"Flow Measurement"`, `meta`: `"Ultrasonic · Coriolis · Turbine"` — **3 direct products + 3 nested branches (33 products total below):**
     - `/products/flow-meters/liquid-flow-meters/` — **21 products** (note: hierarchy `countLabel` says `"22 Models"`)
     - `/products/flow-meters/gas-flow-meters/` — **10 products** (note: hierarchy `countLabel` says `"9 Models"`)
     - `/products/flow-meters/flare-meters/` — **2 products**
  5. **Field Instruments** (`/products/field-instruments/`) — `label`: `"Field Instrumentation"`, `meta`: `"Pressure · Temp · Level"` — **14 products**
- **Direct Sub-Category Pills rendered under Pillar 1 (8):**
  - Custody Metering Skids (`7 Systems`), Meter Provers & Calibration (`5 Systems`), Auto Sampling & Blending (`9 Systems`), Flow Meters (All Technologies) (`3 Branches`), Liquid Flow Meters (`22 Models`), Gas Flow Meters (`9 Models`), Flare Gas Meters (`2 Models`), Field Instruments (`14 Families`).

#### Pillar 2: `analyzers-industrial-sensors` — Analyzers & Industrial Sensors
- **Top-level cards on `/products/` (2):**
  1. **Analyzers & CEMS** (`/products/analyzers/`) — `label`: `"Environmental Compliance"`, `meta`: `"CEMS · Gas · Dust"` — **4 direct products + 3 nested branches:**
     - `/products/analyzers/cems/` — **4 products**
     - `/products/analyzers/gas-analyzers/` — **4 products** (note: hierarchy `countLabel` says `"5 Systems"`)
     - `/products/analyzers/dust-analyzers/` — **2 products**
  2. **Industrial Sensors** (`/products/sensors/`) — `label`: `"Optical & Safety Sensors"`, `meta`: `"Optical · Safety · Auto-ID"` — **22 products** (uses `#sub=...` filters: Optical & Contrast, Distance/Radar/Auto-ID, Machine Safety, Position & Encoders)
- **Direct Sub-Category Pills rendered under Pillar 2 (6):**
  - Analyzers & CEMS Overview (`3 Branches`), CEMS Systems & Shelters (`4 Systems`), Gas, GC, Laser & Water Analyzers (`5 Systems`), Dust & Particulate Analyzers (`2 Models`), Optical & Contrast Sensors (`5 Families` → `/products/sensors/#sub=optical-contrast`), Safety, Radar, Auto-ID & Encoders (`17 Families` → `/products/sensors/#sub=machine-safety`).

#### Pillar 3: `automation-scada-control` — Automation, SCADA & Control Rooms
- **Top-level cards on `/products/` (6):**
  1. **Industrial Automation Systems** (`/products/industrial-automation/`) — `label`: `"Industrial Automation"`, `meta`: `"Turnkey DCS · SIS · Panels"` — **10 products**
  2. **Industrial AI & Space AI** (`/portfolio/industrial-ai/`) — `label`: `"Predictive Analytics"`, `meta`: `"Predictive Maintenance · AI"` — *Links directly to a Tier-3 `/portfolio/` detail page rather than a `/products/` category page*
  3. **PLC & Programmable Controllers** (`/products/plc/`) — `label`: `"PAC / PLC Controllers"`, `meta`: `"PAC / PLC Controllers"` — **5 products**
  4. **SCADA & IIoT Software** (`/products/iconics/`) — `label`: `"SCADA & Telemetry"`, `meta`: `"SCADA & IIoT Systems"` — **3 products**
  5. **Graphic Operator Panels (HMI)** (`/products/got/`) — `label`: `"Industrial Touch HMIs"`, `meta`: `"Touch HMIs"` — **1 product**
  6. **Control Room Interior & Console** (`/products/control-room-interior-and-console/`) — `label`: `"Control Room"`, `meta`: `"ISO 11064 Ergonomics"` — **16 products**
- **Direct Sub-Category Pills rendered under Pillar 3 (5):**
  - PLC & Controller Systems (`5 Series`), SCADA & IIoT Supervision (`Enterprise Platform`), Graphic Operator Panels (HMI) (`HMI Family`), Industrial Automation Systems (`11 Solutions`), Control Room Consoles & Interiors (`16 Solutions`).

#### Pillar 4: `drives-servo-motion` — Drives, Inverters & Motion
- **Top-level cards on `/products/` (2):**
  1. **Frequency Inverters (VFD)** (`/products/frequency-inverter-vfd/`) — `label`: `"Drives & Motor Control"`, `meta`: `"Motor Inverters"` — **10 products**
  2. **AC Servos & Motion** (`/products/acservos/`) — `label`: `"Precision Motion Control"`, `meta`: `"Precision Motion"` — **6 products**
- **Direct Sub-Category Pills rendered under Pillar 4 (2):**
  - Frequency Inverters (VFD) (`10 Series`), AC Servos & Motion (`6 Systems`).

---

## 5. Product Data Schema (`Product` Type in `lib/products.ts`)

Each of the 158 catalog items supports rich metadata (though not all items populate every optional field):

- **Identity & Taxonomy:** `slug`, `name`, `category` (21 union values), `parentPath`, `brand`, `series`, `tag`, `tagline`
- **Filtering / Facets:** `fluidPhase` (`"Liquid" | "Gas" | "Steam / Flare" | "Multi-Phase" | "N/A"`), `measurementType`, `standards[]`, `industries[]`, `keyApplications[]`, `models[]`, `variants[]`
- **Copy & Media:** `image`, `heroImage`, `description`, `geoSummary`, `intro`, `paragraphs[]`, `bulletSections[]`, `subBlocks[]`, `gallery[]`, `youtubeUrl`
- **Technical & Conversion:** `quickFacts[]`, `features[]`, `specs[]` (`{ parameter, value }`), `subModels[]`, `downloads[]` / `downloadLink` / `downloadHref`, `relatedServices[]`, `relatedSolutions[]`, `faq[]`

---

## 6. Downstream Category Page Behavior (`ProductCategoryTemplate.tsx`)

When a user clicks out of `/products/` into `/products/[...slug]/`:

1. **Hub Pages with Subcategories (`hasSubcategories === true`):**
   - `/products/flow-meters/` and `/products/analyzers/` render `ProductStackShowcase` (scroll-driven stacked full-color panels + floating dock + thumbnail previews; `flow-meters` also includes `FlowMeterVideoCard`).
   - Pillar hub pages (`/products/flow-field-instrumentation/`, `/products/analyzers-industrial-sensors/`, `/products/automation-scada-control/`, `/products/drives-servo-motion/`) render a 3-column `CardGrid` of `ImageCard`s.
2. **Leaf Category Pages (`!hasSubcategories`):**
   - Render `SaaSCatalogExplorer` (via `LiquidFlowMetersCatalog` for liquid flow meters, or `ProductCatalogShowcase` for all others).
   - **Features already built inside `SaaSCatalogExplorer`:**
     - Compliance standards badge strip + `X of Y` item counter
     - Technology / sub-group filter pills (`LEAF_SUBGROUP_FILTERS`, `LIQUID_PRINCIPLE_FILTERS`, or dynamic `measurementType`/`category` fallback)
     - Keyword search bar (matches name, slug, tagline, description, models, standards, specs, applications)
     - Dropdown facets: **Media / Domain** (`fluidPhase`) and **Standards** (`standards`)
     - **View Toggle:** `Cards` (3-col Mountain Cards via `LiquidProductCard`) vs. `Spec Matrix` (dense comparison table with `Specs` & `Quote` actions)
     - **Side-by-Side Comparison:** Select up to 3 models → sticky bottom tray → modal comparing category, series, media, standards, industries, and up to 8 dynamic `specs` rows
     - **URL State Persistence:** Syncs `?q=`, `?tech=`, `?phase=`, `?std=`, `?view=` and `#sub=`
     - **Horizontal Cross-Nav:** `PeerSubcategoriesBar` at the bottom of the grid to jump between sibling subcategories within the same pillar

---

## 7. Observed Pain Points & Structural/UI Gaps on `/products/`

1. **No Global Search or Cross-Catalog Filter on `/products/`:**
   - All search, standard filtering, media filtering, spec matrix view, and product comparison (`SaaSCatalogExplorer`) are locked inside individual leaf pages. On `/products/`, a visitor who knows a model name (e.g., `FLOWSIC600`, `MELSEC iQ-R`, `MCS100FT`) or a standard (`API MPMS`, `QAL1`, `ISO 11064`) cannot search or filter without guessing the right category first.
2. **Card + Pill Redundancy Inside Every Pillar:**
   - Each pillar renders a 3-col Mountain Card grid **and** immediately below it repeats most of the same destinations as `"Direct Sub-Categories"` pills (e.g., Drives & Motion shows 2 big cards and 2 identical pills right underneath; Flow & Field repeats 5 of its 8 pills from the cards above).
3. **Hidden Card Metadata & Unbalanced Grids:**
   - `CATEGORIES` defines `meta` (e.g., `"Bidirectional · Piston · Mobile"`) and distinct `title` vs `label`, but `CategoryMountainGrid` only displays `cat.label` and `cat.statement` — omitting `title`, `meta`, and product/model counts on the cards themselves.
   - Pillars with 2 categories (`Analyzers & Sensors`, `Drives & Motion`) sit in a 3-column grid, leaving a 1/3 blank column on desktop.
4. **Heavy Vertical Scroll Footprint in "All" View:**
   - With `All Main Categories (15)` active by default, the page stacks 4 pillar headers + 15 tall cards (`262px` image area + `48px` border radius + text) + 4 pill boxes + FAQ + CTA, requiring significant scrolling to scan the full catalog.
5. **Split / Hardcoded Data Sources & Minor Drift:**
   - `CATEGORIES` in `app/(v3)/products/page.tsx` is manually maintained separately from `PRODUCT_CATEGORIES` (`lib/product-categories.ts`) and `PRODUCT_PILLARS` (`lib/product-hierarchy.ts`).
   - Minor label/count drift exists: e.g., hero stat says `160+` vs 158 `parentPath` entries; `countLabel` says `"22 Models"` for liquid flow meters (21 in data) and `"9 Models"` for gas flow meters (10 in data); `"Industrial AI & Space AI"` links to `/portfolio/industrial-ai/` instead of a `/products/` route, so it has a card on `/products/` but no pill in `Automation & SCADA` subcategories.
6. **Three Disjointed UI Paradigms Across Levels:**
   - `/products/` uses Mountain Cards + pill trays → `/products/flow-meters/` & `/products/analyzers/` switch to scroll-stacked `ProductStackShowcase` → pillar hubs use `ImageCard` → leaf pages use `SaaSCatalogExplorer`.
