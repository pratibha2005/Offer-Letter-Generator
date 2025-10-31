/*
  # Offer Letter Generator Schema

  1. New Tables
    - `offer_letters`
      - `id` (uuid, primary key)
      - `candidate_name` (text, required)
      - `designation` (text, required)
      - `department` (text, optional)
      - `start_date` (date, required)
      - `reporting_manager` (text, required)
      - `location` (text, required)
      - `salary` (text, required)
      - `salary_breakup` (text, optional)
      - `offer_expiry` (date, required)
      - `employee_id` (text, optional)
      - `notes` (text, optional)
      - `company_name` (text, required)
      - `company_address` (text, required)
      - `company_logo_url` (text, optional)
      - `signatory_name` (text, required)
      - `signatory_designation` (text, required)
      - `signatory_signature_url` (text, optional)
      - `footer_text` (text, optional)
      - `language` (text, default 'en')
      - `template_id` (text, default 'formal')
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

  2. Security
    - Enable RLS on `offer_letters` table
    - Add policies for public access (no auth required for this use case)
*/

CREATE TABLE IF NOT EXISTS offer_letters (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  candidate_name text NOT NULL,
  designation text NOT NULL,
  department text,
  start_date date NOT NULL,
  reporting_manager text NOT NULL,
  location text NOT NULL,
  salary text NOT NULL,
  salary_breakup text,
  offer_expiry date NOT NULL,
  employee_id text,
  notes text,
  company_name text NOT NULL,
  company_address text NOT NULL,
  company_logo_url text,
  signatory_name text NOT NULL,
  signatory_designation text NOT NULL,
  signatory_signature_url text,
  footer_text text,
  language text DEFAULT 'en',
  template_id text DEFAULT 'formal',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE offer_letters ENABLE ROW LEVEL SECURITY;

-- Allow public read access for demo purposes
CREATE POLICY "Allow public read access"
  ON offer_letters
  FOR SELECT
  TO anon
  USING (true);

-- Allow public insert for demo purposes
CREATE POLICY "Allow public insert"
  ON offer_letters
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_offer_letters_created_at ON offer_letters(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_offer_letters_candidate_name ON offer_letters(candidate_name);