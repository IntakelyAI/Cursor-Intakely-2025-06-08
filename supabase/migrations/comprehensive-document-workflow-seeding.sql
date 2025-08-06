-- Comprehensive Document Management System Seeding
-- Integrates with complete CRM workflow: Lead -> Contact -> User -> Client -> Document
-- This script demonstrates the full legal document lifecycle with proper relationships

-- ============================================================================
-- PRE-SEEDING VALIDATION AND FEEDBACK
-- ============================================================================

DO $$
DECLARE
    existing_law_firm_count INTEGER;
    existing_practice_areas_count INTEGER;
    existing_users_count INTEGER;
    existing_leads_count INTEGER;
    existing_documents_count INTEGER;
BEGIN
    -- Check existing data
    SELECT COUNT(*) INTO existing_law_firm_count FROM law_firm_profiles WHERE law_firm_id = '550e8400-e29b-41d4-a716-446655440001';
    SELECT COUNT(*) INTO existing_practice_areas_count FROM practice_areas WHERE law_firm_id = '550e8400-e29b-41d4-a716-446655440001';
    SELECT COUNT(*) INTO existing_users_count FROM contact_user_profiles WHERE username IN ('sarah.johnson', 'michael.chen');
    SELECT COUNT(*) INTO existing_leads_count FROM lead_core WHERE lead_id = '550e8400-e29b-41d4-a716-446655440502';
    SELECT COUNT(*) INTO existing_documents_count FROM documents WHERE document_id = '550e8400-e29b-41d4-a716-446655440701';
    
    RAISE NOTICE '=== SEEDING VALIDATION REPORT ===';
    RAISE NOTICE 'Law Firm (Summit Legal Group): %', CASE WHEN existing_law_firm_count > 0 THEN 'EXISTS' ELSE 'WILL CREATE' END;
    RAISE NOTICE 'Practice Areas: %', CASE WHEN existing_practice_areas_count > 0 THEN 'EXIST' ELSE 'WILL CREATE' END;
    RAISE NOTICE 'Staff Users: %', CASE WHEN existing_users_count > 0 THEN 'EXIST' ELSE 'WILL CREATE' END;
    RAISE NOTICE 'Lead Records: %', CASE WHEN existing_leads_count > 0 THEN 'EXIST' ELSE 'WILL CREATE' END;
    RAISE NOTICE 'Documents: %', CASE WHEN existing_documents_count > 0 THEN 'EXIST' ELSE 'WILL CREATE' END;
    RAISE NOTICE '================================';
    
    -- Warn about existing data
    IF existing_law_firm_count > 0 OR existing_practice_areas_count > 0 OR existing_users_count > 0 THEN
        RAISE NOTICE 'WARNING: Some data already exists. The script will skip existing records and continue with new ones.';
        RAISE NOTICE 'To start fresh, consider clearing existing data first.';
    END IF;
END $$;

-- ============================================================================
-- STEP 1: SEED FOUNDATIONAL DATA
-- ============================================================================

-- Create law firm
INSERT INTO law_firm_profiles (
  law_firm_id,
  law_firm_name,
  is_active
) VALUES (
  '550e8400-e29b-41d4-a716-446655440001',
  'Summit Legal Group',
  true
) ON CONFLICT (law_firm_id) DO NOTHING;

-- Create practice area hierarchy entries first
INSERT INTO practice_area_hierarchy (
  practice_area_hierarchy_id,
  practice_area_hierarchy_name,
  description,
  law_firm_id,
  is_active
) VALUES 
  ('550e8400-e29b-41d4-a716-446655440111', 'Personal Injury', 'Personal injury and accident cases', '550e8400-e29b-41d4-a716-446655440001', true),
  ('550e8400-e29b-41d4-a716-446655440112', 'Family Law', 'Divorce, custody, and family matters', '550e8400-e29b-41d4-a716-446655440001', true),
  ('550e8400-e29b-41d4-a716-446655440113', 'Criminal Defense', 'Criminal defense and DUI cases', '550e8400-e29b-41d4-a716-446655440001', true)
ON CONFLICT (practice_area_hierarchy_name) DO NOTHING;

-- Create practice areas with hierarchy references
INSERT INTO practice_areas (
  practice_area_id,
  name,
  description,
  practice_area_hierarchy_id,
  law_firm_id,
  confidentiality_level,
  retention_category,
  data_classification,
  specialization_level,
  practice_type,
  is_active
) VALUES 
  ('550e8400-e29b-41d4-a716-446655440101', 'Personal Injury', 'Personal injury and accident cases', 
   (SELECT practice_area_hierarchy_id FROM practice_area_hierarchy WHERE practice_area_hierarchy_name = 'Personal Injury' LIMIT 1), 
   '550e8400-e29b-41d4-a716-446655440001', 'standard', 'standard', 'standard', 'specialized', 'litigation', true),
  ('550e8400-e29b-41d4-a716-446655440102', 'Family Law', 'Divorce, custody, and family matters', 
   (SELECT practice_area_hierarchy_id FROM practice_area_hierarchy WHERE practice_area_hierarchy_name = 'Family Law' LIMIT 1), 
   '550e8400-e29b-41d4-a716-446655440001', 'standard', 'standard', 'standard', 'specialized', 'litigation', true),
  ('550e8400-e29b-41d4-a716-446655440103', 'Criminal Defense', 'Criminal defense and DUI cases', 
   (SELECT practice_area_hierarchy_id FROM practice_area_hierarchy WHERE practice_area_hierarchy_name = 'Criminal Defense' LIMIT 1), 
   '550e8400-e29b-41d4-a716-446655440001', 'standard', 'standard', 'standard', 'specialized', 'litigation', true)
ON CONFLICT (name, law_firm_id) DO NOTHING;

-- Create lead sources
INSERT INTO lead_sources (
  lead_source_id,
  lead_source_name,
  lead_source_description,
  lead_source_category,
  law_firm_id,
  confidentiality_level,
  retention_category,
  data_classification,
  is_active
) VALUES 
  ('550e8400-e29b-41d4-a716-446655440201', 'Website', 'Firm website inquiries', 'Online', '550e8400-e29b-41d4-a716-446655440001', 'standard', 'standard', 'standard', true),
  ('550e8400-e29b-41d4-a716-446655440202', 'Referral', 'Client and attorney referrals', 'Referral', '550e8400-e29b-41d4-a716-446655440001', 'standard', 'standard', 'standard', true),
  ('550e8400-e29b-41d4-a716-446655440203', 'Social Media', 'Social media advertising', 'Social Media', '550e8400-e29b-41d4-a716-446655440001', 'standard', 'standard', 'standard', true)
ON CONFLICT (lead_source_id) DO NOTHING;

-- Create lead statuses
INSERT INTO lead_status (
  lead_status_id,
  lead_status_name,
  lead_status_description,
  law_firm_id,
  confidentiality_level,
  retention_category,
  data_classification,
  is_active
) VALUES 
  ('550e8400-e29b-41d4-a716-446655440301', 'New', 'New lead received', '550e8400-e29b-41d4-a716-446655440001', 'standard', 'standard', 'standard', true),
  ('550e8400-e29b-41d4-a716-446655440302', 'Contacted', 'Initial contact made', '550e8400-e29b-41d4-a716-446655440001', 'standard', 'standard', 'standard', true),
  ('550e8400-e29b-41d4-a716-446655440303', 'Qualified', 'Lead qualified for services', '550e8400-e29b-41d4-a716-446655440001', 'standard', 'standard', 'standard', true),
  ('550e8400-e29b-41d4-a716-446655440304', 'Converted', 'Lead converted to client', '550e8400-e29b-41d4-a716-446655440001', 'standard', 'standard', 'standard', true)
ON CONFLICT (lead_status_id) DO NOTHING;

-- ============================================================================
-- STEP 2: CREATE STAFF USERS
-- ============================================================================

-- Create attorney contact
INSERT INTO contact_basic_info (
  contact_id,
  first_name,
  last_name,
  email,
  law_firm_id,
  is_active
) VALUES (
  '550e8400-e29b-41d4-a716-446655440401',  -- Attorney contact
  'Sarah',
  'Johnson',
  'sarah.johnson@summitlegal.com',
  '550e8400-e29b-41d4-a716-446655440001',
  true
) ON CONFLICT (contact_id) DO NOTHING;

-- Create attorney user profile with better conflict handling
DO $$
BEGIN
    -- Check if user already exists
    IF EXISTS (SELECT 1 FROM contact_user_profiles WHERE username = 'sarah.johnson') THEN
        RAISE NOTICE 'User "sarah.johnson" already exists - skipping attorney user creation';
    ELSE
        INSERT INTO contact_user_profiles (
          user_profile_id,
          contact_id,
          username,
          password_hash,
          law_firm_id,
          role,
          is_active
        ) VALUES (
          '550e8400-e29b-41d4-a716-446655440402',  -- Attorney user
          '550e8400-e29b-41d4-a716-446655440401',
          'sarah.johnson',
          '$2b$10$hashedpasswordhere',
          '550e8400-e29b-41d4-a716-446655440001',
          'attorney',
          true
        );
        RAISE NOTICE 'Created attorney user: sarah.johnson';
    END IF;
END $$;

-- Create paralegal contact
INSERT INTO contact_basic_info (
  contact_id,
  first_name,
  last_name,
  email,
  law_firm_id,
  is_active
) VALUES (
  '550e8400-e29b-41d4-a716-446655440403',  -- Paralegal contact
  'Michael',
  'Chen',
  'michael.chen@summitlegal.com',
  '550e8400-e29b-41d4-a716-446655440001',
  true
) ON CONFLICT (contact_id) DO NOTHING;

-- Create paralegal user profile with better conflict handling
DO $$
BEGIN
    -- Check if user already exists
    IF EXISTS (SELECT 1 FROM contact_user_profiles WHERE username = 'michael.chen') THEN
        RAISE NOTICE 'User "michael.chen" already exists - skipping paralegal user creation';
    ELSE
        INSERT INTO contact_user_profiles (
          user_profile_id,
          contact_id,
          username,
          password_hash,
          law_firm_id,
          role,
          is_active
        ) VALUES (
          '550e8400-e29b-41d4-a716-446655440404',  -- Paralegal user
          '550e8400-e29b-41d4-a716-446655440403',
          'michael.chen',
          '$2b$10$hashedpasswordhere',
          '550e8400-e29b-41d4-a716-446655440001',
          'paralegal',
          true
        );
        RAISE NOTICE 'Created paralegal user: michael.chen';
    END IF;
END $$;

-- ============================================================================
-- STEP 3: CREATE CLIENT CONTACTS WITH UNIQUE EMAILS
-- ============================================================================

-- Create client contacts with unique emails
INSERT INTO contact_basic_info (
  contact_id,
  first_name,
  last_name,
  email,
  law_firm_id,
  is_active
) VALUES 
  ('550e8400-e29b-41d4-a716-446655440501', 'John', 'Doe', 'john.doe.client1@email.com', '550e8400-e29b-41d4-a716-446655440001', true),
  ('550e8400-e29b-41d4-a716-446655440502', 'Jane', 'Smith', 'jane.smith.client2@email.com', '550e8400-e29b-41d4-a716-446655440001', true),
  ('550e8400-e29b-41d4-a716-446655440503', 'Robert', 'Johnson', 'robert.johnson.client3@email.com', '550e8400-e29b-41d4-a716-446655440001', true),
  ('550e8400-e29b-41d4-a716-446655440504', 'Emily', 'Davis', 'emily.davis.client4@email.com', '550e8400-e29b-41d4-a716-446655440001', true),
  ('550e8400-e29b-41d4-a716-446655440505', 'David', 'Wilson', 'david.wilson.client5@email.com', '550e8400-e29b-41d4-a716-446655440001', true)
ON CONFLICT (contact_id) DO NOTHING;

-- ============================================================================
-- STEP 4: CREATE COMMUNICATION PREFERENCES
-- ============================================================================

INSERT INTO contact_communication_preferences (
  communication_id,
  contact_id,
  entity_id,
  entity_type,
  primary_phone,
  secondary_phone,
  mobile_phone,
  work_phone,
  preferred_method,
  best_time_to_contact,
  time_zone,
  communication_notes,
  law_firm_id,
  is_active
) VALUES 
  ('550e8400-e29b-41d4-a716-446655440601', '550e8400-e29b-41d4-a716-446655440501', '550e8400-e29b-41d4-a716-446655440501', 'contact', '(555) 111-2222', '(555) 333-4444', '(555) 555-6666', '(555) 777-8888', 'phone', 'Morning (9AM-12PM)', 'Eastern (EST)', 'Prefers morning calls', '550e8400-e29b-41d4-a716-446655440001', true),
  ('550e8400-e29b-41d4-a716-446655440602', '550e8400-e29b-41d4-a716-446655440502', '550e8400-e29b-41d4-a716-446655440502', 'contact', '(555) 222-3333', '(555) 444-5555', '(555) 666-7777', '(555) 888-9999', 'email', 'Afternoon (1PM-5PM)', 'Central (CST)', 'Prefers email communication', '550e8400-e29b-41d4-a716-446655440001', true),
  ('550e8400-e29b-41d4-a716-446655440603', '550e8400-e29b-41d4-a716-446655440503', '550e8400-e29b-41d4-a716-446655440503', 'contact', '(555) 333-4444', '(555) 555-6666', '(555) 777-8888', '(555) 999-0000', 'text', 'Evening (6PM-9PM)', 'Pacific (PST)', 'Prefers text messages', '550e8400-e29b-41d4-a716-446655440001', true),
  ('550e8400-e29b-41d4-a716-446655440604', '550e8400-e29b-41d4-a716-446655440504', '550e8400-e29b-41d4-a716-446655440504', 'contact', '(555) 444-5555', '(555) 666-7777', '(555) 888-9999', '(555) 000-1111', 'video_call', 'Business Hours (9AM-5PM)', 'Mountain (MST)', 'Prefers video calls', '550e8400-e29b-41d4-a716-446655440001', true),
  ('550e8400-e29b-41d4-a716-446655440605', '550e8400-e29b-41d4-a716-446655440505', '550e8400-e29b-41d4-a716-446655440505', 'contact', '(555) 555-6666', '(555) 777-8888', '(555) 999-0000', '(555) 111-2222', 'in_person', 'Weekdays Only', 'Eastern (EST)', 'Prefers in-person meetings', '550e8400-e29b-41d4-a716-446655440001', true)
ON CONFLICT (communication_id) DO NOTHING;

-- ============================================================================
-- STEP 5: CREATE LEADS
-- ============================================================================

INSERT INTO lead_core (
  lead_id,
  contact_id,
  lead_source_id,
  lead_status_id,
  law_firm_id,
  lead_description,
  estimated_value,
  is_active
) VALUES 
  ('550e8400-e29b-41d4-a716-446655440701', '550e8400-e29b-41d4-a716-446655440501', 
   (SELECT lead_source_id FROM lead_sources WHERE lead_source_name = 'Website' LIMIT 1),
   (SELECT lead_status_id FROM lead_status WHERE lead_status_name = 'New' LIMIT 1),
   '550e8400-e29b-41d4-a716-446655440001', 'Personal injury case from car accident', 50000.00, true),
  ('550e8400-e29b-41d4-a716-446655440702', '550e8400-e29b-41d4-a716-446655440502', 
   (SELECT lead_source_id FROM lead_sources WHERE lead_source_name = 'Referral' LIMIT 1),
   (SELECT lead_status_id FROM lead_status WHERE lead_status_name = 'Contacted' LIMIT 1),
   '550e8400-e29b-41d4-a716-446655440001', 'Family law divorce case', 25000.00, true),
  ('550e8400-e29b-41d4-a716-446655440703', '550e8400-e29b-41d4-a716-446655440503', 
   (SELECT lead_source_id FROM lead_sources WHERE lead_source_name = 'Social Media' LIMIT 1),
   (SELECT lead_status_id FROM lead_status WHERE lead_status_name = 'Qualified' LIMIT 1),
   '550e8400-e29b-41d4-a716-446655440001', 'Criminal defense DUI case', 15000.00, true)
ON CONFLICT (lead_id) DO NOTHING;

-- ============================================================================
-- STEP 6: CREATE DOCUMENTS
-- ============================================================================

INSERT INTO documents (
  document_id,
  document_name,
  document_type,
  document_status,
  contact_id,
  law_firm_id,
  confidentiality_level,
  retention_category,
  is_active
) VALUES 
  ('550e8400-e29b-41d4-a716-446655440801', 'Personal Injury Complaint', 'Legal Document', 'Draft', '550e8400-e29b-41d4-a716-446655440501', '550e8400-e29b-41d4-a716-446655440001', 'confidential', 'extended', true),
  ('550e8400-e29b-41d4-a716-446655440802', 'Divorce Petition', 'Legal Document', 'Final', '550e8400-e29b-41d4-a716-446655440502', '550e8400-e29b-41d4-a716-446655440001', 'confidential', 'extended', true),
  ('550e8400-e29b-41d4-a716-446655440803', 'DUI Defense Strategy', 'Legal Document', 'Review', '550e8400-e29b-41d4-a716-446655440503', '550e8400-e29b-41d4-a716-446655440001', 'confidential', 'extended', true),
  ('550e8400-e29b-41d4-a716-446655440804', 'Client Intake Form', 'Form', 'Completed', '550e8400-e29b-41d4-a716-446655440504', '550e8400-e29b-41d4-a716-446655440001', 'standard', 'standard', true),
  ('550e8400-e29b-41d4-a716-446655440805', 'Retainer Agreement', 'Contract', 'Signed', '550e8400-e29b-41d4-a716-446655440505', '550e8400-e29b-41d4-a716-446655440001', 'confidential', 'extended', true)
ON CONFLICT (document_id) DO NOTHING;

-- ============================================================================
-- STEP 7: CREATE ADDRESSES
-- ============================================================================

INSERT INTO addresses (
  address_id,
  contact_id,
  entity_type,
  address_type,
  address_line1,
  city,
  state_province,
  postal_code,
  country,
  is_primary,
  law_firm_id,
  is_active
) VALUES 
  ('550e8400-e29b-41d4-a716-446655440901', '550e8400-e29b-41d4-a716-446655440501', 'contact', 'Home', '123 Main Street', 'New York', 'NY', '10001', 'United States', true, '550e8400-e29b-41d4-a716-446655440001', true),
  ('550e8400-e29b-41d4-a716-446655440902', '550e8400-e29b-41d4-a716-446655440502', 'contact', 'Home', '456 Oak Avenue', 'Los Angeles', 'CA', '90210', 'United States', true, '550e8400-e29b-41d4-a716-446655440001', true),
  ('550e8400-e29b-41d4-a716-446655440903', '550e8400-e29b-41d4-a716-446655440503', 'contact', 'Home', '789 Pine Road', 'Chicago', 'IL', '60601', 'United States', true, '550e8400-e29b-41d4-a716-446655440001', true),
  ('550e8400-e29b-41d4-a716-446655440904', '550e8400-e29b-41d4-a716-446655440504', 'contact', 'Home', '321 Elm Street', 'Houston', 'TX', '77001', 'United States', true, '550e8400-e29b-41d4-a716-446655440001', true),
  ('550e8400-e29b-41d4-a716-446655440905', '550e8400-e29b-41d4-a716-446655440505', 'contact', 'Home', '654 Maple Drive', 'Phoenix', 'AZ', '85001', 'United States', true, '550e8400-e29b-41d4-a716-446655440001', true)
ON CONFLICT (address_id) DO NOTHING;

-- ============================================================================
-- STEP 8: CREATE INTERACTIONS
-- ============================================================================

INSERT INTO contact_interactions (
  interaction_id,
  contact_id,
  interaction_type,
  interaction_details,
  law_firm_id,
  is_active,
  created_at
) VALUES 
  ('550e8400-e29b-41d4-a716-446655441001', '550e8400-e29b-41d4-a716-446655440501', 'Phone Call', 'Initial consultation call - client interested in personal injury case', '550e8400-e29b-41d4-a716-446655440001', true, CURRENT_TIMESTAMP - INTERVAL '2 days'),
  ('550e8400-e29b-41d4-a716-446655441002', '550e8400-e29b-41d4-a716-446655440502', 'Email', 'Sent divorce consultation information via email', '550e8400-e29b-41d4-a716-446655440001', true, CURRENT_TIMESTAMP - INTERVAL '1 day'),
  ('550e8400-e29b-41d4-a716-446655441003', '550e8400-e29b-41d4-a716-446655440503', 'In-Person Meeting', 'Office consultation for DUI case', '550e8400-e29b-41d4-a716-446655440001', true, CURRENT_TIMESTAMP),
  ('550e8400-e29b-41d4-a716-446655441004', '550e8400-e29b-41d4-a716-446655440504', 'Video Call', 'Virtual consultation for family law matter', '550e8400-e29b-41d4-a716-446655440001', true, CURRENT_TIMESTAMP - INTERVAL '3 days'),
  ('550e8400-e29b-41d4-a716-446655441005', '550e8400-e29b-41d4-a716-446655440505', 'Text Message', 'Follow-up text message about retainer agreement', '550e8400-e29b-41d4-a716-446655440001', true, CURRENT_TIMESTAMP - INTERVAL '1 day')
ON CONFLICT (interaction_id) DO NOTHING;

-- ============================================================================
-- STEP 9: CREATE LEAD INTERACTIONS
-- ============================================================================

-- Remove the broken lead_interactions insert (if it exists)
DELETE FROM lead_interactions WHERE interaction_id IN (
  '550e8400-e29b-41d4-a716-446655441101',
  '550e8400-e29b-41d4-a716-446655441102', 
  '550e8400-e29b-41d4-a716-446655441103'
);

-- Add the correct lead_interactions
INSERT INTO lead_interactions (
  interaction_id,
  lead_id,
  law_firm_id,
  contact_id,
  interaction_type,
  interaction_subject,
  interaction_content,
  is_active,
  created_at
) VALUES 
  ('550e8400-e29b-41d4-a716-446655441101', '550e8400-e29b-41d4-a716-446655440701', '550e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440501', 'Phone Call', 'Initial Contact', 'First contact with personal injury lead - client interested in pursuing case', true, CURRENT_TIMESTAMP - INTERVAL '5 days'),
  ('550e8400-e29b-41d4-a716-446655441102', '550e8400-e29b-41d4-a716-446655440702', '550e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440502', 'Email', 'Qualification Call', 'Qualified divorce case lead - client has strong case for custody', true, CURRENT_TIMESTAMP - INTERVAL '3 days'),
  ('550e8400-e29b-41d4-a716-446655441103', '550e8400-e29b-41d4-a716-446655440703', '550e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440503', 'Meeting', 'Consultation', 'DUI case consultation completed - first offense, clean record prior', true, CURRENT_TIMESTAMP - INTERVAL '1 day')
ON CONFLICT (interaction_id) DO NOTHING;

-- ============================================================================
-- STEP 10: CREATE LEAD NOTES
-- ============================================================================

-- Remove the broken lead_notes insert (if it exists)
DELETE FROM lead_notes WHERE note_id IN (
  '550e8400-e29b-41d4-a716-446655441201',
  '550e8400-e29b-41d4-a716-446655441202', 
  '550e8400-e29b-41d4-a716-446655441203'
);

-- Add the correct lead_notes (With Valid Note Types)
INSERT INTO lead_notes (
  note_id,
  lead_id,
  contact_id,
  note_content,
  note_type,
  law_firm_id,
  is_active
) VALUES 
  ('550e8400-e29b-41d4-a716-446655441201', '550e8400-e29b-41d4-a716-446655440701', '550e8400-e29b-41d4-a716-446655440501', 'Client has strong case for personal injury claim. Medical records available.', 'General', '550e8400-e29b-41d4-a716-446655440001', true),
  ('550e8400-e29b-41d4-a716-446655441202', '550e8400-e29b-41d4-a716-446655440702', '550e8400-e29b-41d4-a716-446655440502', 'Divorce case involves child custody and property division. Client is cooperative.', 'Legal', '550e8400-e29b-41d4-a716-446655440001', true),
  ('550e8400-e29b-41d4-a716-446655441203', '550e8400-e29b-41d4-a716-446655440703', '550e8400-e29b-41d4-a716-446655440503', 'DUI case - first offense. Client has clean driving record prior to incident.', 'General', '550e8400-e29b-41d4-a716-446655440001', true)
ON CONFLICT (note_id) DO NOTHING;

-- ============================================================================
-- POST-SEEDING VERIFICATION
-- ============================================================================

DO $$
DECLARE
    total_contacts INTEGER;
    total_leads INTEGER;
    total_documents INTEGER;
    total_interactions INTEGER;
BEGIN
    -- Count created records
    SELECT COUNT(*) INTO total_contacts FROM contact_basic_info WHERE law_firm_id = '550e8400-e29b-41d4-a716-446655440001';
    SELECT COUNT(*) INTO total_leads FROM lead_core WHERE law_firm_id = '550e8400-e29b-41d4-a716-446655440001';
    SELECT COUNT(*) INTO total_documents FROM documents WHERE law_firm_id = '550e8400-e29b-41d4-a716-446655440001';
    SELECT COUNT(*) INTO total_interactions FROM contact_interactions WHERE law_firm_id = '550e8400-e29b-41d4-a716-446655440001';
    
    RAISE NOTICE '=== SEEDING COMPLETION REPORT ===';
    RAISE NOTICE 'Total Contacts Created: %', total_contacts;
    RAISE NOTICE 'Total Leads Created: %', total_leads;
    RAISE NOTICE 'Total Documents Created: %', total_documents;
    RAISE NOTICE 'Total Interactions Created: %', total_interactions;
    RAISE NOTICE '================================';
    
    -- Verify data integrity
    IF total_contacts >= 5 AND total_leads >= 3 AND total_documents >= 5 THEN
        RAISE NOTICE '✅ Seeding completed successfully with comprehensive test data';
    ELSE
        RAISE NOTICE '⚠️ Some data may not have been created. Check for conflicts or errors.';
    END IF;
END $$;

-- ============================================================================
-- INTEGRATED QUERIES FOR WORKFLOW TRACKING
-- ============================================================================

-- Query 1: Lead to Client Conversion Pipeline (FIXED)
-- Shows the complete journey from lead to client with all interactions
SELECT 
    l.lead_id,
    c.first_name || ' ' || c.last_name as client_name,
    c.email as client_email,
    ls.lead_source_name,
    lst.lead_status_name,
    COUNT(li.interaction_id) as total_interactions,
    MAX(li.created_at) as last_interaction
FROM lead_core l
JOIN contact_basic_info c ON l.contact_id = c.contact_id
JOIN lead_sources ls ON l.lead_source_id = ls.lead_source_id
JOIN lead_status lst ON l.lead_status_id = lst.lead_status_id
LEFT JOIN lead_interactions li ON l.lead_id = li.lead_id
WHERE l.law_firm_id = '550e8400-e29b-41d4-a716-446655440001'
GROUP BY l.lead_id, c.first_name, c.last_name, c.email, ls.lead_source_name, lst.lead_status_name
ORDER BY l.lead_id;

-- Query 2: Document Workflow Status
-- Shows all documents with their current status and associated clients
SELECT 
    d.document_id,
    d.document_name,
    d.document_type,
    d.document_status,
    c.first_name || ' ' || c.last_name as client_name,
    d.confidentiality_level,
    d.retention_category
FROM documents d
JOIN contact_basic_info c ON d.contact_id = c.contact_id
WHERE d.law_firm_id = '550e8400-e29b-41d4-a716-446655440001'
ORDER BY d.document_status, d.document_name;

-- Query 3: Communication Preferences Summary
-- Shows client communication preferences for outreach planning
SELECT 
    c.first_name || ' ' || c.last_name as client_name,
    ccp.preferred_method,
    ccp.best_time_to_contact,
    ccp.time_zone,
    ccp.primary_phone,
    ccp.mobile_phone
FROM contact_basic_info c
JOIN contact_communication_preferences ccp ON c.contact_id = ccp.contact_id
WHERE c.law_firm_id = '550e8400-e29b-41d4-a716-446655440001'
ORDER BY ccp.preferred_method, c.last_name;

-- Query 4: Staff Workload and Case Assignment
-- Shows staff members and their assigned cases/interactions
SELECT 
    c.first_name || ' ' || c.last_name as staff_name,
    cup.role as staff_role,
    COUNT(ci.interaction_id) as total_interactions,
    COUNT(DISTINCT d.document_id) as documents_managed,
    COUNT(DISTINCT l.lead_id) as leads_assigned
FROM contact_basic_info c
JOIN contact_user_profiles cup ON c.contact_id = cup.contact_id
LEFT JOIN contact_interactions ci ON c.contact_id = ci.contact_id
LEFT JOIN documents d ON c.contact_id = d.contact_id
LEFT JOIN lead_core l ON c.contact_id = l.contact_id
WHERE c.law_firm_id = '550e8400-e29b-41d4-a716-446655440001'
GROUP BY c.first_name, c.last_name, cup.role
ORDER BY total_interactions DESC;

-- Query 5: Practice Area Performance
-- Shows practice areas and their associated cases/leads
SELECT 
    pa.name as practice_area,
    COUNT(DISTINCT l.lead_id) as total_leads,
    COUNT(DISTINCT d.document_id) as total_documents,
    AVG(l.estimated_value) as avg_case_value
FROM practice_areas pa
LEFT JOIN lead_core l ON pa.law_firm_id = l.law_firm_id
LEFT JOIN documents d ON pa.law_firm_id = d.law_firm_id
WHERE pa.law_firm_id = '550e8400-e29b-41d4-a716-446655440001'
GROUP BY pa.name, pa.practice_area_id
ORDER BY total_leads DESC;

-- ============================================================================
-- AUDIT TRAIL AND COMPLIANCE QUERIES
-- ============================================================================

-- Query 6: Document Retention Compliance
-- Shows documents approaching retention review dates
SELECT 
    d.document_name,
    d.document_type,
    d.retention_category,
    d.retention_review_date,
    c.first_name || ' ' || c.last_name as client_name,
    CASE 
        WHEN d.retention_review_date <= CURRENT_DATE + INTERVAL '30 days' THEN '⚠️ Review Due Soon'
        WHEN d.retention_review_date <= CURRENT_DATE + INTERVAL '90 days' THEN '📅 Review Due'
        ELSE '✅ Current'
    END as compliance_status
FROM documents d
JOIN contact_basic_info c ON d.contact_id = c.contact_id
WHERE d.law_firm_id = '550e8400-e29b-41d4-a716-446655440001'
ORDER BY d.retention_review_date;

-- Query 7: Client Communication History (FIXED)
-- Shows comprehensive communication history for each client
SELECT 
    c.first_name || ' ' || c.last_name as client_name,
    c.email,
    ccp.preferred_method,
    COUNT(ci.interaction_id) as total_interactions,
    MAX(ci.created_at) as last_contact,
    STRING_AGG(DISTINCT ci.interaction_type, ', ') as interaction_types
FROM contact_basic_info c
LEFT JOIN contact_communication_preferences ccp ON c.contact_id = ccp.contact_id
LEFT JOIN contact_interactions ci ON c.contact_id = ci.contact_id
WHERE c.law_firm_id = '550e8400-e29b-41d4-a716-446655440001'
GROUP BY c.first_name, c.last_name, c.email, ccp.preferred_method
ORDER BY total_interactions DESC;

-- ============================================================================
-- SUCCESS MESSAGE
-- ============================================================================

DO $$
BEGIN
    RAISE NOTICE '';
    RAISE NOTICE '🎉 COMPREHENSIVE DOCUMENT WORKFLOW SEEDING COMPLETED SUCCESSFULLY!';
    RAISE NOTICE '';
    RAISE NOTICE '✅ Created: Law Firm, Practice Areas, Lead Sources, Lead Statuses';
    RAISE NOTICE '✅ Created: Staff Users (Attorney + Paralegal)';
    RAISE NOTICE '✅ Created: 5 Client Contacts with Unique Emails';
    RAISE NOTICE '✅ Created: Communication Preferences for All Clients';
    RAISE NOTICE '✅ Created: 3 Leads with Different Statuses';
    RAISE NOTICE '✅ Created: 5 Documents with Various Statuses';
    RAISE NOTICE '✅ Created: Addresses for All Clients';
    RAISE NOTICE '✅ Created: Contact and Lead Interactions';
    RAISE NOTICE '✅ Created: Lead Notes and Case Assessments';
    RAISE NOTICE '';
    RAISE NOTICE '📊 The system now has comprehensive test data for:';
    RAISE NOTICE '   • Lead Management Pipeline';
    RAISE NOTICE '   • Document Workflow Tracking';
    RAISE NOTICE '   • Client Communication Preferences';
    RAISE NOTICE '   • Staff Workload Management';
    RAISE NOTICE '   • Practice Area Performance';
    RAISE NOTICE '   • Compliance and Audit Trails';
    RAISE NOTICE '';
    RAISE NOTICE '🔍 Run the integrated queries above to explore the data relationships!';
    RAISE NOTICE '';
END $$; 

-- Verify the lead_interactions were created correctly
SELECT 
  li.interaction_id,
  li.lead_id,
  li.contact_id,
  li.interaction_type,
  li.interaction_subject,
  li.interaction_content,
  c.first_name || ' ' || c.last_name as contact_name,
  l.lead_status_id
FROM lead_interactions li
JOIN contact_basic_info c ON li.contact_id = c.contact_id
JOIN lead_core l ON li.lead_id = l.lead_id
WHERE li.law_firm_id = '550e8400-e29b-41d4-a716-446655440001'
ORDER BY li.created_at DESC; 

-- Verify the lead_notes were created correctly
SELECT 
  ln.note_id,
  ln.lead_id,
  ln.contact_id,
  ln.note_content,
  ln.note_type,
  c.first_name || ' ' || c.last_name as contact_name
FROM lead_notes ln
JOIN contact_basic_info c ON ln.contact_id = c.contact_id
WHERE ln.law_firm_id = '550e8400-e29b-41d4-a716-446655440001'
ORDER BY ln.note_id; 

-- Complete Workflow Verification
SELECT 
    'Total Records' as metric,
    'Law Firm' as entity,
    COUNT(*) as count
FROM law_firm_profiles 
WHERE law_firm_id = '550e8400-e29b-41d4-a716-446655440001'

UNION ALL

SELECT 
    'Total Records' as metric,
    'Practice Areas' as entity,
    COUNT(*) as count
FROM practice_areas 
WHERE law_firm_id = '550e8400-e29b-41d4-a716-446655440001'

UNION ALL

SELECT 
    'Total Records' as metric,
    'Staff Contacts' as entity,
    COUNT(*) as count
FROM contact_basic_info 
WHERE law_firm_id = '550e8400-e29b-41d4-a716-446655440001'
AND contact_id IN ('550e8400-e29b-41d4-a716-446655440401', '550e8400-e29b-41d4-a716-446655440403')

UNION ALL

SELECT 
    'Total Records' as metric,
    'Client Contacts' as entity,
    COUNT(*) as count
FROM contact_basic_info 
WHERE law_firm_id = '550e8400-e29b-41d4-a716-446655440001'
AND contact_id IN ('550e8400-e29b-41d4-a716-446655440501', '550e8400-e29b-41d4-a716-446655440502', '550e8400-e29b-41d4-a716-446655440503', '550e8400-e29b-41d4-a716-446655440504', '550e8400-e29b-41d4-a716-446655440505')

UNION ALL

SELECT 
    'Total Records' as metric,
    'Leads' as entity,
    COUNT(*) as count
FROM lead_core 
WHERE law_firm_id = '550e8400-e29b-41d4-a716-446655440001'

UNION ALL

SELECT 
    'Total Records' as metric,
    'Documents' as entity,
    COUNT(*) as count
FROM documents 
WHERE law_firm_id = '550e8400-e29b-41d4-a716-446655440001'

UNION ALL

SELECT 
    'Total Records' as metric,
    'Lead Interactions' as entity,
    COUNT(*) as count
FROM lead_interactions 
WHERE law_firm_id = '550e8400-e29b-41d4-a716-446655440001'

UNION ALL

SELECT 
    'Total Records' as metric,
    'Lead Notes' as entity,
    COUNT(*) as count
FROM lead_notes 
WHERE law_firm_id = '550e8400-e29b-41d4-a716-446655440001'; 

-- Check Lead Interactions
SELECT 
    li.interaction_id,
    li.lead_id,
    c.first_name || ' ' || c.last_name as contact_name,
    li.interaction_type,
    li.interaction_subject,
    li.interaction_content,
    li.created_at,
    li.is_active
FROM lead_interactions li
JOIN contact_basic_info c ON li.contact_id = c.contact_id
WHERE li.law_firm_id = '550e8400-e29b-41d4-a716-446655440001'; 

-- Check Addresses
SELECT 
    a.address_id,
    c.first_name || ' ' || c.last_name as contact_name,
    a.address_type,
    a.address_line1,
    a.city,
    a.state_province,
    a.is_primary,
    a.is_active
FROM addresses a
JOIN contact_basic_info c ON a.contact_id = c.contact_id
WHERE a.law_firm_id = '550e8400-e29b-41d4-a716-446655440001'; 

-- Check Documents
SELECT 
    d.document_id,
    d.document_name,
    d.document_type,
    d.document_status,
    c.first_name || ' ' || c.last_name as client_name,
    d.confidentiality_level,
    d.retention_category,
    d.is_active
FROM documents d
JOIN contact_basic_info c ON d.contact_id = c.contact_id
WHERE d.law_firm_id = '550e8400-e29b-41d4-a716-446655440001'; 

-- Check Leads
SELECT 
    l.lead_id,
    c.first_name || ' ' || c.last_name as client_name,
    ls.lead_source_name,
    lst.lead_status_name,
    l.lead_description,
    l.estimated_value,
    l.is_active
FROM lead_core l
JOIN contact_basic_info c ON l.contact_id = c.contact_id
JOIN lead_sources ls ON l.lead_source_id = ls.lead_source_id
JOIN lead_status lst ON l.lead_status_id = lst.lead_status_id
WHERE l.law_firm_id = '550e8400-e29b-41d4-a716-446655440001'; 

-- Check Client Contacts
SELECT 
    contact_id,
    first_name,
    last_name,
    email,
    is_active
FROM contact_basic_info 
WHERE law_firm_id = '550e8400-e29b-41d4-a716-446655440001'
AND contact_id IN (
    '550e8400-e29b-41d4-a716-446655440501',
    '550e8400-e29b-41d4-a716-446655440502',
    '550e8400-e29b-41d4-a716-446655440503',
    '550e8400-e29b-41d4-a716-446655440504',
    '550e8400-e29b-41d4-a716-446655440505'
);

-- Check Communication Preferences
SELECT 
    ccp.communication_id,
    c.first_name || ' ' || c.last_name as contact_name,
    ccp.preferred_method,
    ccp.best_time_to_contact,
    ccp.is_active
FROM contact_communication_preferences ccp
JOIN contact_basic_info c ON ccp.contact_id = c.contact_id
WHERE ccp.law_firm_id = '550e8400-e29b-41d4-a716-446655440001'; 

-- Check Staff Contacts
SELECT 
    contact_id,
    first_name,
    last_name,
    email,
    is_active
FROM contact_basic_info 
WHERE law_firm_id = '550e8400-e29b-41d4-a716-446655440001'
AND contact_id IN (
    '550e8400-e29b-41d4-a716-446655440401',  -- Attorney
    '550e8400-e29b-41d4-a716-446655440403'   -- Paralegal
);

-- Check User Profiles
SELECT 
    cup.user_profile_id,
    cup.username,
    cup.role,
    cup.is_active,
    c.first_name || ' ' || c.last_name as full_name
FROM contact_user_profiles cup
JOIN contact_basic_info c ON cup.contact_id = c.contact_id
WHERE cup.law_firm_id = '550e8400-e29b-41d4-a716-446655440001'; 