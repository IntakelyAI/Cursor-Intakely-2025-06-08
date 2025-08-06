-- =========================
-- Standard Fields Template for Business Tables
-- =========================

/*
This template contains the standard fields that should be included in all business-related tables.
To use this template:
1. Copy the fields section into your table definition
2. Replace [table_name] in the indexes with your actual table name
3. Adjust any field constraints or defaults as needed for your specific use case
*/

-- Required Helper Functions
CREATE OR REPLACE FUNCTION add_constraint_if_not_exists(
    table_name text,
    constraint_name text,
    constraint_definition text
) RETURNS void AS $$
BEGIN
    IF NOT EXISTS (
        SELECT 1
        FROM pg_constraint
        WHERE conname = constraint_name
    ) THEN
        EXECUTE format('ALTER TABLE %I ADD CONSTRAINT %I %s',
            table_name,
            constraint_name,
            constraint_definition
        );
    END IF;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION trigger_set_timestamp()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;


-- Standard Fields Section
    -- Core Fields
    law_firm_id UUID REFERENCES law_firm_profiles(law_firm_id),
    ai_agent_id UUID REFERENCES ai_agents_profile(ai_agent_id),  -- The AI agent handling this record
    
    -- Voice AI Interaction Fields
    ai_agent_voice_interaction_id UUID,  -- Reference to voice_interactions table
    ai_agent_voice_processing_status VARCHAR(20) DEFAULT 'pending',
    ai_agent_voice_confidence_score DECIMAL(3,2),
    ai_agent_voice_language_detected VARCHAR(10),
    ai_agent_voice_instruction_summary TEXT,  -- AI's understanding of the voice command
    ai_agent_voice_response_type VARCHAR(20),  -- 'chat', 'document', 'voice'
    ai_agent_voice_response_reference UUID,  -- Reference to the generated response
    
    -- AI Processing Fields
    ai_agent_processing_status VARCHAR(20) DEFAULT 'pending',
    ai_agent_confidence_score DECIMAL(5,2),
    ai_agent_processing_notes TEXT,
    ai_agent_suggested_changes JSONB,  -- For tracking AI-suggested modifications
    ai_agent_last_processed_at TIMESTAMPTZ,
    
    -- Confidentiality and Retention
    confidentiality_level VARCHAR(20) DEFAULT 'Standard',
    retention_category VARCHAR(30) DEFAULT 'Standard',
    retention_period INTERVAL,  -- How long the record should be retained
    retention_basis VARCHAR(50),  -- Legal basis for retention (e.g., 'GDPR', 'Legal Requirement', 'Business Need')
    retention_review_date DATE,  -- When the retention should be reviewed
    legal_hold_status VARCHAR(20) DEFAULT 'none',  -- 'none', 'active', 'pending_release'
    legal_hold_reason TEXT,  -- Reason for legal hold
    legal_hold_placed_by UUID REFERENCES user_profiles(user_profile_id),
    legal_hold_placed_at TIMESTAMPTZ,
    legal_hold_release_date DATE,
    data_classification VARCHAR(20) DEFAULT 'standard',  -- 'standard', 'sensitive', 'restricted', 'public'
    data_jurisdiction VARCHAR(50),  -- Legal jurisdiction governing the data
    data_protection_level VARCHAR(20),  -- Level of data protection required
 
    -- MetaData and Status
    is_active BOOLEAN DEFAULT true,
    is_deleted BOOLEAN DEFAULT false,
    is_archived BOOLEAN DEFAULT false,  -- Whether the record is archived
    archive_reason VARCHAR(100),  -- Reason for archiving (e.g., 'GDPR Compliance', 'Legal Hold', 'Business Policy')
    archive_date TIMESTAMPTZ,  -- When the record was archived
    archive_review_date DATE,  -- When the archive status should be reviewed
    deleted_at TIMESTAMPTZ,
    deleted_by UUID REFERENCES user_profiles(user_profile_id),
    deletion_reason TEXT,
    deletion_approval_required BOOLEAN DEFAULT true,  -- Whether deletion requires approval
    deletion_approval_status VARCHAR(20) DEFAULT 'pending',  -- 'pending', 'approved', 'rejected'
    deletion_approval_by UUID REFERENCES user_profiles(user_profile_id),
    deletion_approval_at TIMESTAMPTZ,

    -- Standard Audit Fields
    created_by UUID REFERENCES user_profiles(user_profile_id),
    modified_by UUID REFERENCES user_profiles(user_profile_id),
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP;

-- Standard Constraints Section
DO $$
BEGIN
    -- Voice Processing Status Check
    PERFORM add_constraint_if_not_exists('[table_name]', 'chk_ai_agent_voice_processing_status',
        'CHECK (ai_agent_voice_processing_status IN (''pending'', ''processing'', ''completed'', ''failed'', ''requires_human_review''))');
    
    -- Voice Confidence Score Check
    PERFORM add_constraint_if_not_exists('[table_name]', 'chk_ai_agent_voice_confidence_score',
        'CHECK (ai_agent_voice_confidence_score IS NULL OR (ai_agent_voice_confidence_score >= 0 AND ai_agent_voice_confidence_score <= 1))');
    
    -- AI Processing Status Check
    PERFORM add_constraint_if_not_exists('[table_name]', 'chk_ai_agent_processing_status',
        'CHECK (ai_agent_processing_status IN (''pending'', ''processing'', ''completed'', ''failed'', ''requires_human_review''))');
    
    -- AI Confidence Score Check
    PERFORM add_constraint_if_not_exists('[table_name]', 'chk_ai_agent_confidence_score',
        'CHECK (ai_agent_confidence_score IS NULL OR (ai_agent_confidence_score >= 0 AND ai_agent_confidence_score <= 100))');
    
    -- Voice Response Type Check
    PERFORM add_constraint_if_not_exists('[table_name]', 'chk_ai_agent_voice_response_type',
        'CHECK (ai_agent_voice_response_type IN (''chat'', ''document'', ''voice'', ''mixed''))');
    
    -- Confidentiality Level Check
    PERFORM add_constraint_if_not_exists('[table_name]', 'chk_confidentiality_level',
        'CHECK (confidentiality_level IN (''public'', ''standard'', ''confidential'', ''attorney_client''))');
    
    -- Data Classification Check
    PERFORM add_constraint_if_not_exists('[table_name]', 'chk_data_classification',
        'CHECK (data_classification IN (''standard'', ''sensitive'', ''restricted'', ''public''))');
    
    -- Data Protection Level Check
    PERFORM add_constraint_if_not_exists('[table_name]', 'chk_data_protection_level',
        'CHECK (data_protection_level IN (''basic'', ''enhanced'', ''strict'', ''custom''))');
    
    -- Legal Hold Status Check
    PERFORM add_constraint_if_not_exists('[table_name]', 'chk_legal_hold_status',
        'CHECK (legal_hold_status IN (''none'', ''active'', ''pending_release''))');
    
    -- Deletion Approval Status Check
    PERFORM add_constraint_if_not_exists('[table_name]', 'chk_deletion_approval_status',
        'CHECK (deletion_approval_status IN (''pending'', ''approved'', ''rejected''))');
    
    -- Data Retention Category Check
    PERFORM add_constraint_if_not_exists('[table_name]', 'chk_retention_category',
        'CHECK (retention_category IN (''permanent'', ''long_term'', ''standard'', ''short_term''))');
    
    -- Archive Status Check
    PERFORM add_constraint_if_not_exists('[table_name]', 'chk_archive_status',
        'CHECK (NOT (is_archived AND is_deleted))');
    
    -- Retention Basis Check
    PERFORM add_constraint_if_not_exists('[table_name]', 'chk_retention_basis',
        'CHECK (retention_basis IN (''GDPR'', ''Legal Requirement'', ''Business Need'', ''Contractual Obligation'', ''Regulatory Compliance'', ''Attorney-Client Privilege'', ''Court Order'', ''Statutory Requirement''))');
END $$;

-- Standard Indexes Section
CREATE INDEX IF NOT EXISTS idx_[table_name]_law_firm ON [table_name](law_firm_id);
CREATE INDEX IF NOT EXISTS idx_[table_name]_ai_agent ON [table_name](ai_agent_id);
CREATE INDEX IF NOT EXISTS idx_[table_name]_ai_agent_voice_interaction ON [table_name](ai_agent_voice_interaction_id);
CREATE INDEX IF NOT EXISTS idx_[table_name]_ai_agent_voice_status ON [table_name](ai_agent_voice_processing_status);
CREATE INDEX IF NOT EXISTS idx_[table_name]_ai_agent_processing_status ON [table_name](ai_agent_processing_status);
CREATE INDEX IF NOT EXISTS idx_[table_name]_confidentiality ON [table_name](confidentiality_level);
CREATE INDEX IF NOT EXISTS idx_[table_name]_retention ON [table_name](retention_category);
CREATE INDEX IF NOT EXISTS idx_[table_name]_archive ON [table_name](is_archived, archive_date);
CREATE INDEX IF NOT EXISTS idx_[table_name]_retention_review ON [table_name](retention_review_date);
CREATE INDEX IF NOT EXISTS idx_[table_name]_archive_review ON [table_name](archive_review_date);
CREATE INDEX IF NOT EXISTS idx_[table_name]_legal_hold ON [table_name](legal_hold_status, legal_hold_placed_at);
CREATE INDEX IF NOT EXISTS idx_[table_name]_data_classification ON [table_name](data_classification);
CREATE INDEX IF NOT EXISTS idx_[table_name]_data_jurisdiction ON [table_name](data_jurisdiction);
CREATE INDEX IF NOT EXISTS idx_[table_name]_deletion ON [table_name](is_deleted, deleted_at);
CREATE INDEX IF NOT EXISTS idx_[table_name]_created ON [table_name](created_at);
CREATE INDEX IF NOT EXISTS idx_[table_name]_updated ON [table_name](updated_at);

-- Standard RLS Policy
ALTER TABLE [table_name] ENABLE ROW LEVEL SECURITY;

CREATE POLICY [table_name]_law_firm_access ON [table_name]
    FOR ALL
    USING (law_firm_id = (auth.jwt() ->> 'law_firm_id')::uuid);

-- Standard Trigger for Updated At
CREATE TRIGGER set_timestamp_[table_name]
    BEFORE UPDATE ON [table_name]
    FOR EACH ROW
    EXECUTE FUNCTION trigger_set_timestamp();

-- Add missing fields to intake_responses table

ALTER TABLE intake_responses
  ADD COLUMN IF NOT EXISTS response_type VARCHAR(50) DEFAULT 'Question Response';

ALTER TABLE intake_responses
  ADD COLUMN IF NOT EXISTS response_metadata JSONB;

ALTER TABLE intake_responses
  ADD COLUMN IF NOT EXISTS response_timestamp TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP;

ALTER TABLE intake_responses
  ADD COLUMN IF NOT EXISTS is_qualified BOOLEAN DEFAULT FALSE; 