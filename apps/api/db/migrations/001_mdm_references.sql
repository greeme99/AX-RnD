-- AX-R&D MDM 품목·거래처 기준정보 Projection 및 멱등 수신 테이블(MASTER_DATA_STANDARD Phase 3).
CREATE TABLE IF NOT EXISTS public.rnd_processed_events (
  event_id UUID PRIMARY KEY,
  event_type VARCHAR(200) NOT NULL,
  processed_at TIMESTAMPTZ(3) NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.mdm_item_references (
  mdm_item_id UUID PRIMARY KEY,
  item_code VARCHAR(50) NOT NULL UNIQUE,
  item_name VARCHAR(200) NOT NULL,
  item_type VARCHAR(30) NOT NULL DEFAULT 'PRODUCT',
  base_uom VARCHAR(16) NOT NULL DEFAULT 'EA',
  revision VARCHAR(20) NOT NULL DEFAULT 'A',
  status VARCHAR(20) NOT NULL DEFAULT 'ACTIVE',
  company_code VARCHAR(32) NOT NULL DEFAULT 'AX',
  source_version BIGINT NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ(3) NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.mdm_partner_references (
  mdm_partner_id UUID PRIMARY KEY,
  partner_code VARCHAR(50) NOT NULL UNIQUE,
  partner_name VARCHAR(200) NOT NULL,
  roles JSONB NOT NULL DEFAULT '[]'::jsonb,
  status VARCHAR(20) NOT NULL DEFAULT 'ACTIVE',
  company_code VARCHAR(32) NOT NULL DEFAULT 'AX',
  source_version BIGINT NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ(3) NOT NULL DEFAULT now()
);
