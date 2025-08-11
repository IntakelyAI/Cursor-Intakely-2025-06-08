# Comprehensive Database Documentation
## Intakely AI Legal CRM Database Schema

**Last Updated:** August 6, 2025  
**Version:** 2.0  
**Database:** Supabase PostgreSQL  

---

## 📋 Table of Contents

1. [Database Overview](#database-overview)
2. [Core Architecture](#core-architecture)
3. [Table Categories](#table-categories)
4. [Standardization Fields](#standardization-fields)
5. [Detailed Table Documentation](#detailed-table-documentation)
6. [Relationships & Foreign Keys](#relationships--foreign-keys)
7. [Indexes & Performance](#indexes--performance)
8. [Data Seeding Guidelines](#data-seeding-guidelines)
9. [AI Integration](#ai-integration)
10. [Security & Compliance](#security--compliance)
11. [Migration Guidelines](#migration-guidelines)

---

## 🏗️ Database Overview

The Intakely AI Legal CRM database is built on PostgreSQL with Supabase, designed for multi-tenant law firm management with AI-enabled features.

### Key Features:
- **Multi-tenant architecture** with `law_firm_id` isolation
- **AI-enabled fields** for voice processing and AI suggestions
- **Comprehensive audit trails** for compliance
- **Legal practice management** with confidentiality levels
- **Voice integration** for AI-powered workflows

### Database Statistics:
- **Total Tables:** 50+ tables across 8 modules
- **Primary Language:** PostgreSQL
- **Hosting:** Supabase Cloud
- **Backup:** Automated daily backups

---

## 🏛️ Core Architecture

### Multi-Tenant Design
Every table includes `law_firm_id` for tenant isolation:
```sql
law_firm_id UUID NOT NULL REFERENCES law_firm_profiles(law_firm_id) ON DELETE CASCADE
```

### AI-Enabled Standardization
All tables include mandatory AI and voice processing fields:
```sql
-- AI Support Fields
ai_suggested BOOLEAN DEFAULT FALSE,
ai_review_status VARCHAR(50) CHECK (ai_review_status IN ('Pending', 'Approved', 'Rejected')),
ai_suggested_changes JSONB,
voice_note_reference UUID,
ai_summary_from_voice TEXT,

-- Voice Integration Fields
voice_processing_status VARCHAR(20) CHECK (voice_processing_status IN ('Pending', 'Processing', 'Completed', 'Failed')),
voice_confidence_score DECIMAL(3,2) CHECK (voice_confidence_score BETWEEN 0.00 AND 1.00),
voice_language_detected VARCHAR(10)
```

### Audit Trail
Comprehensive audit trail for compliance:
```sql
created_by UUID NOT NULL REFERENCES user_profiles(user_id),
modified_by UUID REFERENCES user_profiles(user_id),
created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
```

---

## 📊 Table Categories

### 1. Core Contact & Entity Tables (12 tables)
- `contact_basic_info` - Primary contact information
- `emergency_contacts` - Emergency contact relationships
- `family_relationships` - Family relationship mapping
- `employment_details` - Employment information
- `contact_law_firm_associations` - Contact-firm relationships
- `contact_notes` - Contact-specific notes
- `contact_tags` - Contact tagging system
- `contact_imports` - Contact import tracking
- `contact_exports` - Contact export tracking
- `contact_merge_logs` - Contact merge history
- `contact_audit_logs` - Contact change tracking
- `contact_user_profiles` - User profile management
- `contact_user_roles` - User role assignments

### 2. Law Firm & Practice Tables (11 tables)
- `law_firm_profiles` - Law firm master data
- `law_firm_addresses` - Firm address management
- `law_firm_branches` - Multi-branch firm support
- `law_firm_departments` - Department organization
- `law_firm_staff_profiles` - Staff member profiles
- `law_firm_services` - Service offerings
- `practice_areas` - Practice area definitions
- `practice_area_hierarchy` - Practice area organization
- `law_firm_practice_areas` - Firm-practice relationships
- `law_firm_billing_templates` - Billing templates
- `law_firm_document_templates` - Document templates

### 3. Lead Management Tables (8 tables)
- `lead_core` - Primary lead information
- `lead_interactions` - Lead interaction tracking
- `lead_notes` - Lead-specific notes
- `lead_pipeline` - Pipeline management
- `lead_pipeline_stages` - Pipeline stage definitions
- `lead_sources` - Lead source tracking
- `lead_status` - Lead status definitions
- `lead_to_client_conversions` - Lead conversion tracking

### 4. Intake & Consultation Tables (10 tables)
- `intake_consultation_appointments` - Consultation scheduling
- `intake_workflow_templates` - Intake workflow definitions
- `intake_sessions` - Intake session tracking
- `intake_forms` - Intake form definitions
- `intake_form_responses` - Form response data
- `intake_documents` - Intake document management
- `intake_notes` - Intake session notes
- `intake_communications` - Intake communication tracking
- `intake_reminders` - Intake reminder system
- `intake_conflicts` - Conflict checking
- `intake_qualification` - Lead qualification

### 5. Client Management Tables (13 tables)
- `client_entities` - Client entity management
- `client_corporate_profiles` - Corporate client profiles
- `client_individual_profiles` - Individual client profiles
- `client_contracts` - Client contract management
- `client_retainer_accounts` - Retainer account tracking
- `client_trust_accounts` - Trust account management
- `client_statuses` - Client status definitions
- `client_notes` - Client-specific notes
- `client_communications` - Client communication tracking
- `client_preferences` - Client preference settings
- `client_portal_access` - Portal access management
- `client_feedback` - Client feedback system
- `client_intake_pipeline` - Client intake tracking
- `client_relationship_networks` - Client relationship mapping

### 6. Case Management Tables (6 tables)
- `case_matters` - Case/matter management
- `case_notes` - Case-specific notes
- `case_documents` - Case document management
- `case_communications` - Case communication tracking
- `case_tasks` - Case task management
- `case_milestones` - Case milestone tracking

### 7. Billing Tables (12 tables)
- `billing_invoices` - Invoice management
- `billing_payments` - Payment tracking
- `billing_rate_cards` - Rate card definitions
- `billing_templates` - Billing template management
- `billing_rate_types` - Rate type definitions
- `billing_service_rates` - Service rate management
- `billing_payment_methods` - Payment method tracking
- `billing_payment_reminders` - Payment reminder system
- `billing_overdue_payments` - Overdue payment tracking
- `billing_revenue_analytics` - Revenue analytics
- `billing_financial_reports` - Financial reporting
- `billing_tax_management` - Tax management

### 8. Calendar & Scheduling Tables (12 tables)
- `calendar_providers` - Calendar provider management
- `calendar_accounts` - Calendar account tracking
- `calendar_events` - Event management
- `calendar_event_types` - Event type definitions
- `calendar_availability_slots` - Availability management
- `calendar_attorney_preferences` - Attorney preferences
- `calendar_attorney_availability_patterns` - Availability patterns
- `calendar_attorney_booking_rules` - Booking rule management
- `calendar_appointment_reschedules` - Reschedule tracking
- `calendar_appointment_reminders` - Reminder system
- `calendar_intake_integration` - Intake integration
- `calendar_client_booking_requests` - Client booking requests
- `calendar_appointment_confirmation_logs` - Confirmation tracking
- `calendar_intake_event_links` - Event linking

### 9. Document Management Tables (5 tables)
- `document_storage` - Document storage management
- `document_categories` - Document categorization
- `document_versions` - Version control
- `document_access_logs` - Access tracking
- `document_templates` - Template management

### 10. Communication & Notification Tables (5 tables)
- `communications` - Communication tracking
- `notifications` - Notification management
- `email_templates` - Email template system
- `sms_templates` - SMS template system
- `communication_logs` - Communication history
- `notification_preferences` - Preference management

### 11. Task & Workflow Tables (4 tables)
- `tasks` - Task management
- `task_categories` - Task categorization
- `task_assignments` - Assignment tracking
- `task_progress_logs` - Progress monitoring

### 12. Analytics & Reporting Tables (3 tables)
- `analytics_events` - Analytics event tracking
- `reporting_templates` - Report template definitions
- `dashboard_widgets` - Dashboard widget configurations

### 13. System & Configuration Tables (4 tables)
- `system_configurations` - System configuration settings
- `system_user_preferences` - User preference management
- `system_audit_logs` - System audit tracking
- `system_error_logs` - Error logging and monitoring

---

## 🔧 Standardization Fields

### AI Support Fields (MANDATORY)
```sql
-- AI Support Fields (MANDATORY FOR ALL TABLES)
ai_suggested BOOLEAN DEFAULT FALSE,  -- Flag to identify if entry was suggested by AI
ai_review_status VARCHAR(50) CHECK (ai_review_status IN ('Pending', 'Approved', 'Rejected')),  -- Review state of AI-generated entry
ai_suggested_changes JSONB,  -- Proposed edits or additions suggested by AI engine
voice_note_reference UUID,  -- Reference to associated voice recordings
ai_summary_from_voice TEXT,  -- AI-generated summary from voice transcription
```

### Voice Integration Fields (MANDATORY)
```sql
-- Voice Integration Fields (MANDATORY FOR ALL TABLES)
voice_processing_status VARCHAR(20) CHECK (voice_processing_status IN ('Pending', 'Processing', 'Completed', 'Failed')),
voice_confidence_score DECIMAL(3,2) CHECK (voice_confidence_score BETWEEN 0.00 AND 1.00),
voice_language_detected VARCHAR(10)
```

### Legal Practice Management Fields (MANDATORY)
```sql
-- Legal Practice Management Fields (MANDATORY FOR ALL TABLES)
law_firm_id UUID NOT NULL REFERENCES law_firms(law_firm_id) ON DELETE CASCADE,  -- Multi-tenant isolation
priority_level INTEGER DEFAULT 3 CHECK (priority_level BETWEEN 1 AND 5),  -- 1=Critical, 5=Minimal
client_confidentiality_level VARCHAR(20) DEFAULT 'Standard' CHECK (client_confidentiality_level IN ('Public', 'Standard', 'Confidential', 'Attorney-Client')),
compliance_status VARCHAR(20) DEFAULT 'Compliant' CHECK (compliance_status IN ('Compliant', 'Under Review', 'Non-Compliant')),
data_retention_category VARCHAR(30) DEFAULT 'Standard' CHECK (data_retention_category IN ('Permanent', 'Long-Term', 'Standard', 'Short-Term'))
```

### Audit Trail Fields (MANDATORY)
```sql
-- Audit Trail Fields (MANDATORY FOR ALL TABLES)
created_by UUID NOT NULL REFERENCES user_profiles(user_id) ON DELETE SET NULL,
modified_by UUID REFERENCES user_profiles(user_id) ON DELETE SET NULL,
created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
```

---

## 📋 Detailed Table Documentation

### Core Contact Management

#### `contact_basic_info`
**Purpose:** Primary contact information for all individuals and entities
**Primary Key:** `contact_id` (UUID)

**Key Fields:**
- `contact_type_id` - Reference to contact type classification
- `first_name`, `last_name`, `middle_name` - Name components
- `email`, `phone` - Primary contact methods
- `company_name` - Associated company
- `date_of_birth`, `gender`, `marital_status` - Personal information
- `status` - Contact status (Active, Inactive, etc.)
- `priority_level` - Priority ranking (1-5)
- `assigned_to` - Assigned staff member

**Relationships:**
- `contact_id` → `emergency_contacts.contact_id`
- `contact_id` → `family_relationships.contact_id`
- `contact_id` → `employment_details.contact_id`
- `contact_id` → `lead_core.contact_id`
- `contact_id` → `case_matters.contact_id`

#### `emergency_contacts`
**Purpose:** Emergency contact relationships for contacts
**Primary Key:** `emergency_contact_id` (UUID)

**Key Fields:**
- `contact_id` - Reference to primary contact
- `emergency_contact_name` - Emergency contact name
- `relationship_type` - Relationship to primary contact
- `phone_number`, `email` - Contact methods
- `is_primary_emergency_contact` - Primary emergency contact flag

#### `family_relationships`
**Purpose:** Family relationship mapping between contacts
**Primary Key:** `family_relationship_id` (UUID)

**Key Fields:**
- `primary_contact_id` - Primary contact reference
- `related_contact_id` - Related contact reference
- `relationship_type` - Type of family relationship
- `relationship_notes` - Additional relationship details

### Lead Management

#### `lead_core`
**Purpose:** Primary lead information and tracking
**Primary Key:** `lead_id` (UUID)

**Key Fields:**
- `contact_id` - Associated contact
- `lead_source_id` - Source of the lead
- `lead_status_id` - Current lead status
- `lead_description` - Lead description
- `estimated_value` - Estimated case value
- `assigned_attorney_id` - Assigned attorney
- `lead_priority` - Lead priority level
- `lead_score` - Lead scoring value

**Relationships:**
- `contact_id` → `contact_basic_info.contact_id`
- `lead_source_id` → `lead_sources.lead_source_id`
- `lead_status_id` → `lead_status.lead_status_id`
- `assigned_attorney_id` → `law_firm_staff_profiles.staff_id`

#### `lead_interactions`
**Purpose:** Lead interaction tracking and history
**Primary Key:** `interaction_id` (UUID)

**Key Fields:**
- `lead_id` - Associated lead
- `interaction_type` - Type of interaction
- `interaction_date` - Date of interaction
- `interaction_notes` - Interaction details
- `interaction_outcome` - Outcome of interaction
- `next_follow_up_date` - Next follow-up date

### Case Management

#### `case_matters`
**Purpose:** Case/matter management and tracking
**Primary Key:** `matter_id` (UUID)

**Key Fields:**
- `contact_id` - Client contact
- `matter_title` - Case title
- `matter_description` - Case description
- `matter_type` - Type of legal matter
- `matter_status` - Current case status
- `matter_priority` - Case priority level
- `matter_value` - Estimated case value
- `matter_opened_date` - Case opening date
- `matter_closed_date` - Case closing date

**Relationships:**
- `contact_id` → `contact_basic_info.contact_id`
- `assigned_attorney_id` → `law_firm_staff_profiles.staff_id`

### Billing Management

#### `billing_invoices`
**Purpose:** Invoice management and tracking
**Primary Key:** `invoice_id` (UUID)

**Key Fields:**
- `contact_id` - Client contact
- `invoice_number` - Invoice number
- `invoice_date` - Invoice date
- `due_date` - Payment due date
- `total_amount` - Invoice total
- `invoice_status` - Invoice status
- `payment_terms` - Payment terms
- `tax_amount` - Tax amount

**Relationships:**
- `contact_id` → `contact_basic_info.contact_id`
- `matter_id` → `case_matters.matter_id`

#### `billing_payments`
**Purpose:** Payment tracking and management
**Primary Key:** `payment_id` (UUID)

**Key Fields:**
- `invoice_id` - Associated invoice
- `payment_amount` - Payment amount
- `payment_date` - Payment date
- `payment_method` - Payment method
- `payment_status` - Payment status
- `transaction_id` - Transaction reference

### Document Management

#### `document_storage`
**Purpose:** Document storage and management
**Primary Key:** `document_id` (UUID)

**Key Fields:**
- `document_name` - Document name
- `document_type` - Document type
- `document_status` - Document status
- `contact_id` - Associated contact
- `file_path` - File storage path
- `file_size` - File size in bytes
- `file_type` - File MIME type
- `confidentiality_level` - Confidentiality level
- `retention_category` - Data retention category

**Relationships:**
- `contact_id` → `contact_basic_info.contact_id`
- `document_category_id` → `document_categories.category_id`

#### `document_versions`
**Purpose:** Document version control
**Primary Key:** `version_id` (UUID)

**Key Fields:**
- `document_id` - Associated document
- `version_number` - Version number
- `version_description` - Version description
- `file_path` - Version file path
- `file_size` - Version file size
- `created_by` - Version creator

---

## 🔗 Relationships & Foreign Keys

### Primary Relationship Patterns

#### Contact-Centric Relationships
```
contact_basic_info
├── emergency_contacts (contact_id)
├── family_relationships (contact_id)
├── employment_details (contact_id)
├── lead_core (contact_id)
├── case_matters (contact_id)
├── billing_invoices (contact_id)
├── document_storage (contact_id)
└── communications (contact_id)
```

#### Law Firm-Centric Relationships
```
law_firm_profiles
├── contact_basic_info (law_firm_id)
├── lead_core (law_firm_id)
├── case_matters (law_firm_id)
├── billing_invoices (law_firm_id)
├── document_storage (law_firm_id)
└── [all other tables] (law_firm_id)
```

#### Lead Management Relationships
```
lead_core
├── lead_interactions (lead_id)
├── lead_notes (lead_id)
├── lead_sources (lead_source_id)
├── lead_status (lead_status_id)
└── lead_to_client_conversions (lead_id)
```

#### Case Management Relationships
```
case_matters
├── case_notes (matter_id)
├── case_documents (matter_id)
├── case_communications (matter_id)
├── case_tasks (matter_id)
└── case_milestones (matter_id)
```

### Foreign Key Constraints

#### Critical Constraints
```sql
-- Contact relationships
ALTER TABLE emergency_contacts ADD CONSTRAINT fk_emergency_contacts_contact
    FOREIGN KEY (contact_id) REFERENCES contact_basic_info(contact_id) ON DELETE CASCADE;

-- Lead relationships
ALTER TABLE lead_core ADD CONSTRAINT fk_lead_core_contact
    FOREIGN KEY (contact_id) REFERENCES contact_basic_info(contact_id) ON DELETE CASCADE;

-- Case relationships
ALTER TABLE case_matters ADD CONSTRAINT fk_case_matters_contact
    FOREIGN KEY (contact_id) REFERENCES contact_basic_info(contact_id) ON DELETE CASCADE;

-- Billing relationships
ALTER TABLE billing_invoices ADD CONSTRAINT fk_billing_invoices_contact
    FOREIGN KEY (contact_id) REFERENCES contact_basic_info(contact_id) ON DELETE CASCADE;
```

---

## ⚡ Indexes & Performance

### Mandatory Indexes
Every table should have these indexes for performance:

```sql
-- MANDATORY indexes for performance
CREATE INDEX idx_[table]_law_firm_id ON [table](law_firm_id);
CREATE INDEX idx_[table]_ai_suggested ON [table](ai_suggested);
CREATE INDEX idx_[table]_priority_level ON [table](priority_level);
CREATE INDEX idx_[table]_created_at ON [table](created_at);
CREATE INDEX idx_[table]_voice_processing_status ON [table](voice_processing_status);
```

### Table-Specific Indexes

#### Contact Management Indexes
```sql
-- contact_basic_info
CREATE INDEX idx_contact_basic_info_email ON contact_basic_info(email);
CREATE INDEX idx_contact_basic_info_status ON contact_basic_info(status);
CREATE INDEX idx_contact_basic_info_company_name ON contact_basic_info(company_name);

-- lead_core
CREATE INDEX idx_lead_core_lead_status_id ON lead_core(lead_status_id);
CREATE INDEX idx_lead_core_lead_source_id ON lead_core(lead_source_id);
CREATE INDEX idx_lead_core_estimated_value ON lead_core(estimated_value);

-- case_matters
CREATE INDEX idx_case_matters_matter_status ON case_matters(matter_status);
CREATE INDEX idx_case_matters_matter_type ON case_matters(matter_type);
CREATE INDEX idx_case_matters_matter_opened_date ON case_matters(matter_opened_date);
```

#### Billing Indexes
```sql
-- billing_invoices
CREATE INDEX idx_billing_invoices_invoice_status ON billing_invoices(invoice_status);
CREATE INDEX idx_billing_invoices_invoice_date ON billing_invoices(invoice_date);
CREATE INDEX idx_billing_invoices_due_date ON billing_invoices(due_date);
CREATE INDEX idx_billing_invoices_total_amount ON billing_invoices(total_amount);

-- billing_payments
CREATE INDEX idx_billing_payments_payment_date ON billing_payments(payment_date);
CREATE INDEX idx_billing_payments_payment_status ON billing_payments(payment_status);
```

#### Document Indexes
```sql
-- document_storage
CREATE INDEX idx_document_storage_document_type ON document_storage(document_type);
CREATE INDEX idx_document_storage_document_status ON document_storage(document_status);
CREATE INDEX idx_document_storage_confidentiality_level ON document_storage(confidentiality_level);
```

### Performance Optimization

#### Materialized Views
```sql
-- Client Summary View
CREATE MATERIALIZED VIEW client_summary_view AS
SELECT 
    c.contact_id,
    c.first_name,
    c.last_name,
    c.email,
    c.company_name,
    COUNT(l.lead_id) as total_leads,
    COUNT(cm.matter_id) as total_cases,
    SUM(bi.total_amount) as total_billing,
    MAX(c.created_at) as last_activity
FROM contact_basic_info c
LEFT JOIN lead_core l ON c.contact_id = l.contact_id
LEFT JOIN case_matters cm ON c.contact_id = cm.contact_id
LEFT JOIN billing_invoices bi ON c.contact_id = bi.contact_id
WHERE c.law_firm_id = $1
GROUP BY c.contact_id, c.first_name, c.last_name, c.email, c.company_name;

-- Lead Pipeline Summary View
CREATE MATERIALIZED VIEW lead_pipeline_summary_view AS
SELECT 
    ls.lead_source_name,
    lst.lead_status_name,
    COUNT(l.lead_id) as lead_count,
    AVG(l.estimated_value) as avg_estimated_value,
    SUM(l.estimated_value) as total_estimated_value
FROM lead_core l
JOIN lead_sources ls ON l.lead_source_id = ls.lead_source_id
JOIN lead_status lst ON l.lead_status_id = lst.lead_status_id
WHERE l.law_firm_id = $1
GROUP BY ls.lead_source_name, lst.lead_status_name;
```

---

## 🌱 Data Seeding Guidelines

### Seeding Principles
1. **Multi-tenant isolation** - Always include `law_firm_id`
2. **Realistic data** - Use realistic names, addresses, and scenarios
3. **Proper relationships** - Maintain referential integrity
4. **AI field compliance** - Include all required AI fields
5. **Audit trail** - Include proper audit fields

### Seeding Scripts Available
- `comprehensive-document-workflow-seeding.sql` - Complete document workflow
- `billing-workflow-complete.js` - Billing system seeding
- `case-management-workflow.js` - Case management seeding
- `document-management-workflow.js` - Document management seeding
- `validate-ai-fields.js` - AI field validation
- `performance-optimization.js` - Performance optimization

### Sample Seeding Data
```sql
-- Sample Law Firm
INSERT INTO law_firm_profiles (
    law_firm_id,
    law_firm_name,
    law_firm_type,
    primary_practice_area,
    law_firm_description,
    is_active
) VALUES (
    '550e8400-e29b-41d4-a716-446655440001',
    'Summit Legal Group',
    'Partnership',
    'Corporate Law',
    'Full-service legal practice specializing in corporate law, litigation, and intellectual property',
    true
);

-- Sample Contact
INSERT INTO contact_basic_info (
    contact_id,
    first_name,
    last_name,
    email,
    phone,
    company_name,
    status,
    priority_level,
    law_firm_id,
    created_by
) VALUES (
    '550e8400-e29b-41d4-a716-446655440501',
    'John',
    'Doe',
    'john.doe@example.com',
    '+1-555-0123',
    'Doe Enterprises',
    'Active',
    3,
    '550e8400-e29b-41d4-a716-446655440001',
    '550e8400-e29b-41d4-a716-446655440401'
);
```

---

## 🤖 AI Integration

### AI-Enabled Features
1. **Voice Processing** - Voice-to-text and AI analysis
2. **Smart Suggestions** - AI-powered data entry suggestions
3. **Document Analysis** - AI document review and summary
4. **Lead Scoring** - AI-powered lead qualification
5. **Conflict Detection** - AI conflict checking

### AI Field Usage
```sql
-- AI Suggestion Tracking
ai_suggested BOOLEAN DEFAULT FALSE,
ai_review_status VARCHAR(50) CHECK (ai_review_status IN ('Pending', 'Approved', 'Rejected')),
ai_suggested_changes JSONB,

-- Voice Processing
voice_note_reference UUID,
ai_summary_from_voice TEXT,
voice_processing_status VARCHAR(20),
voice_confidence_score DECIMAL(3,2),
voice_language_detected VARCHAR(10)
```

### AI Workflow Integration
1. **Voice Input** → Voice processing → AI summary → Human review
2. **Document Upload** → AI analysis → Suggested fields → Human verification
3. **Lead Entry** → AI scoring → Qualification → Assignment
4. **Case Notes** → AI analysis → Suggested actions → Human approval

---

## 🔒 Security & Compliance

### Row Level Security (RLS)
```sql
-- Enable RLS on all tables
ALTER TABLE contact_basic_info ENABLE ROW LEVEL SECURITY;
ALTER TABLE lead_core ENABLE ROW LEVEL SECURITY;
ALTER TABLE case_matters ENABLE ROW LEVEL SECURITY;

-- Create RLS policies
CREATE POLICY "Users can view own law firm data" ON contact_basic_info
    FOR SELECT USING (law_firm_id = current_setting('app.law_firm_id')::uuid);

CREATE POLICY "Users can insert own law firm data" ON contact_basic_info
    FOR INSERT WITH CHECK (law_firm_id = current_setting('app.law_firm_id')::uuid);
```

### Data Classification
- **Public** - Non-sensitive information
- **Standard** - General business information
- **Confidential** - Sensitive business information
- **Attorney-Client** - Privileged communications

### Compliance Features
- **Audit trails** - Complete change tracking
- **Data retention** - Automated retention policies
- **Access controls** - Role-based access
- **Encryption** - Data encryption at rest and in transit

---

## 🔄 Migration Guidelines

### Adding New Tables
1. Include all mandatory standardization fields
2. Add appropriate indexes
3. Set up RLS policies
4. Create seeding scripts
5. Update documentation

### Schema Changes
1. Use `ALTER TABLE` for non-breaking changes
2. Create migration scripts for breaking changes
3. Test migrations in development first
4. Backup before production migrations
5. Update documentation

### Migration Script Template
```sql
-- Migration: Add new field to existing table
-- Date: YYYY-MM-DD
-- Description: Brief description of changes

-- Add new column
ALTER TABLE table_name ADD COLUMN new_field_name data_type DEFAULT default_value;

-- Update existing records if needed
UPDATE table_name SET new_field_name = 'default_value' WHERE new_field_name IS NULL;

-- Add constraint if needed
ALTER TABLE table_name ADD CONSTRAINT constraint_name CHECK (condition);

-- Create index if needed
CREATE INDEX idx_table_name_new_field ON table_name(new_field_name);
```

---

## 📚 Additional Resources

### Related Documentation
- [Database Schema Standards](./DATABASE_SCHEMA_STANDARDS.md)
- [AI Agent Architecture](./../standards/AI_AGENT_ARCHITECTURE.md)
- [Application Development Standards](./../standards/APPLICATION_DEVELOPMENT_STANDARDS.md)

### Database Tools
- `db-cli.cjs` - Database CLI tool for operations
- Seeding scripts in `supabase/scripts/seed/`
- Migration scripts in `supabase/migrations/`

### Support
For database-related questions or issues:
1. Check this documentation first
2. Review the schema standards
3. Use the database CLI tools
4. Contact the development team

---

**Last Updated:** August 6, 2025  
**Version:** 2.0  
**Maintained By:** Intakely Development Team 