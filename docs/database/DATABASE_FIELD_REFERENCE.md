# Database Field Reference Guide
## Complete Field Documentation for Intakely AI Legal CRM

**Last Updated:** August 6, 2025  
**Version:** 2.0  

---

## 📋 Table of Contents

1. [Standardization Fields](#standardization-fields)
2. [Core Contact Fields](#core-contact-fields)
3. [Lead Management Fields](#lead-management-fields)
4. [Case Management Fields](#case-management-fields)
5. [Billing Fields](#billing-fields)
6. [Document Management Fields](#document-management-fields)
7. [Calendar Fields](#calendar-fields)
8. [Communication Fields](#communication-fields)
9. [Task Management Fields](#task-management-fields)
10. [System Fields](#system-fields)

---

## 🔧 Standardization Fields

### AI Support Fields (MANDATORY FOR ALL TABLES)

| Field Name | Data Type | Default | Constraints | Description |
|------------|-----------|---------|-------------|-------------|
| `ai_suggested` | BOOLEAN | FALSE | None | Flag indicating if entry was AI-generated |
| `ai_review_status` | VARCHAR(50) | NULL | CHECK ('Pending', 'Approved', 'Rejected') | Review state for AI-generated content |
| `ai_suggested_changes` | JSONB | NULL | None | AI-suggested modifications in JSON format |
| `voice_note_reference` | UUID | NULL | None | Reference to associated voice recording |
| `ai_summary_from_voice` | TEXT | NULL | None | AI-generated summary from voice transcription |

### Voice Integration Fields (MANDATORY FOR ALL TABLES)

| Field Name | Data Type | Default | Constraints | Description |
|------------|-----------|---------|-------------|-------------|
| `voice_processing_status` | VARCHAR(20) | NULL | CHECK ('Pending', 'Processing', 'Completed', 'Failed') | Status of voice processing |
| `voice_confidence_score` | DECIMAL(3,2) | NULL | CHECK (0.00-1.00) | Confidence score of voice recognition |
| `voice_language_detected` | VARCHAR(10) | NULL | None | Detected language from voice input |

### Legal Practice Fields (MANDATORY FOR ALL TABLES)

| Field Name | Data Type | Default | Constraints | Description |
|------------|-----------|---------|-------------|-------------|
| `law_firm_id` | UUID | NOT NULL | FK to law_firm_profiles | Multi-tenant isolation |
| `priority_level` | INTEGER | 3 | CHECK (1-5) | Priority ranking (1=Critical, 5=Minimal) |
| `client_confidentiality_level` | VARCHAR(20) | 'Standard' | CHECK ('Public', 'Standard', 'Confidential', 'Attorney-Client') | Data confidentiality level |
| `compliance_status` | VARCHAR(20) | 'Compliant' | CHECK ('Compliant', 'Under Review', 'Non-Compliant') | Compliance status |
| `data_retention_category` | VARCHAR(30) | 'Standard' | CHECK ('Permanent', 'Long-Term', 'Standard', 'Short-Term') | Data retention policy |

### Audit Trail Fields (MANDATORY FOR ALL TABLES)

| Field Name | Data Type | Default | Constraints | Description |
|------------|-----------|---------|-------------|-------------|
| `created_by` | UUID | NOT NULL | FK to user_profiles | User who created the record |
| `modified_by` | UUID | NULL | FK to user_profiles | User who last modified the record |
| `created_at` | TIMESTAMPTZ | CURRENT_TIMESTAMP | None | Record creation timestamp |
| `updated_at` | TIMESTAMPTZ | CURRENT_TIMESTAMP | None | Record last update timestamp |

---

## 👥 Core Contact Fields

### contact_basic_info

| Field Name | Data Type | Nullable | Default | Description |
|------------|-----------|----------|---------|-------------|
| `contact_id` | UUID | NOT NULL | gen_random_uuid() | Primary key |
| `contact_type_id` | UUID | NULL | NULL | Contact type classification |
| `prefix` | VARCHAR(10) | NULL | NULL | Name prefix (Mr., Ms., etc.) |
| `first_name` | VARCHAR(100) | NULL | NULL | First name |
| `middle_name` | VARCHAR(50) | NULL | NULL | Middle name |
| `last_name` | VARCHAR(100) | NULL | NULL | Last name |
| `preferred_name` | VARCHAR(100) | NULL | NULL | Preferred name |
| `title` | VARCHAR(100) | NULL | NULL | Professional title |
| `company_name` | VARCHAR(255) | NULL | NULL | Company name |
| `email` | VARCHAR(255) | NULL | NULL | Email address |
| `phone` | VARCHAR(20) | NULL | NULL | Phone number |
| `mobile_number` | VARCHAR(20) | NULL | NULL | Mobile number |
| `work_phone` | VARCHAR(20) | NULL | NULL | Work phone |
| `fax_number` | VARCHAR(20) | NULL | NULL | Fax number |
| `website_url` | TEXT | NULL | NULL | Website URL |
| `date_of_birth` | DATE | NULL | NULL | Date of birth |
| `gender` | VARCHAR(20) | NULL | NULL | Gender identity |
| `marital_status` | VARCHAR(50) | NULL | NULL | Marital status |
| `nationality` | VARCHAR(100) | NULL | NULL | Nationality |
| `preferred_language` | VARCHAR(50) | NULL | NULL | Preferred language |
| `accessibility_needs` | TEXT | NULL | NULL | Accessibility requirements |
| `medical_information` | TEXT | NULL | NULL | Medical information |
| `source` | TEXT | NULL | NULL | Contact source |
| `notes` | TEXT | NULL | NULL | General notes |
| `tags` | TEXT[] | NULL | NULL | Array of tags |
| `status` | VARCHAR(50) | NULL | 'Active' | Contact status |
| `priority_level` | INTEGER | NULL | 3 | Priority level (1-5) |
| `assigned_to` | UUID | NULL | NULL | Assigned staff member |
| `is_active` | BOOLEAN | NULL | TRUE | Active status flag |

### emergency_contacts

| Field Name | Data Type | Nullable | Default | Description |
|------------|-----------|----------|---------|-------------|
| `emergency_contact_id` | UUID | NOT NULL | gen_random_uuid() | Primary key |
| `contact_id` | UUID | NOT NULL | NULL | Reference to primary contact |
| `emergency_contact_name` | VARCHAR(200) | NOT NULL | NULL | Emergency contact name |
| `relationship_type` | VARCHAR(100) | NULL | NULL | Relationship to primary contact |
| `phone_number` | VARCHAR(20) | NULL | NULL | Emergency phone number |
| `email` | VARCHAR(255) | NULL | NULL | Emergency email |
| `address_line1` | VARCHAR(255) | NULL | NULL | Emergency address |
| `address_line2` | VARCHAR(255) | NULL | NULL | Address line 2 |
| `city` | VARCHAR(100) | NULL | NULL | City |
| `state_province` | VARCHAR(100) | NULL | NULL | State/province |
| `postal_code` | VARCHAR(20) | NULL | NULL | Postal code |
| `country` | VARCHAR(100) | NULL | NULL | Country |
| `is_primary_emergency_contact` | BOOLEAN | NULL | FALSE | Primary emergency contact flag |
| `notes` | TEXT | NULL | NULL | Additional notes |

### family_relationships

| Field Name | Data Type | Nullable | Default | Description |
|------------|-----------|----------|---------|-------------|
| `family_relationship_id` | UUID | NOT NULL | gen_random_uuid() | Primary key |
| `primary_contact_id` | UUID | NOT NULL | NULL | Primary contact reference |
| `related_contact_id` | UUID | NOT NULL | NULL | Related contact reference |
| `relationship_type` | VARCHAR(100) | NOT NULL | NULL | Type of family relationship |
| `relationship_notes` | TEXT | NULL | NULL | Additional relationship details |
| `is_active` | BOOLEAN | NULL | TRUE | Active relationship flag |

---

## 🎯 Lead Management Fields

### lead_core

| Field Name | Data Type | Nullable | Default | Description |
|------------|-----------|----------|---------|-------------|
| `lead_id` | UUID | NOT NULL | gen_random_uuid() | Primary key |
| `contact_id` | UUID | NOT NULL | NULL | Associated contact |
| `lead_source_id` | UUID | NULL | NULL | Lead source reference |
| `lead_status_id` | UUID | NULL | NULL | Current lead status |
| `lead_description` | TEXT | NULL | NULL | Lead description |
| `estimated_value` | DECIMAL(15,2) | NULL | NULL | Estimated case value |
| `assigned_attorney_id` | UUID | NULL | NULL | Assigned attorney |
| `lead_priority` | VARCHAR(20) | NULL | 'Medium' | Lead priority level |
| `lead_score` | INTEGER | NULL | NULL | Lead scoring value |
| `lead_notes` | TEXT | NULL | NULL | Lead-specific notes |
| `lead_opened_date` | TIMESTAMPTZ | NULL | CURRENT_TIMESTAMP | Lead opening date |
| `lead_closed_date` | TIMESTAMPTZ | NULL | NULL | Lead closing date |
| `is_active` | BOOLEAN | NULL | TRUE | Active lead flag |

### lead_interactions

| Field Name | Data Type | Nullable | Default | Description |
|------------|-----------|----------|---------|-------------|
| `interaction_id` | UUID | NOT NULL | gen_random_uuid() | Primary key |
| `lead_id` | UUID | NOT NULL | NULL | Associated lead |
| `interaction_type` | VARCHAR(100) | NOT NULL | NULL | Type of interaction |
| `interaction_date` | TIMESTAMPTZ | NOT NULL | CURRENT_TIMESTAMP | Interaction date |
| `interaction_notes` | TEXT | NULL | NULL | Interaction details |
| `interaction_outcome` | VARCHAR(200) | NULL | NULL | Outcome of interaction |
| `next_follow_up_date` | TIMESTAMPTZ | NULL | NULL | Next follow-up date |
| `interaction_duration_minutes` | INTEGER | NULL | NULL | Duration in minutes |

### lead_sources

| Field Name | Data Type | Nullable | Default | Description |
|------------|-----------|----------|---------|-------------|
| `lead_source_id` | UUID | NOT NULL | gen_random_uuid() | Primary key |
| `lead_source_name` | VARCHAR(200) | NOT NULL | NULL | Source name |
| `lead_source_description` | TEXT | NULL | NULL | Source description |
| `lead_source_category` | VARCHAR(100) | NULL | NULL | Source category |
| `is_active` | BOOLEAN | NULL | TRUE | Active source flag |

### lead_status

| Field Name | Data Type | Nullable | Default | Description |
|------------|-----------|----------|---------|-------------|
| `lead_status_id` | UUID | NOT NULL | gen_random_uuid() | Primary key |
| `lead_status_name` | VARCHAR(100) | NOT NULL | NULL | Status name |
| `lead_status_description` | TEXT | NULL | NULL | Status description |
| `status_color` | VARCHAR(7) | NULL | NULL | Status color (hex) |
| `is_active` | BOOLEAN | NULL | TRUE | Active status flag |

---

## ⚖️ Case Management Fields

### case_matters

| Field Name | Data Type | Nullable | Default | Description |
|------------|-----------|----------|---------|-------------|
| `matter_id` | UUID | NOT NULL | gen_random_uuid() | Primary key |
| `contact_id` | UUID | NOT NULL | NULL | Client contact |
| `matter_title` | VARCHAR(255) | NOT NULL | NULL | Case title |
| `matter_description` | TEXT | NULL | NULL | Case description |
| `matter_type` | VARCHAR(100) | NULL | NULL | Type of legal matter |
| `matter_status` | VARCHAR(50) | NULL | 'Active' | Current case status |
| `matter_priority` | VARCHAR(20) | NULL | 'Medium' | Case priority level |
| `matter_value` | DECIMAL(15,2) | NULL | NULL | Estimated case value |
| `matter_opened_date` | TIMESTAMPTZ | NULL | CURRENT_TIMESTAMP | Case opening date |
| `matter_closed_date` | TIMESTAMPTZ | NULL | NULL | Case closing date |
| `assigned_attorney_id` | UUID | NULL | NULL | Assigned attorney |
| `practice_area_id` | UUID | NULL | NULL | Practice area |
| `court_case_number` | VARCHAR(100) | NULL | NULL | Court case number |
| `opposing_party` | VARCHAR(255) | NULL | NULL | Opposing party name |
| `is_active` | BOOLEAN | NULL | TRUE | Active case flag |

### case_notes

| Field Name | Data Type | Nullable | Default | Description |
|------------|-----------|----------|---------|-------------|
| `note_id` | UUID | NOT NULL | gen_random_uuid() | Primary key |
| `matter_id` | UUID | NOT NULL | NULL | Associated case |
| `note_title` | VARCHAR(255) | NULL | NULL | Note title |
| `note_content` | TEXT | NOT NULL | NULL | Note content |
| `note_type` | VARCHAR(50) | NULL | 'General' | Type of note |
| `note_priority` | VARCHAR(20) | NULL | 'Normal' | Note priority |
| `is_private` | BOOLEAN | NULL | FALSE | Private note flag |

### case_documents

| Field Name | Data Type | Nullable | Default | Description |
|------------|-----------|----------|---------|-------------|
| `case_document_id` | UUID | NOT NULL | gen_random_uuid() | Primary key |
| `matter_id` | UUID | NOT NULL | NULL | Associated case |
| `document_id` | UUID | NOT NULL | NULL | Document reference |
| `document_role` | VARCHAR(100) | NULL | NULL | Document role in case |
| `is_evidence` | BOOLEAN | NULL | FALSE | Evidence flag |
| `evidence_number` | VARCHAR(50) | NULL | NULL | Evidence number |

---

## 💰 Billing Fields

### billing_invoices

| Field Name | Data Type | Nullable | Default | Description |
|------------|-----------|----------|---------|-------------|
| `invoice_id` | UUID | NOT NULL | gen_random_uuid() | Primary key |
| `contact_id` | UUID | NOT NULL | NULL | Client contact |
| `matter_id` | UUID | NULL | NULL | Associated case |
| `invoice_number` | VARCHAR(100) | NOT NULL | NULL | Invoice number |
| `invoice_date` | DATE | NOT NULL | CURRENT_DATE | Invoice date |
| `due_date` | DATE | NULL | NULL | Payment due date |
| `subtotal_amount` | DECIMAL(15,2) | NOT NULL | 0.00 | Subtotal amount |
| `tax_amount` | DECIMAL(15,2) | NULL | 0.00 | Tax amount |
| `total_amount` | DECIMAL(15,2) | NOT NULL | 0.00 | Total amount |
| `invoice_status` | VARCHAR(50) | NULL | 'Draft' | Invoice status |
| `payment_terms` | VARCHAR(100) | NULL | NULL | Payment terms |
| `invoice_notes` | TEXT | NULL | NULL | Invoice notes |
| `is_active` | BOOLEAN | NULL | TRUE | Active invoice flag |

### billing_payments

| Field Name | Data Type | Nullable | Default | Description |
|------------|-----------|----------|---------|-------------|
| `payment_id` | UUID | NOT NULL | gen_random_uuid() | Primary key |
| `invoice_id` | UUID | NOT NULL | NULL | Associated invoice |
| `payment_amount` | DECIMAL(15,2) | NOT NULL | NULL | Payment amount |
| `payment_date` | DATE | NOT NULL | CURRENT_DATE | Payment date |
| `payment_method` | VARCHAR(100) | NULL | NULL | Payment method |
| `payment_status` | VARCHAR(50) | NULL | 'Completed' | Payment status |
| `transaction_id` | VARCHAR(100) | NULL | NULL | Transaction reference |
| `payment_notes` | TEXT | NULL | NULL | Payment notes |

### billing_rate_types

| Field Name | Data Type | Nullable | Default | Description |
|------------|-----------|----------|---------|-------------|
| `rate_type_id` | UUID | NOT NULL | gen_random_uuid() | Primary key |
| `rate_type_name` | VARCHAR(100) | NOT NULL | NULL | Rate type name |
| `rate_type_description` | TEXT | NULL | NULL | Rate type description |
| `rate_amount` | DECIMAL(10,2) | NOT NULL | NULL | Hourly rate amount |
| `rate_currency` | VARCHAR(3) | NULL | 'USD' | Rate currency |
| `is_active` | BOOLEAN | NULL | TRUE | Active rate flag |

---

## 📄 Document Management Fields

### document_storage

| Field Name | Data Type | Nullable | Default | Description |
|------------|-----------|----------|---------|-------------|
| `document_id` | UUID | NOT NULL | gen_random_uuid() | Primary key |
| `document_name` | VARCHAR(255) | NOT NULL | NULL | Document name |
| `document_type` | VARCHAR(100) | NULL | NULL | Document type |
| `document_status` | VARCHAR(50) | NULL | 'Active' | Document status |
| `document_category_id` | UUID | NULL | NULL | Document category |
| `contact_id` | UUID | NULL | NULL | Associated contact |
| `file_path` | VARCHAR(500) | NOT NULL | NULL | File storage path |
| `file_size` | BIGINT | NULL | NULL | File size in bytes |
| `file_type` | VARCHAR(100) | NULL | NULL | File MIME type |
| `file_hash` | VARCHAR(64) | NULL | NULL | File hash for integrity |
| `confidentiality_level` | VARCHAR(20) | NULL | 'Standard' | Confidentiality level |
| `retention_category` | VARCHAR(30) | NULL | 'Standard' | Retention category |
| `is_active` | BOOLEAN | NULL | TRUE | Active document flag |

### document_versions

| Field Name | Data Type | Nullable | Default | Description |
|------------|-----------|----------|---------|-------------|
| `version_id` | UUID | NOT NULL | gen_random_uuid() | Primary key |
| `document_id` | UUID | NOT NULL | NULL | Associated document |
| `version_number` | INTEGER | NOT NULL | NULL | Version number |
| `version_description` | TEXT | NULL | NULL | Version description |
| `file_path` | VARCHAR(500) | NOT NULL | NULL | Version file path |
| `file_size` | BIGINT | NULL | NULL | Version file size |
| `file_hash` | VARCHAR(64) | NULL | NULL | Version file hash |
| `created_by` | UUID | NOT NULL | NULL | Version creator |

### document_categories

| Field Name | Data Type | Nullable | Default | Description |
|------------|-----------|----------|---------|-------------|
| `category_id` | UUID | NOT NULL | gen_random_uuid() | Primary key |
| `category_name` | VARCHAR(200) | NOT NULL | NULL | Category name |
| `category_description` | TEXT | NULL | NULL | Category description |
| `parent_category_id` | UUID | NULL | NULL | Parent category |
| `confidentiality_level` | VARCHAR(20) | NULL | 'Standard' | Default confidentiality |
| `retention_category` | VARCHAR(30) | NULL | 'Standard' | Default retention |
| `is_active` | BOOLEAN | NULL | TRUE | Active category flag |

---

## 📅 Calendar Fields

### calendar_events

| Field Name | Data Type | Nullable | Default | Description |
|------------|-----------|----------|---------|-------------|
| `event_id` | UUID | NOT NULL | gen_random_uuid() | Primary key |
| `contact_id` | UUID | NULL | NULL | Associated contact |
| `assigned_attorney_id` | UUID | NULL | NULL | Assigned attorney |
| `event_title` | VARCHAR(255) | NOT NULL | NULL | Event title |
| `event_description` | TEXT | NULL | NULL | Event description |
| `event_type` | VARCHAR(100) | NULL | NULL | Event type |
| `event_date` | DATE | NOT NULL | NULL | Event date |
| `start_time` | TIME | NULL | NULL | Start time |
| `end_time` | TIME | NULL | NULL | End time |
| `location` | VARCHAR(255) | NULL | NULL | Event location |
| `is_all_day` | BOOLEAN | NULL | FALSE | All-day event flag |
| `is_recurring` | BOOLEAN | NULL | FALSE | Recurring event flag |
| `recurrence_pattern` | JSONB | NULL | NULL | Recurrence pattern |
| `event_status` | VARCHAR(50) | NULL | 'Scheduled' | Event status |
| `event_priority` | VARCHAR(20) | NULL | 'Normal' | Event priority |

### calendar_event_types

| Field Name | Data Type | Nullable | Default | Description |
|------------|-----------|----------|---------|-------------|
| `event_type_id` | UUID | NOT NULL | gen_random_uuid() | Primary key |
| `event_type_name` | VARCHAR(100) | NOT NULL | NULL | Event type name |
| `event_type_description` | TEXT | NULL | NULL | Event type description |
| `event_type_color` | VARCHAR(7) | NULL | NULL | Event type color |
| `default_duration_minutes` | INTEGER | NULL | NULL | Default duration |
| `is_active` | BOOLEAN | NULL | TRUE | Active type flag |

---

## 💬 Communication Fields

### communications

| Field Name | Data Type | Nullable | Default | Description |
|------------|-----------|----------|---------|-------------|
| `communication_id` | UUID | NOT NULL | gen_random_uuid() | Primary key |
| `contact_id` | UUID | NOT NULL | NULL | Associated contact |
| `communication_type` | VARCHAR(50) | NOT NULL | NULL | Type of communication |
| `communication_subject` | VARCHAR(255) | NULL | NULL | Communication subject |
| `communication_content` | TEXT | NULL | NULL | Communication content |
| `communication_date` | TIMESTAMPTZ | NOT NULL | CURRENT_TIMESTAMP | Communication date |
| `communication_direction` | VARCHAR(20) | NULL | 'Outbound' | Inbound/Outbound |
| `communication_status` | VARCHAR(50) | NULL | 'Sent' | Communication status |
| `communication_priority` | VARCHAR(20) | NULL | 'Normal' | Communication priority |
| `related_matter_id` | UUID | NULL | NULL | Related case |
| `communication_channel` | VARCHAR(50) | NULL | NULL | Communication channel |

### notifications

| Field Name | Data Type | Nullable | Default | Description |
|------------|-----------|----------|---------|-------------|
| `notification_id` | UUID | NOT NULL | gen_random_uuid() | Primary key |
| `user_id` | UUID | NOT NULL | NULL | Target user |
| `notification_type` | VARCHAR(50) | NOT NULL | NULL | Notification type |
| `notification_title` | VARCHAR(255) | NOT NULL | NULL | Notification title |
| `notification_message` | TEXT | NULL | NULL | Notification message |
| `notification_date` | TIMESTAMPTZ | NOT NULL | CURRENT_TIMESTAMP | Notification date |
| `notification_status` | VARCHAR(50) | NULL | 'Unread' | Read/Unread status |
| `notification_priority` | VARCHAR(20) | NULL | 'Normal' | Notification priority |
| `related_entity_type` | VARCHAR(50) | NULL | NULL | Related entity type |
| `related_entity_id` | UUID | NULL | NULL | Related entity ID |

---

## ✅ Task Management Fields

### tasks

| Field Name | Data Type | Nullable | Default | Description |
|------------|-----------|----------|---------|-------------|
| `task_id` | UUID | NOT NULL | gen_random_uuid() | Primary key |
| `task_title` | VARCHAR(255) | NOT NULL | NULL | Task title |
| `task_description` | TEXT | NULL | NULL | Task description |
| `task_type` | VARCHAR(100) | NULL | NULL | Task type |
| `task_status` | VARCHAR(50) | NULL | 'Open' | Task status |
| `task_priority` | VARCHAR(20) | NULL | 'Medium' | Task priority |
| `assigned_to` | UUID | NULL | NULL | Assigned user |
| `due_date` | DATE | NULL | NULL | Task due date |
| `start_date` | DATE | NULL | NULL | Task start date |
| `completion_date` | DATE | NULL | NULL | Task completion date |
| `estimated_hours` | DECIMAL(5,2) | NULL | NULL | Estimated hours |
| `actual_hours` | DECIMAL(5,2) | NULL | NULL | Actual hours spent |
| `related_matter_id` | UUID | NULL | NULL | Related case |
| `related_contact_id` | UUID | NULL | NULL | Related contact |
| `is_active` | BOOLEAN | NULL | TRUE | Active task flag |

### task_categories

| Field Name | Data Type | Nullable | Default | Description |
|------------|-----------|----------|---------|-------------|
| `category_id` | UUID | NOT NULL | gen_random_uuid() | Primary key |
| `category_name` | VARCHAR(100) | NOT NULL | NULL | Category name |
| `category_description` | TEXT | NULL | NULL | Category description |
| `category_color` | VARCHAR(7) | NULL | NULL | Category color |
| `is_active` | BOOLEAN | NULL | TRUE | Active category flag |

---

## ⚙️ System Fields

### system_configurations

| Field Name | Data Type | Nullable | Default | Description |
|------------|-----------|----------|---------|-------------|
| `config_id` | UUID | NOT NULL | gen_random_uuid() | Primary key |
| `config_key` | VARCHAR(100) | NOT NULL | NULL | Configuration key |
| `config_value` | TEXT | NULL | NULL | Configuration value |
| `config_type` | VARCHAR(50) | NULL | 'String' | Configuration type |
| `config_description` | TEXT | NULL | NULL | Configuration description |
| `is_active` | BOOLEAN | NULL | TRUE | Active config flag |

### system_audit_logs

| Field Name | Data Type | Nullable | Default | Description |
|------------|-----------|----------|---------|-------------|
| `audit_log_id` | UUID | NOT NULL | gen_random_uuid() | Primary key |
| `user_id` | UUID | NULL | NULL | User who performed action |
| `action_type` | VARCHAR(50) | NOT NULL | NULL | Type of action |
| `table_name` | VARCHAR(100) | NULL | NULL | Affected table |
| `record_id` | UUID | NULL | NULL | Affected record ID |
| `old_values` | JSONB | NULL | NULL | Previous values |
| `new_values` | JSONB | NULL | NULL | New values |
| `ip_address` | VARCHAR(45) | NULL | NULL | IP address |
| `user_agent` | TEXT | NULL | NULL | User agent string |
| `audit_timestamp` | TIMESTAMPTZ | NOT NULL | CURRENT_TIMESTAMP | Audit timestamp |

### system_error_logs

| Field Name | Data Type | Nullable | Default | Description |
|------------|-----------|----------|---------|-------------|
| `error_log_id` | UUID | NOT NULL | gen_random_uuid() | Primary key |
| `error_level` | VARCHAR(20) | NOT NULL | NULL | Error level (ERROR, WARN, INFO) |
| `error_message` | TEXT | NOT NULL | NULL | Error message |
| `error_stack_trace` | TEXT | NULL | NULL | Stack trace |
| `user_id` | UUID | NULL | NULL | User who encountered error |
| `session_id` | VARCHAR(100) | NULL | NULL | Session identifier |
| `ip_address` | VARCHAR(45) | NULL | NULL | IP address |
| `user_agent` | TEXT | NULL | NULL | User agent string |
| `error_timestamp` | TIMESTAMPTZ | NOT NULL | CURRENT_TIMESTAMP | Error timestamp |

---

## 📊 Field Usage Guidelines

### Data Type Best Practices

| Data Type | Use Case | Example |
|-----------|----------|---------|
| `UUID` | Primary keys, foreign keys | `contact_id`, `law_firm_id` |
| `VARCHAR(n)` | Short text with known max length | `first_name`, `email` |
| `TEXT` | Long text, unlimited length | `notes`, `description` |
| `DECIMAL(p,s)` | Monetary values, precise numbers | `total_amount`, `rate_amount` |
| `INTEGER` | Whole numbers | `priority_level`, `count` |
| `BOOLEAN` | True/false flags | `is_active`, `ai_suggested` |
| `DATE` | Date only | `date_of_birth`, `due_date` |
| `TIMESTAMPTZ` | Date and time with timezone | `created_at`, `event_date` |
| `JSONB` | Structured data, AI data | `ai_suggested_changes`, `recurrence_pattern` |

### Naming Conventions

| Pattern | Example | Description |
|---------|---------|-------------|
| `[table_name]_id` | `contact_id`, `lead_id` | Primary key |
| `[table_name]_[field]` | `contact_type_id`, `lead_source_id` | Foreign key |
| `is_[condition]` | `is_active`, `is_primary` | Boolean flag |
| `[field]_date` | `created_date`, `due_date` | Date field |
| `[field]_time` | `start_time`, `end_time` | Time field |
| `[field]_amount` | `total_amount`, `payment_amount` | Monetary amount |
| `[field]_status` | `invoice_status`, `payment_status` | Status field |

### Validation Rules

| Field Type | Validation | Example |
|------------|------------|---------|
| Email | Email format | `email VARCHAR(255) CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$')` |
| Phone | Phone format | `phone VARCHAR(20) CHECK (phone ~* '^\+?[1-9]\d{1,14}$')` |
| URL | URL format | `website_url TEXT CHECK (website_url ~* '^https?://')` |
| Priority | 1-5 range | `priority_level INTEGER CHECK (priority_level BETWEEN 1 AND 5)` |
| Confidence | 0-1 range | `voice_confidence_score DECIMAL(3,2) CHECK (voice_confidence_score BETWEEN 0.00 AND 1.00)` |

---

**Last Updated:** August 6, 2025  
**Version:** 2.0  
**Maintained By:** Intakely Development Team 