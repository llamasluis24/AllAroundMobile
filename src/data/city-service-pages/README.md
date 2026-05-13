# City–service local SEO pages

This site serves local landing pages at:

`/services/:serviceSlug/:citySlug`

Example: [Mobile Home Leveling in Murrieta, CA](/services/mobile-home-leveling/murrieta-ca)

The UI is **`CityServiceLandingPage`** (`src/components/city-service/CityServiceLandingPage.tsx`).  
Data is a **`CityServicePageConfig`** (`src/data/cityServicePageTypes.ts`).  
The TanStack Router route is **`services.$serviceSlug.$citySlug.tsx`**, which loads config from **`cityServicePageRegistry`** and returns **404** if the pair is not registered.

---

## Add a new city page (same service)

Example: add **Mobile Home Leveling** for another city.

### 1. Add **`CityServicePageConfig` data**

- Open `src/data/cityServicePages/mobile-home-leveling.cities.ts`.
- Export a new constant using **`createMobileHomeLevelingCityPage({ ... })`** (same module).
- **Do not copy-paste thin content.** Make at least these fields **unique**: `headline`, `metaTitle`, `metaDescription`, `localIntroParagraphs`, `nearbyCities`, FAQ questions/answers (especially city references), `heroSupporting`, `heroCaption`, `whyChooseHeading` / `whyChooseItems` where helpful, `nearbySectionHeading` / `nearbySectionLead`.
- Append the new config to **`mobileHomeLevelingCityPages`** at the bottom of the file.

### 2. Register (automatic for Mobile Home Leveling)

- `src/data/cityServicePageRegistry.ts` pulls in **`mobileHomeLevelingCityPages`** and builds the map.  
- No manual map entry is needed **unless** you introduce a **new service file** — then merge that service’s array into **`allCityServicePageConfigs`**.

### 3. Route file

- **No new route file** is required. The dynamic route reads `serviceSlug` and `citySlug` from the URL and looks up the registry.

### 4. Update nearby city links

- In each affected city config, update **`nearbyCities`** so links point at real slugs:

  `/services/mobile-home-leveling/<city-slug>`

- Use **kebab-case** slugs with state suffix, e.g. `lake-elsinore-ca`, `sun-city-ca`.

### 5. Metadata

- Set **`metaTitle`** and **`metaDescription`** in the config object.  
- **`head` tags** and JSON-LD are generated in **`cityServicePageHead`** from that config (`src/lib/cityServicePageHead.ts`).

### 6. City hub (future)

- Keep **`futureCityHubUrl`** as `/locations/<city-slug>`.  
- Hub pages are **not** implemented yet; links are placeholders for a future `/locations/...` section.

---

## Add a **new service** (e.g. skirting) for many cities

1. Add `src/data/cityServicePageTypes.ts` — types are already service-agnostic.
2. Create `src/data/cityServicePages/skirting.cities.ts`:
   - Define a **`SKIRTING_CORE`** `Pick<CityServicePageConfig, ...>` (shared bullets, typography-of-sections).
   - Add **`createSkirtingCityPage(unique)`** mirroring **`createMobileHomeLevelingCityPage`**.
   - Export **`skirtingCityPages[]`**.
3. In **`cityServicePageRegistry.ts`**, append:  
   `allCityServicePageConfigs = [...mobileHomeLevelingCityPages, ...skirtingCityPages]`.
4. Ensure each config uses the correct **`serviceSlug`** (e.g. `skirting`) and **`primaryServicePageUrl`** (e.g. `/services/skirting`).
5. No new route files — same dynamic URL pattern.

---

## Files reference

| Piece | Location |
|--------|----------|
| Route (lookup + 404) | `src/routes/services.$serviceSlug.$citySlug.tsx` |
| Config types | `src/data/cityServicePageTypes.ts` |
| Registry | `src/data/cityServicePageRegistry.ts` |
| MHL city data + factory | `src/data/cityServicePages/mobile-home-leveling.cities.ts` |
| Head / JSON-LD helper | `src/lib/cityServicePageHead.ts` |
| Page UI | `src/components/city-service/CityServiceLandingPage.tsx` |
