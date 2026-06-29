# Graph Report - .  (2026-06-29)

## Corpus Check
- 124 files · ~90,681 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 354 nodes · 377 edges · 67 communities (47 shown, 20 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 15 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- [[_COMMUNITY_Community 0|Community 0]]
- [[_COMMUNITY_Community 1|Community 1]]
- [[_COMMUNITY_Community 2|Community 2]]
- [[_COMMUNITY_Community 3|Community 3]]
- [[_COMMUNITY_Community 4|Community 4]]
- [[_COMMUNITY_Community 5|Community 5]]
- [[_COMMUNITY_Community 6|Community 6]]
- [[_COMMUNITY_Community 7|Community 7]]
- [[_COMMUNITY_Community 8|Community 8]]
- [[_COMMUNITY_Community 9|Community 9]]
- [[_COMMUNITY_Community 10|Community 10]]
- [[_COMMUNITY_Community 11|Community 11]]
- [[_COMMUNITY_Community 12|Community 12]]
- [[_COMMUNITY_Community 13|Community 13]]
- [[_COMMUNITY_Community 14|Community 14]]
- [[_COMMUNITY_Community 15|Community 15]]
- [[_COMMUNITY_Community 16|Community 16]]
- [[_COMMUNITY_Community 17|Community 17]]
- [[_COMMUNITY_Community 18|Community 18]]
- [[_COMMUNITY_Community 19|Community 19]]
- [[_COMMUNITY_Community 20|Community 20]]
- [[_COMMUNITY_Community 21|Community 21]]
- [[_COMMUNITY_Community 22|Community 22]]
- [[_COMMUNITY_Community 23|Community 23]]
- [[_COMMUNITY_Community 24|Community 24]]
- [[_COMMUNITY_Community 25|Community 25]]
- [[_COMMUNITY_Community 26|Community 26]]
- [[_COMMUNITY_Community 27|Community 27]]
- [[_COMMUNITY_Community 28|Community 28]]
- [[_COMMUNITY_Community 29|Community 29]]
- [[_COMMUNITY_Community 30|Community 30]]
- [[_COMMUNITY_Community 31|Community 31]]
- [[_COMMUNITY_Community 32|Community 32]]
- [[_COMMUNITY_Community 33|Community 33]]
- [[_COMMUNITY_Community 34|Community 34]]
- [[_COMMUNITY_Community 35|Community 35]]
- [[_COMMUNITY_Community 36|Community 36]]
- [[_COMMUNITY_Community 37|Community 37]]
- [[_COMMUNITY_Community 43|Community 43]]
- [[_COMMUNITY_Community 44|Community 44]]
- [[_COMMUNITY_Community 45|Community 45]]
- [[_COMMUNITY_Community 47|Community 47]]
- [[_COMMUNITY_Community 48|Community 48]]
- [[_COMMUNITY_Community 53|Community 53]]
- [[_COMMUNITY_Community 56|Community 56]]
- [[_COMMUNITY_Community 57|Community 57]]
- [[_COMMUNITY_Community 58|Community 58]]
- [[_COMMUNITY_Community 60|Community 60]]
- [[_COMMUNITY_Community 63|Community 63]]
- [[_COMMUNITY_Community 66|Community 66]]

## God Nodes (most connected - your core abstractions)
1. `compilerOptions` - 16 edges
2. `useCartStore` - 11 edges
3. `authOptions` - 9 edges
4. `useWishlistStore` - 7 edges
5. `bayed.dev` - 7 edges
6. `bayed.dev Portfolio` - 6 edges
7. `scripts` - 5 edges
8. `getAllConsultationsAdmin()` - 5 edges
9. `getAllOrdersAdmin()` - 5 edges
10. `getAllProductsAdmin()` - 5 edges

## Surprising Connections (you probably didn't know these)
- `Secure Checkout` --semantically_similar_to--> `Secure Checkout`  [INFERRED] [semantically similar]
  real_checkout.html → 4dbcdea34c5b429d8f93be6e6e7cc6cb.html
- `Aurelia Gold Home` --semantically_similar_to--> `Homepage`  [INFERRED] [semantically similar]
  real_home.html → 5d7501c9bfe6428a8811129e0e4bc941.html
- `The Collection` --semantically_similar_to--> `The Collection`  [INFERRED] [semantically similar]
  real_shop.html → e231d97ce0f54c5bbe0e7c363b6c1490.html
- `Downloaded HTML Manifest` --references--> `Aurelia Gold Homepage`  [AMBIGUOUS]
  stitch_shop.html → stitch_homepage.html
- `Artisan Process` --conceptually_related_to--> `Aurelia Gold Atelier`  [INFERRED]
  16f634755b934020ac014bb886479860.html → stitch_atelier.html

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Aurelia Gold Service Experience** — 16f634755b934020ac014bb886479860_custom_jewelry_consultation, stitch_contact_new_concierge, stitch_atelier_aurelia_atelier [INFERRED 0.85]
- **Aurelia Gold Commerce Pages** — 5d7501c9bfe6428a8811129e0e4bc941_homepage, e231d97ce0f54c5bbe0e7c363b6c1490_collection, 5ee0672bd3bb4428a504c4fe19f707e5_product_details, 4dbcdea34c5b429d8f93be6e6e7cc6cb_secure_checkout [INFERRED 0.85]
- **bayed.dev Company Pages** — stitch_about_bayed_about, stitch_careers_bayed_careers, stitch_contact_bayed_contact [INFERRED 0.85]
- **Aurelia Gold Customer Experience** — stitch_dashboard_aurelia_gold, stitch_dashboard_latest_order, stitch_dashboard_market_monitoring, stitch_dashboard_saved_collection [EXTRACTED 1.00]
- **bayed.dev Service Offering** — stitch_home_mobile_apps, stitch_home_saas_solutions, stitch_home_websites, stitch_home_custom_incubation [EXTRACTED 1.00]
- **Incubator Methodology** — stitch_process_discovery, stitch_process_design, stitch_process_development, stitch_process_deployment [EXTRACTED 1.00]

## Communities (67 total, 20 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.10
Nodes (20): createOrder(), metadata, placeOrder(), CartPage(), CheckoutPage(), CartIcon(), Footer(), Header() (+12 more)

### Community 1 - "Community 1"
Cohesion: 0.10
Nodes (13): getAllOrdersAdmin(), getUserOrders(), updateOrderStatus(), DashboardPage(), authOptions, handler, OrderStatusSelect(), STATUS_OPTIONS (+5 more)

### Community 2 - "Community 2"
Cohesion: 0.14
Nodes (11): getAllCategories(), getProductBySlug(), getProducts(), submitProductAction(), metadata, ShopPage(), ShopFilters(), generateMetadata() (+3 more)

### Community 3 - "Community 3"
Cohesion: 0.10
Nodes (20): devDependencies, babel-plugin-react-compiler, eslint, eslint-config-next, prisma, tailwindcss, @tailwindcss/postcss, @types/bcryptjs (+12 more)

### Community 4 - "Community 4"
Cohesion: 0.10
Nodes (19): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+11 more)

### Community 5 - "Community 5"
Cohesion: 0.18
Nodes (11): getAllConsultationsAdmin(), submitConsultation(), updateConsultationStatus(), deleteProduct(), getAllProductsAdmin(), AdminDashboard(), AdminConsultationsPage(), statusColors (+3 more)

### Community 6 - "Community 6"
Cohesion: 0.12
Nodes (17): bayed.dev, Custom Incubation, Mobile Apps, SaaS Solutions, Software Craftsmanship, Websites, Aether Capital, bayed.dev Portfolio (+9 more)

### Community 7 - "Community 7"
Cohesion: 0.13
Nodes (15): dependencies, @auth/prisma-adapter, bcryptjs, @libsql/client, next, next-auth, @prisma/adapter-libsql, @prisma/client (+7 more)

### Community 8 - "Community 8"
Cohesion: 0.22
Nodes (7): adapter, bcrypt, dbPath, path, prisma, { PrismaClient }, { PrismaLibSql }

### Community 9 - "Community 9"
Cohesion: 0.25
Nodes (8): Artisan Process, Consultation Form, Custom Jewelry Consultation, Aurelia Gold Atelier, Elena Roux, The Ethics of Gold, Lorenzo Valli, Responsible Jewellery Council

### Community 10 - "Community 10"
Cohesion: 0.47
Nodes (6): Globe, Globe Icon, Globe SVG File, Latitude Bands, Meridians, Web or Internet

### Community 11 - "Community 11"
Cohesion: 0.33
Nodes (6): bayed.dev About, Clean-First Philosophy, The Curators, bayed.dev Careers, Egg Projects, Current Openings

### Community 12 - "Community 12"
Cohesion: 0.33
Nodes (6): Aurelia Gold, Customer Dashboard, Eleanor Vance, Latest Order, Market Monitoring, Saved Collection

### Community 14 - "Community 14"
Cohesion: 0.40
Nodes (4): fs, globalColors, globalFonts, routes

### Community 15 - "Community 15"
Cohesion: 0.40
Nodes (4): config, fs, html, match

### Community 16 - "Community 16"
Cohesion: 0.40
Nodes (4): config, fs, html, match

### Community 17 - "Community 17"
Cohesion: 0.40
Nodes (4): config, fs, html, match

### Community 18 - "Community 18"
Cohesion: 0.60
Nodes (5): Content Pane, Window Control Dots, Gray Fill, Window Frame, Window Icon

### Community 19 - "Community 19"
Cohesion: 0.50
Nodes (4): Aurelia Sovereign Bar, Payment Method, Secure Checkout, Secure Checkout

### Community 20 - "Community 20"
Cohesion: 0.50
Nodes (4): Buy-Back Guarantee, Investment Gold, Live Market Reference, Vaulted Storage

### Community 22 - "Community 22"
Cohesion: 0.67
Nodes (3): fs, main(), mcpCall()

### Community 24 - "Community 24"
Cohesion: 0.67
Nodes (4): Document, Folded Corner, SVG File Icon, Text Lines

### Community 25 - "Community 25"
Cohesion: 0.67
Nodes (4): Vercel Brand, Vercel Logo, Vercel SVG Image, White Triangle Mark

### Community 26 - "Community 26"
Cohesion: 0.50
Nodes (4): Aurelia Gold Concierge, Mayfair House, Personal Inquiry, Place Vendome

### Community 27 - "Community 27"
Cohesion: 0.50
Nodes (3): JWT, Session, User

### Community 28 - "Community 28"
Cohesion: 0.67
Nodes (3): Customer Dashboard, Eleanor Vance, Market Monitoring

### Community 29 - "Community 29"
Cohesion: 0.67
Nodes (3): Curated Categories, Homepage, Aurelia Gold Home

### Community 30 - "Community 30"
Cohesion: 0.67
Nodes (3): Product Details, The Sovereign Cuff, Value Breakdown

### Community 34 - "Community 34"
Cohesion: 0.67
Nodes (3): The Collection, Collection Products, The Collection

### Community 36 - "Community 36"
Cohesion: 0.67
Nodes (3): Aurelia Gold Homepage, Downloaded HTML Manifest, Aurelia Gold Homepage Test Fixture

## Ambiguous Edges - Review These
- `Aurelia Gold Homepage` → `Downloaded HTML Manifest`  [AMBIGUOUS]
  stitch_shop.html · relation: references

## Knowledge Gaps
- **166 isolated node(s):** `fs`, `routes`, `globalColors`, `globalFonts`, `fs` (+161 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **20 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What is the exact relationship between `Aurelia Gold Homepage` and `Downloaded HTML Manifest`?**
  _Edge tagged AMBIGUOUS (relation: references) - confidence is low._
- **Why does `dependencies` connect `Community 7` to `Community 3`?**
  _High betweenness centrality (0.006) - this node is a cross-community bridge._
- **What connects `fs`, `routes`, `globalColors` to the rest of the system?**
  _166 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.10037878787878787 - nodes in this community are weakly interconnected._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.10080645161290322 - nodes in this community are weakly interconnected._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.1380952380952381 - nodes in this community are weakly interconnected._
- **Should `Community 3` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._