# Vue 2 to Vue 3 and Nuxt 4 Platform Migration

Status: Verified content draft - screenshots still required.

Company: Rentomojo  
Role: Software Developer (Frontend)  
Ownership: Sole frontend responsibility  
Stack: Vue 2, Vue 3, Nuxt 4, SSR and CSR

## Summary

Rentomojo's desktop ecommerce application had been built on Vue 2 since 2016. Over time, it became a legacy codebase where introducing features or changing existing behaviour was increasingly slow and error-prone. Vue 2 also no longer offered the active framework evolution and modern platform capabilities available through Vue 3 and Nuxt.

Desktop web traffic and retention were lower than mobile, creating both a technical and product reason to modernize the experience. The migration aimed to improve maintainability, development speed, performance, and the quality of the customer journey.

Manvendra held sole frontend responsibility for migrating the complete ecommerce application to Vue 3 and Nuxt 4, covering the journey from homepage and discovery through cart, address selection, payment, and supporting product experiences.

## Scope

- Homepage
- Product Listing Pages (PLP)
- Product Detail Pages (PDP)
- Cart
- Address and Google Maps selection
- Payments
- Product and service reviews
- Shared UI and navigation patterns
- Server-side and client-side rendering behaviour
- Web performance and Core Web Vitals

## Why migrate

- The Vue 2 application had accumulated legacy implementation patterns since 2016.
- Feature development and maintenance were becoming slower and more error-prone.
- Vue 3 and Nuxt 4 provided an actively supported foundation for modern web development and SSR.
- Shared components and broader design patterns could reduce repeated page-specific implementation.
- The desktop experience needed better performance and a more modern user experience.

Development speed, web retention, and business growth were migration goals. They should not be presented as measured outcomes until supporting metrics are available.

## Manvendra's ownership

- Held sole frontend responsibility for the migration.
- Migrated the end-to-end ecommerce journey from homepage through payment.
- Designed reusable components around broad product use cases.
- Established scalable design patterns for continued feature work.
- Optimized bundle size, loading behaviour, images, rendering, and Core Web Vitals.
- Migrated and stabilized business-critical cart and payment integrations.
- Solved large-list rendering, carousel layout-shift, and map-interaction problems.

## Major challenge 1: Cart and payment reliability

Cart and payment directly affect completed transactions, making them the highest-risk parts of the migration. Existing behaviour and edge cases needed to be preserved while the underlying frontend was replaced.

The migration treated these flows cautiously, focusing on integration correctness and predictable handling of business-critical states rather than redesigning behaviour at the same time.

## Major challenge 2: Rendering more than 13,000 reviews

The review experience covers more than 13,000 product and service reviews. Rendering a large list directly would create unnecessary DOM work and degrade responsiveness.

The migrated review module uses list virtualization so only the visible portion of the review list is rendered. This keeps browsing responsive while retaining the complete review dataset.

## Major challenge 3: CLS from client-side carousel initialization

The application uses both SSR and CSR. Carousel behaviour initializes on the client, which can cause server-rendered content to change size or position after hydration and produce Cumulative Layout Shift.

Stable layout dimensions and skeleton states were used to reserve the expected space before interactive carousel initialization. This reduced visual movement and improved perceived loading quality.

## Major challenge 4: Stable Google Maps address selection

The original map interaction could change the captured location when customers zoomed in or out. A customer could select an address, perform a zoom gesture, and unintentionally end up with a different coordinate.

Google's autocomplete and map controls did not directly provide the required distinction between zoom gestures and intentional location selection. Custom handlers were introduced for mouse and two-finger touch interactions so zooming could change the viewport without mutating the selected address location.

## Component and architecture approach

Shared components were designed around broader product use cases rather than a single page. This allowed the same foundations to support homepage, listing, detail, cart, and supporting journeys while remaining extensible for future requirements.

Nuxt 4 provides the application foundation for hybrid rendering:

```text
Incoming request
       |
       v
 Nuxt server rendering
       |
       v
Useful initial HTML
       |
       v
Client hydration and interaction
       |
       +--> Lazy components and below-fold content
       +--> Virtualized review lists
       +--> Carousel interaction
       +--> Address and map interaction
```

## Performance work

The migration focused on reducing initial work, preventing visual instability, and loading resources according to user need.

- Reduced bundle size through code splitting.
- Lazy-loaded pages and components not required for the initial view.
- Lazy-loaded below-the-fold images and content.
- Used preload and prefetch selectively for likely next resources and routes.
- Added skeleton states with stable dimensions to reduce CLS.
- Improved server- and client-rendering behaviour.
- Virtualized large review lists.
- Reduced unnecessary client-side rendering work.

These changes improved CLS, LCP, FCP, TBT, and INP. Lighthouse scores increased from 45 to 85+.

## Verified outcome

- Lighthouse score improved from 45 to 85+.
- CLS, LCP, FCP, TBT, and INP improved.
- The platform moved from a Vue 2 legacy foundation to Vue 3 and Nuxt 4.
- Reusable components and scalable patterns created a more maintainable base for feature development.

## Media to add later

- Homepage or PLP desktop screenshot
- PDP screenshot
- Cart screenshot using non-personal data
- Reviews module showing virtualized browsing
- Address map interaction recording
- Before-and-after Lighthouse reports, if safe to publish

Do not include customer information, saved addresses, transaction details, internal dashboards, source code, or confidential service names.
