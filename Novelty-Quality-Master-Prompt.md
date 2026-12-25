> Updated requirements override the original brief below. Use optional sizes, multiline descriptions and optional per-piece INR rates. Rates are private unless explicitly published per product. Keep Jute Bags and Carry Bags separate. Use the full-page image-first viewer and forest green theme.

# Novelty & Quality — master build prompt

Build a working, mobile-first product catalogue for Novelty & Quality, a manufacturer of bags and jute bags in Karol Bagh, New Delhi. The main visitor is a buyer choosing items for a conference, staff kit or promotional event, often browsing from WhatsApp on a phone. Make the path from a product photo to a specific enquiry short. Deliver working code, database migrations, photo storage, owner controls and tests. Never include prices, rates, discounts, payment, cart, checkout or price metadata, including in admin forms and structured data.

## Business identity

Use the business card as the source of truth. Spell the brand “Novelty & Quality”. Contact Diwakar Bhatia. Phone +91 98108 44321. WhatsApp +91 93138 08356. Email noveltyquality@gmail.com and noveltyquality01@gmail.com. Show 8742/14B Neem Chowk, Shidipura, Karol Bagh, New Delhi – 05 with a map search link. Do not claim a minimum order, ratings, delivery times, years in business or certifications. The card mentions ready stock. Only mark specific products ready when the owner confirms it.

## Original art direction and motion

Build a tactile showroom with warm ivory paper, dark navy navigation, brick red accents, a small stitched N&Q monogram, editorial serif headlines, restrained sans-serif controls and a studio-lit product hero. Keep the first product and main action above the fold. Use the following public readmes and pseudocode as design references. Create original layouts, text and interactions.

1. https://github.com/alagappan567/aarav-meera-wedding-showcase — use the entry doors and chapter lighting idea. Two navy panels with fine red stitching part in under a second. Never block visitors while heavy assets load.
2. https://github.com/alagappan567/bus-3d-ticket-booking-website-showcase — make swipes move between products, with arrows, counter and keyboard equivalents. A short drag returns to the original item. Preserve vertical scrolling.
3. https://github.com/alagappan567/shoe-showcase — keep the selected product and its identity through the hero, inspection and shortlist. On a richer motion pass, transition the same photographed item into the detail viewer using measured start and end bounds.
4. https://github.com/alagappan567/bayline-showcase — use the showroom lighting, depth and close inspection. Offer real detail photos, pinch or button zoom and video. Do not pretend a single image is a 360° scan. Only activate 3D orbit when the owner provides an actual model or turntable sequence.
5. https://github.com/alagappan567/kilnhouse-tin-can-playbook — adapt the multi-item builder into a shortlist. One enquiry includes all selected names and codes. Let users remove items freely.
6. Apply the ARUVI cloth idea selectively to handles, seams and a future textile reveal. For a future physics version use a pinned mesh with damping and touch input. Avoid distorting the printed product itself.

Prefer transforms, progressive image loading and short physically plausible easing. Disable motion for reduced-motion users. Pause off-screen animation, never hijack scrolling, and keep product browsing fully usable on budget Android devices. Treat these references as ideas, never as dependencies.

## Catalogue seed

Use stable IDs and unique editable codes. The following 29 entries are product types. Treat the codes as provisional until confirmed. Provide no invented product specifications.

- Work bags — Conference Bag, M.R. Bag, Brief Case, Portfolio Bag, Laptop Bag
- Travel — Travelling Bag, Overnighter Bag, Trolley Bag
- Jute & carry — Jute Bag, Carry Bags
- Office — Conference File Folder, Cheque Book Folder, Ticket Folder, Organiser, Card Holder, Visiting Card Holder, ATM Card Holder
- Gifts — Mug, Medal, Wooden Items, Gents Wallet, Leather Key Chain, Ball Pens
- Events — Balloons, Caps, Demo Tent, Garden Umbrella, T-Shirt, Lanyard (Dori)

## Customer flow

Show the logo, catalogue link, collection shortcuts, shortlist count and WhatsApp action. Hero copy starts with “Bags that mean business.” Feature owner-selected products. Label illustrative imagery clearly, and display “Photo on request” when there is no photograph. Never treat examples as real stock. Let visitors search by name, category and code, filter by ready stock, reset empty results, inspect a product and switch between ordered media. Display availability and description. Allow optional quantity, phone calls and a multi-product shortlist stored on this device. Never send automatically. Open https://wa.me/919313808356 with URL-encoded text such as “Hello Novelty & Quality, please share photos and availability for Conference Bag (NQ-101), quantity 100.” Keep the customer's final send under their control.

## Owner workflow and persistence

Use React and TypeScript with a server API. In ChatGPT Sites use the platform identity, Cloudflare D1 binding DB, and R2 binding BUCKET. Keep the first deployment owner-private. Require an explicit Set up admin action before sharing. Claim the singleton owner row atomically from the authenticated server identity. Never trust an email, client-side flag or user ID from the request body. Enforce ownership on every write, upload and hidden-media read. Reject cross-origin mutations. Outside Sites replace platform identity with a verified server session and pre-authorised owner. Never deploy an unclaimed store publicly.

Allow adding, editing, hiding and deleting products, managing categories, editing the hero copy, flagging featured products and marking ready stock, made to order, unavailable or check availability. Store stable ID, code, name, category, description, availability, visibility, featured flag and ordered media keys. Save revisions and reject stale changes. Keep binary files in object storage. Support drag or arrow reordering, preview, replacement and removal. First media is the cover. Compress images to WebP with longest side up to 1800 pixels. Permit up to 12 media per entry, MP4 up to 12 MB each. Reject invalid uploads server-side. Remove unreferenced media after a successful update. Plan expiry for abandoned uploads. Keep secrets and owner identifiers out of public responses.

## Acceptance checks

Run type checks and production build. Test concurrent setup attempts, unauthorised edits, invalid files, create and redisplay after refresh, hidden products and media, stale edits, ordering and deletion. Check actual hosted uploads after owner setup. At widths 360, 390, 768 and 1440 verify focus, swipe, zoom, scrolling, close controls and reduced motion. Confirm contact links against the business card. Test WhatsApp drafts without sending. Report any missing assets and unverified checks separately. Supply the source, editable instructions and private preview. Make public only after owner approval.
