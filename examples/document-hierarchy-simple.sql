-- Simplified Document Hierarchy Example
-- This example demonstrates the proper document structure and UUID requirements

-- ============================================================================
-- STEP 1: DEMONSTRATE CORRECT UUID USAGE
-- ============================================================================

-- ✅ CORRECT: Using real UUIDs
SELECT '550e8400-e29b-41d4-a716-446655440001'::uuid as correct_uuid;

-- ❌ WRONG: Using placeholder strings (this would cause an error)
-- SELECT 'contract-uuid'::uuid;  -- This would fail!

-- ============================================================================
-- STEP 2: DOCUMENT HIERARCHY STRUCTURE
-- ============================================================================

/*
Document Hierarchy:
1. document_templates (reusable templates with UUID)
2. documents (specific documents created from templates)
3. document_versions (version history)
4. document_signatures (signatures on documents)
*/

-- Example of proper document template creation
-- INSERT INTO document_templates (
--   template_id,           -- UUID generated automatically
--   template_name,
--   template_type,         -- 'Contract', 'Agreement', etc.
--   template_content,
--   law_firm_id
-- ) VALUES (
--   gen_random_uuid(),     -- Real UUID
--   'Standard Retainer Agreement',
--   'Contract',
--   'Template content here...',
--   'law-firm-uuid-here'
-- );

-- Example of proper document creation
-- INSERT INTO documents (
--   document_id,           -- UUID generated automatically
--   document_name,
--   document_type,         -- References template_type
--   template_id,           -- Links to document_templates
--   law_firm_id
-- ) VALUES (
--   gen_random_uuid(),     -- Real UUID
--   'Retainer Agreement for John Doe',
--   'Contract',
--   'template-uuid-here',
--   'law-firm-uuid-here'
-- );

-- ============================================================================
-- STEP 3: STORAGE PROVIDER INTEGRATION
-- ============================================================================

-- Example of updating document storage (with real UUIDs)
-- SELECT update_document_storage(
--   '550e8400-e29b-41d4-a716-446655440005',  -- Real document UUID
--   (SELECT provider_id FROM providers WHERE provider_name = 'Google Drive'),
--   '/clients/john-doe-123/documents/retainer-agreement.pdf',
--   '1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms',  -- Google Drive file ID
--   'https://drive.google.com/file/d/1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms/view'
-- );

-- ============================================================================
-- STEP 4: QUERY EXAMPLES
-- ============================================================================

-- Example: Get all documents for a client (with real UUIDs)
/*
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
WHERE dcl.contact_id = '550e8400-e29b-41d4-a716-446655440003'  -- Real client UUID
AND d.is_deleted = false;
*/

-- Example: Get document storage information
/*
SELECT * FROM get_document_storage_info('550e8400-e29b-41d4-a716-446655440005');
*/

-- Example: Get all documents stored in Google Drive
/*
SELECT 
  d.document_name,
  d.document_type,
  d.storage_path,
  d.storage_url
FROM documents d
JOIN providers p ON d.storage_provider_id = p.provider_id
WHERE p.provider_name = 'Google Drive'
AND d.is_deleted = false;
*/

-- ============================================================================
-- STEP 5: DOCUMENT TYPE VALUES
-- ============================================================================

-- Valid document type values (VARCHAR strings, not UUIDs):
SELECT 'Contract' as document_type UNION ALL
SELECT 'Agreement' UNION ALL
SELECT 'Letter' UNION ALL
SELECT 'Memo' UNION ALL
SELECT 'Custom' UNION ALL
SELECT 'Retainer' UNION ALL
SELECT 'Engagement Letter' UNION ALL
SELECT 'Evidence' UNION ALL
SELECT 'Court Filing' UNION ALL
SELECT 'Pleading' UNION ALL
SELECT 'Client Form' UNION ALL
SELECT 'Transcript' UNION ALL
SELECT 'Invoice' UNION ALL
SELECT 'Internal Memo' UNION ALL
SELECT 'Legal Brief' UNION ALL
SELECT 'AI Generated' UNION ALL
SELECT 'Other';

-- ============================================================================
-- STEP 6: KEY POINTS SUMMARY
-- ============================================================================

/*
KEY POINTS:

1. UUID Requirements:
   ✅ Use real UUIDs: '550e8400-e29b-41d4-a716-446655440005'
   ❌ Never use: 'contract-uuid' (causes UUID syntax error)

2. Document Type vs Templates:
   - Document Type: VARCHAR field ('Contract', 'Agreement', etc.)
   - Document Templates: Separate table with UUID primary keys
   - Relationship: documents.template_id → document_templates.template_id

3. Storage Provider Integration:
   - All document tables include storage provider references
   - Support for 8 major storage providers
   - Provider-specific metadata and security features

4. Document Hierarchy:
   Templates → Documents → Versions → Signatures
*/

-- ============================================================================
-- STEP 7: COMMON MISTAKES TO AVOID
-- ============================================================================

/*
❌ WRONG - Using placeholder UUIDs:
SELECT update_document_storage(
  'contract-uuid',  -- ERROR: invalid input syntax for type uuid
  provider_uuid,
  storage_path,
  storage_file_id,
  storage_url
);

✅ CORRECT - Using real UUIDs:
SELECT update_document_storage(
  '550e8400-e29b-41d4-a716-446655440005',  -- Real UUID
  provider_uuid,
  storage_path,
  storage_file_id,
  storage_url
);

❌ WRONG - Confusing document_type with templates:
CREATE TABLE contracts (...);  -- Don't create separate tables for each type
CREATE TABLE agreements (...);

✅ CORRECT - Using document_type field:
INSERT INTO documents (
  document_id,
  document_name,
  document_type,  -- 'Contract', 'Agreement', etc.
  template_id,    -- References document_templates
  law_firm_id
) VALUES (
  gen_random_uuid(),
  'Retainer Agreement for John Doe',
  'Contract',     -- Document type as string
  'template-uuid-here',
  'law-firm-uuid-here'
);
*/ 