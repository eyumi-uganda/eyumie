eYuMie PUBLIC STOREFRONT – BACKEND-READY BUILD

PUBLIC WEBSITE SCOPE
This package is strictly the customer-facing eYuMie storefront. It contains no
public staff portal, warehouse operations, barcode scanning, employee tools,
supplier records, internal stock movement or business-management screens.
Those sensitive systems must be developed separately and protected behind a
separate authenticated staff application and server-side authorization.

BACKEND CONNECTION
1. Create/choose your Supabase project.
2. Open supabase-config.js and replace the URL and anonKey placeholders with
'the Supabase Project URL and publishable/anon public key'. Never put a
service_role key, secret key, payment secret or database password in this file.
3. Review and run SUPABASE_PUBLIC_STOREFRONT_SETUP.sql in the Supabase SQL Editor.
4. Enable email authentication and configure the correct production redirect
URLs and email confirmation settings in Supabase Auth.
5. Add only customer-approved products to public.storefront_products and set
is_published=true. The browser reads only published rows and customer-safe
fields. Internal catalogue/inventory data must remain in private tables or a
separate private application.
6. Configure email delivery/automation for newsletter_subscribers. The public
form only records the email; it does not itself send marketing emails.
7. Test registration, email confirmation, sign-in, RLS and newsletter insert
using separate test accounts before launch.

WHAT IS WIRED IN THIS BUILD
- Supabase Auth sign-up and sign-in UI, when project configuration is supplied.
- Customer profile metadata captured at registration; SQL trigger creates a
  customer-owned profile row protected by RLS.
- Public product catalogue loading from storefront_products. If no backend is
  configured or the catalogue is unavailable, clearly labelled demo products
  remain as a preview fallback.
- Newsletter subscription insert (no public read access).
- Shopping cart persistence in the customer's browser only. This is not an
  authoritative order or payment record.

NOT YET LIVE / REQUIRES SEPARATE APPROVED INTEGRATION
- Real checkout, order creation, payment collection and payment verification.
- Customer order history, delivery tracking and transactional notifications.
- Email campaign sending and consent/unsubscribe management.
- Server-side catalogue administration and image storage.
- Production security review, abuse/rate limiting and monitoring.

SECURITY BOUNDARY
The public browser must never query internal warehouse, barcode, staff,
employee, supplier, stock movement, or management tables. Do not expose them
through public views, RPCs, policies, API endpoints or client-side bundles.
Use a separate staff application with role-based access, RLS, server-side
checks and audit logging when that private project is built. Supabase RLS is
mandatory; the anon/publishable key is not a substitute for RLS.

PRE-DEPLOYMENT
Use HTTPS; configure the exact domain and auth redirect URLs; verify every RLS
policy; test on mobile and desktop; check console/network errors; test email
confirmation and duplicate newsletter subscriptions; and do not accept real
payments until a provider integration and server-side verification are live.
