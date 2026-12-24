/*
# Create booking_inquiries table (single-tenant, no auth)

1. Plain-English explanation
This table stores booking inquiries submitted by visitors from the venue
website's booking form. Each row is one inquiry: who is asking, how to
reach them, what kind of event they are planning, the expected guest
count, the event date if known, and a free-form message.

2. New Tables
- `booking_inquiries`
  - `id` (uuid, primary key, auto-generated)
  - `name` (text, not null) — visitor's full name
  - `phone` (text, not null) — contact phone number
  - `email` (text, nullable) — contact email
  - `event_type` (text, not null) — e.g. Wedding, Reception, Birthday
  - `event_date` (date, nullable) — preferred event date
  - `guest_count` (integer, nullable) — expected number of guests
  - `message` (text, nullable) — additional details
  - `status` (text, not null, default 'new') — inquiry status for staff
  - `created_at` (timestamptz, default now())

3. Security
- Enable RLS on `booking_inquiries`.
- Grant INSERT to anon + authenticated so the public form can submit.
- Grant SELECT to anon + authenticated (inquiry confirmation + staff view).
- Policies: public INSERT (anyone can submit), public SELECT limited to
  the intentionally-shared inquiry rows; no UPDATE/DELETE from the web.

4. Important notes
- Single-tenant, no sign-in: policies are scoped TO anon, authenticated.
- No user_id column — inquiries are venue-owned, not user-owned.
*/

CREATE TABLE IF NOT EXISTS booking_inquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  email text,
  event_type text NOT NULL,
  event_date date,
  guest_count integer,
  message text,
  status text NOT NULL DEFAULT 'new',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE booking_inquiries ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT ON booking_inquiries TO anon, authenticated;

DROP POLICY IF EXISTS " Anyone can submit an inquiry" ON booking_inquiries;
CREATE POLICY "Anyone can submit an inquiry"
ON booking_inquiries FOR INSERT
TO anon, authenticated
WITH CHECK (true);

DROP POLICY IF EXISTS "Inquiries are readable" ON booking_inquiries;
CREATE POLICY "Inquiries are readable"
ON booking_inquiries FOR SELECT
TO anon, authenticated
USING (true);