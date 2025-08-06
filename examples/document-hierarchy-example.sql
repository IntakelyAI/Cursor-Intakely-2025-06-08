-- Document Hierarchy Example with Real UUIDs and Storage Provider Integration
-- This example demonstrates the complete document lifecycle from template to signed document

-- ============================================================================
-- STEP 1: SETUP - Create sample law firm and user
-- ============================================================================

-- Create a sample law firm (using real UUIDs)
INSERT INTO law_firm_profiles (
  law_firm_id,
  law_firm_name,
  description,
  number_of_attorneys,
  is_active
) VALUES (
  '550e8400-e29b-41d4-a716-446655440001',  -- Real UUID
  'Smith & Associates Law Firm',
  'Full-service law firm specializing in personal injury and family law',
  5,
  true
) ON CONFLICT (law_firm_id) DO NOTHING;

-- Create a sample user (attorney)
INSERT INTO user_profiles (
  user_profile_id,
  username,
  password_hash,
  law_firm_id,
  is_active
) VALUES (
  '550e8400-e29b-41d4-a716-446655440002',  -- Real UUID
  'sarah.johnson@smithlaw.com',
  'hashed_password_here',  -- In real implementation, use proper password hashing
  '550e8400-e29b-41d4-a716-446655440001',
  true
) ON CONFLICT (user_profile_id) DO NOTHING;

-- Create a sample client
INSERT INTO contacts (
  contact_id,
  first_name,
  last_name,
  email,
  phone_number,
  status
) VALUES (
  '550e8400-e29b-41d4-a716-446655440003',  -- Real UUID
  'John',
  'Doe',
  'john.doe@email.com',
  '+1-555-0123',
  'Active'
) ON CONFLICT (contact_id) DO NOTHING;

-- ============================================================================
-- STEP 2: CREATE DOCUMENT TEMPLATE
-- ============================================================================

-- Create a retainer agreement template
INSERT INTO document_templates (
  template_id,
  template_name,
  template_type,
  template_content,
  template_description,
  law_firm_id,
  created_by,
  is_active
) VALUES (
  '550e8400-e29b-41d4-a716-446655440004',  -- Real UUID
  'Standard Retainer Agreement',
  'Contract',
  'This Retainer Agreement (the "Agreement") is entered into between [CLIENT_NAME] (the "Client") and [LAW_FIRM_NAME] (the "Firm") on [EFFECTIVE_DATE].

1. SCOPE OF SERVICES
The Firm agrees to provide legal services in connection with [CASE_DESCRIPTION].

2. FEES AND PAYMENT
The Client agrees to pay the Firm a retainer fee of [RETAINER_AMOUNT] upon execution of this Agreement.

3. TERMINATION
Either party may terminate this Agreement with written notice.

4. GOVERNING LAW
This Agreement shall be governed by the laws of [JURISDICTION].

[CLIENT_SIGNATURE]                    [ATTORNEY_SIGNATURE]
Client                                 Attorney',
  'Standard retainer agreement template for new clients',
  '550e8400-e29b-41d4-a716-446655440001',
  '550e8400-e29b-41d4-a716-446655440002',
  true
) ON CONFLICT (template_id) DO NOTHING;

-- ============================================================================
-- STEP 3: CREATE DOCUMENT FROM TEMPLATE
-- ============================================================================

-- Create a specific retainer agreement for John Doe
INSERT INTO documents (
  document_id,
  document_name,
  document_type,
  document_status,
  template_id,
  law_firm_id,
  created_by,
  is_active
) VALUES (
  '550e8400-e29b-41d4-a716-446655440005',  -- Real UUID
  'Retainer Agreement - John Doe',
  'Contract',
  'draft',
  '550e8400-e29b-41d4-a716-446655440004',
  '550e8400-e29b-41d4-a716-446655440001',
  '550e8400-e29b-41d4-a716-446655440002',
  true
) ON CONFLICT (document_id) DO NOTHING;

-- ============================================================================
-- STEP 4: STORE DOCUMENT IN GOOGLE DRIVE
-- ============================================================================

-- Update document with Google Drive storage information
SELECT update_document_storage(
  '550e8400-e29b-41d4-a716-446655440005',  -- Real document UUID
  (SELECT provider_id FROM providers WHERE provider_name = 'Google Drive'),
  '/clients/john-doe-123/documents/retainer-agreement.pdf',
  '1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms',  -- Google Drive file ID
  'https://drive.google.com/file/d/1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms/view'
);

-- ============================================================================
-- STEP 5: CREATE DOCUMENT VERSION
-- ============================================================================

-- Create version 1 of the document
INSERT INTO document_versions (
  version_id,
  document_id,
  version_number,
  version_content,
  version_notes,
  created_by,
  is_active
) VALUES (
  '550e8400-e29b-41d4-a716-446655440006',  -- Real UUID
  '550e8400-e29b-41d4-a716-446655440005',
  1,
  'This Retainer Agreement (the "Agreement") is entered into between John Doe (the "Client") and Smith & Associates Law Firm (the "Firm") on January 15, 2025.

1. SCOPE OF SERVICES
The Firm agrees to provide legal services in connection with personal injury case.

2. FEES AND PAYMENT
The Client agrees to pay the Firm a retainer fee of $5,000 upon execution of this Agreement.

3. TERMINATION
Either party may terminate this Agreement with written notice.

4. GOVERNING LAW
This Agreement shall be governed by the laws of California.

John Doe                              Sarah Johnson
Client                                 Attorney',
  'Initial version of retainer agreement',
  '550e8400-e29b-41d4-a716-446655440002',
  true
) ON CONFLICT (version_id) DO NOTHING;

-- Store version in Google Drive
SELECT update_document_storage(
  '550e8400-e29b-41d4-a716-446655440006',  -- Real version UUID
  (SELECT provider_id FROM providers WHERE provider_name = 'Google Drive'),
  '/clients/john-doe-123/documents/versions/retainer-agreement-v1.pdf',
  '1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms_v1',
  'https://drive.google.com/file/d/1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms_v1/view'
);

-- ============================================================================
-- STEP 6: ADD DOCUMENT SIGNATURES
-- ============================================================================

-- Add client signature
INSERT INTO document_signatures (
  signature_id,
  document_id,
  signer_type,
  signer_name,
  signature_date,
  signature_method,
  signature_status,
  created_by
) VALUES (
  '550e8400-e29b-41d4-a716-446655440007',  -- Real UUID
  '550e8400-e29b-41d4-a716-446655440005',
  'client',
  'John Doe',
  '2025-01-15 14:30:00',
  'electronic',
  'signed',
  '550e8400-e29b-41d4-a716-446655440002'
) ON CONFLICT (signature_id) DO NOTHING;

-- Add attorney signature
INSERT INTO document_signatures (
  signature_id,
  document_id,
  signer_type,
  signer_name,
  signature_date,
  signature_method,
  signature_status,
  created_by
) VALUES (
  '550e8400-e29b-41d4-a716-446655440008',  -- Real UUID
  '550e8400-e29b-41d4-a716-446655440005',
  'attorney',
  'Sarah Johnson',
  '2025-01-15 15:00:00',
  'electronic',
  'signed',
  '550e8400-e29b-41d4-a716-446655440002'
) ON CONFLICT (signature_id) DO NOTHING;

-- Store signatures in Google Drive
SELECT update_document_storage(
  '550e8400-e29b-41d4-a716-446655440007',  -- Client signature UUID
  (SELECT provider_id FROM providers WHERE provider_name = 'Google Drive'),
  '/clients/john-doe-123/signatures/client-signature-john-doe.pdf',
  '1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms_client_sig',
  'https://drive.google.com/file/d/1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms_client_sig/view'
);

SELECT update_document_storage(
  '550e8400-e29b-41d4-a716-446655440008',  -- Attorney signature UUID
  (SELECT provider_id FROM providers WHERE provider_name = 'Google Drive'),
  '/clients/john-doe-123/signatures/attorney-signature-sarah-johnson.pdf',
  '1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms_attorney_sig',
  'https://drive.google.com/file/d/1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms_attorney_sig/view'
);

-- ============================================================================
-- STEP 7: LINK DOCUMENT TO CLIENT
-- ============================================================================

-- Link document to client
INSERT INTO document_client_link (
  link_id,
  document_id,
  contact_id,
  link_type,
  link_status,
  created_by
) VALUES (
  '550e8400-e29b-41d4-a716-446655440009',  -- Real UUID
  '550e8400-e29b-41d4-a716-446655440005',
  '550e8400-e29b-41d4-a716-446655440003',
  'primary',
  'active',
  '550e8400-e29b-41d4-a716-446655440002'
) ON CONFLICT (link_id) DO NOTHING;

-- ============================================================================
-- STEP 8: ADD DOCUMENT CATEGORY
-- ============================================================================

-- Create contract category
INSERT INTO document_categories (
  category_id,
  category_name,
  category_type,
  parent_category_id,
  law_firm_id,
  created_by
) VALUES (
  '550e8400-e29b-41d4-a716-446655440010',  -- Real UUID
  'Retainer Agreements',
  'Contract',
  NULL,
  '550e8400-e29b-41d4-a716-446655440001',
  '550e8400-e29b-41d4-a716-446655440002'
) ON CONFLICT (category_id) DO NOTHING;

-- ============================================================================
-- STEP 9: ADD DOCUMENT METADATA
-- ============================================================================

-- Add metadata for the document
INSERT INTO document_metadata (
  metadata_id,
  document_id,
  metadata_key,
  metadata_value,
  metadata_type,
  created_by
) VALUES 
  ('550e8400-e29b-41d4-a716-446655440011',  -- Real UUID
   '550e8400-e29b-41d4-a716-446655440005',
   'case_number',
   'PI-2025-001',
   'string',
   '550e8400-e29b-41d4-a716-446655440002'),
  
  ('550e8400-e29b-41d4-a716-446655440012',  -- Real UUID
   '550e8400-e29b-41d4-a716-446655440005',
   'retainer_amount',
   '5000',
   'number',
   '550e8400-e29b-41d4-a716-446655440002'),
  
  ('550e8400-e29b-41d4-a716-446655440013',  -- Real UUID
   '550e8400-e29b-41d4-a716-446655440005',
   'practice_area',
   'Personal Injury',
   'string',
   '550e8400-e29b-41d4-a716-446655440002')
ON CONFLICT (metadata_id) DO NOTHING;

-- ============================================================================
-- STEP 10: LOG DOCUMENT ACCESS
-- ============================================================================

-- Log document access
INSERT INTO document_access_logs (
  access_log_id,
  document_id,
  user_id,
  access_type,
  access_timestamp,
  ip_address,
  user_agent,
  created_by
) VALUES (
  '550e8400-e29b-41d4-a716-446655440014',  -- Real UUID
  '550e8400-e29b-41d4-a716-446655440005',
  '550e8400-e29b-41d4-a716-446655440002',
  'view',
  '2025-01-15 16:00:00',
  '192.168.1.100',
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
  '550e8400-e29b-41d4-a716-446655440002'
) ON CONFLICT (access_log_id) DO NOTHING;

-- ============================================================================
-- STEP 11: QUERY EXAMPLES
-- ============================================================================

-- Get all documents for John Doe
SELECT 
  d.document_name,
  d.document_type,
  d.document_status,
  p.provider_name as storage_provider,
  d.storage_path,
  d.storage_url
FROM documents d
LEFT JOIN providers p ON d.storage_provider_id = p.provider_id
JOIN document_client_link dcl ON d.document_id = dcl.document_id
WHERE dcl.contact_id = '550e8400-e29b-41d4-a716-446655440003'
AND d.is_deleted = false;

-- Get document storage information
SELECT * FROM get_document_storage_info('550e8400-e29b-41d4-a716-446655440005');

-- Get all documents stored in Google Drive
SELECT 
  d.document_name,
  d.document_type,
  d.storage_path,
  d.storage_url
FROM documents d
JOIN providers p ON d.storage_provider_id = p.provider_id
WHERE p.provider_name = 'Google Drive'
AND d.is_deleted = false;

-- Get document with all related information
SELECT 
  d.document_name,
  d.document_type,
  d.document_status,
  dt.template_name,
  dv.version_number,
  dv.version_content,
  p.provider_name as storage_provider,
  d.storage_path,
  d.storage_url,
  dm.metadata_key,
  dm.metadata_value
FROM documents d
LEFT JOIN document_templates dt ON d.template_id = dt.template_id
LEFT JOIN document_versions dv ON d.document_id = dv.document_id
LEFT JOIN providers p ON d.storage_provider_id = p.provider_id
LEFT JOIN document_metadata dm ON d.document_id = dm.document_id
WHERE d.document_id = '550e8400-e29b-41d4-a716-446655440005'
AND d.is_deleted = false;

-- ============================================================================
-- STEP 12: CLEANUP (Optional - for testing)
-- ============================================================================

-- Uncomment these lines to clean up test data
/*
DELETE FROM document_access_logs WHERE access_log_id = '550e8400-e29b-41d4-a716-446655440014';
DELETE FROM document_metadata WHERE metadata_id IN ('550e8400-e29b-41d4-a716-446655440011', '550e8400-e29b-41d4-a716-446655440012', '550e8400-e29b-41d4-a716-446655440013');
DELETE FROM document_client_link WHERE link_id = '550e8400-e29b-41d4-a716-446655440009';
DELETE FROM document_signatures WHERE signature_id IN ('550e8400-e29b-41d4-a716-446655440007', '550e8400-e29b-41d4-a716-446655440008');
DELETE FROM document_versions WHERE version_id = '550e8400-e29b-41d4-a716-446655440006';
DELETE FROM documents WHERE document_id = '550e8400-e29b-41d4-a716-446655440005';
DELETE FROM document_templates WHERE template_id = '550e8400-e29b-41d4-a716-446655440004';
DELETE FROM document_categories WHERE category_id = '550e8400-e29b-41d4-a716-446655440010';
DELETE FROM contact_basic_info WHERE contact_id = '550e8400-e29b-41d4-a716-446655440003';
DELETE FROM user_profiles WHERE user_profile_id = '550e8400-e29b-41d4-a716-446655440002';
DELETE FROM law_firm_profiles WHERE law_firm_id = '550e8400-e29b-41d4-a716-446655440001';
*/ 