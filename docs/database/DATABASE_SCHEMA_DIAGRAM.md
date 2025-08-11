# Database Schema Diagram
## Intakely AI Legal CRM Database Relationships

**Last Updated:** August 6, 2025  
**Version:** 2.0  

---

## 📊 Entity Relationship Overview

```
┌─────────────────────────────────────────────────────────────────────────────────────┐
│                           INTAKELY AI LEGAL CRM DATABASE                          │
│                              Entity Relationship Diagram                           │
└─────────────────────────────────────────────────────────────────────────────────────┘
```

---

## 🏢 Core Entity Relationships

### Law Firm Centric Architecture
```
                    ┌─────────────────┐
                    │ law_firm_profiles │
                    │ (Primary Entity) │
                    └─────────┬───────┘
                              │
                              │ law_firm_id
                              │
                    ┌─────────▼───────┐
                    │   All Tables    │
                    │   (Multi-tenant │
                    │    isolation)   │
                    └─────────────────┘
```

### Contact Management Hierarchy
```
┌─────────────────────────────────────────────────────────────────────────────────────┐
│                              CONTACT MANAGEMENT                                   │
└─────────────────────────────────────────────────────────────────────────────────────┘

contact_basic_info (Primary Contact Entity)
├── emergency_contacts (1:Many)
├── family_relationships (1:Many)
├── employment_details (1:Many)
├── contact_notes (1:Many)
├── contact_tags (Many:Many)
├── contact_user_profiles (1:1)
└── contact_law_firm_associations (Many:Many)

┌─────────────────────────────────────────────────────────────────────────────────────┐
│                              LEAD MANAGEMENT                                      │
└─────────────────────────────────────────────────────────────────────────────────────┘

contact_basic_info
└── lead_core (1:Many)
    ├── lead_interactions (1:Many)
    ├── lead_notes (1:Many)
    ├── lead_sources (Many:1)
    ├── lead_status (Many:1)
    └── lead_to_client_conversions (1:1)

┌─────────────────────────────────────────────────────────────────────────────────────┐
│                              CLIENT MANAGEMENT                                   │
└─────────────────────────────────────────────────────────────────────────────────────┘

contact_basic_info
└── client_entities (1:1)
    ├── client_individual_profiles (1:1)
    ├── client_corporate_profiles (1:1)
    ├── client_contracts (1:Many)
    ├── client_retainer_accounts (1:Many)
    ├── client_trust_accounts (1:Many)
    ├── client_notes (1:Many)
    ├── client_communications (1:Many)
    └── client_preferences (1:1)

┌─────────────────────────────────────────────────────────────────────────────────────┐
│                              CASE MANAGEMENT                                     │
└─────────────────────────────────────────────────────────────────────────────────────┘

contact_basic_info
└── case_matters (1:Many)
    ├── case_notes (1:Many)
    ├── case_documents (1:Many)
    ├── case_communications (1:Many)
    ├── case_tasks (1:Many)
    └── case_milestones (1:Many)

┌─────────────────────────────────────────────────────────────────────────────────────┐
│                              BILLING MANAGEMENT                                  │
└─────────────────────────────────────────────────────────────────────────────────────┘

contact_basic_info
└── billing_invoices (1:Many)
    ├── billing_payments (1:Many)
    ├── billing_rate_types (Many:1)
    └── billing_templates (Many:1)

┌─────────────────────────────────────────────────────────────────────────────────────┐
│                            DOCUMENT MANAGEMENT                                   │
└─────────────────────────────────────────────────────────────────────────────────────┘

contact_basic_info
└── document_storage (1:Many)
    ├── document_versions (1:Many)
    ├── document_categories (Many:1)
    ├── document_access_logs (1:Many)
    └── document_templates (Many:1)

┌─────────────────────────────────────────────────────────────────────────────────────┐
│                            CALENDAR & SCHEDULING                                │
└─────────────────────────────────────────────────────────────────────────────────────┘

contact_basic_info
└── calendar_events (1:Many)
    ├── calendar_event_types (Many:1)
    ├── calendar_availability_slots (1:Many)
    └── calendar_appointment_reminders (1:Many)
```

---

## 🔗 Detailed Relationship Map

### Primary Contact Relationships
```
contact_basic_info (contact_id)
├── emergency_contacts.contact_id
├── family_relationships.primary_contact_id
├── employment_details.contact_id
├── contact_notes.contact_id
├── contact_tags.contact_id
├── contact_user_profiles.contact_id
├── lead_core.contact_id
├── case_matters.contact_id
├── billing_invoices.contact_id
├── document_storage.contact_id
├── communications.contact_id
└── tasks.assigned_to
```

### Law Firm Staff Relationships
```
law_firm_staff_profiles (staff_id)
├── lead_core.assigned_attorney_id
├── case_matters.assigned_attorney_id
├── tasks.assigned_to
├── calendar_events.assigned_attorney_id
└── intake_consultation_appointments.assigned_attorney_id
```

### Practice Area Relationships
```
practice_areas (practice_area_id)
├── law_firm_practice_areas.practice_area_id
├── case_matters.practice_area_id
├── lead_core.practice_area_id
└── billing_rate_cards.practice_area_id
```

### Document Relationships
```
document_storage (document_id)
├── document_versions.document_id
├── document_access_logs.document_id
├── case_documents.document_id
└── intake_documents.document_id
```

### Billing Relationships
```
billing_invoices (invoice_id)
├── billing_payments.invoice_id
├── billing_rate_types.rate_type_id
└── billing_templates.template_id
```

---

## 📋 Table Relationship Matrix

| Table | Primary Key | Foreign Keys | Referenced By |
|-------|-------------|--------------|---------------|
| `contact_basic_info` | `contact_id` | `law_firm_id` | 15+ tables |
| `law_firm_profiles` | `law_firm_id` | None | All tables |
| `law_firm_staff_profiles` | `staff_id` | `law_firm_id`, `contact_id` | 5+ tables |
| `lead_core` | `lead_id` | `contact_id`, `lead_source_id`, `lead_status_id` | 3+ tables |
| `case_matters` | `matter_id` | `contact_id`, `assigned_attorney_id` | 5+ tables |
| `billing_invoices` | `invoice_id` | `contact_id`, `matter_id` | 2+ tables |
| `document_storage` | `document_id` | `contact_id`, `document_category_id` | 3+ tables |
| `calendar_events` | `event_id` | `contact_id`, `assigned_attorney_id` | 2+ tables |

---

## 🔄 Data Flow Relationships

### Lead to Client Conversion Flow
```
lead_core
├── lead_interactions (tracking)
├── lead_notes (documentation)
├── lead_to_client_conversions (conversion)
└── client_entities (new client)
    ├── client_contracts (engagement)
    ├── case_matters (legal work)
    └── billing_invoices (billing)
```

### Case Management Flow
```
case_matters
├── case_notes (documentation)
├── case_documents (file management)
├── case_communications (client contact)
├── case_tasks (work management)
├── case_milestones (progress tracking)
└── billing_invoices (financial tracking)
```

### Document Workflow
```
document_storage
├── document_versions (version control)
├── document_access_logs (security)
├── case_documents (case association)
├── intake_documents (intake process)
└── ai_document_analysis (AI processing)
```

---

## 🏗️ Database Architecture Patterns

### Multi-Tenant Pattern
```
Every table includes:
├── law_firm_id (tenant isolation)
├── created_by (audit trail)
├── modified_by (audit trail)
├── created_at (audit trail)
└── updated_at (audit trail)
```

### AI-Enabled Pattern
```
Every table includes:
├── ai_suggested (AI flag)
├── ai_review_status (review state)
├── ai_suggested_changes (AI data)
├── voice_note_reference (voice link)
├── ai_summary_from_voice (voice summary)
├── voice_processing_status (voice state)
├── voice_confidence_score (voice confidence)
└── voice_language_detected (voice language)
```

### Legal Practice Pattern
```
Every table includes:
├── law_firm_id (multi-tenant)
├── priority_level (1-5 scale)
├── client_confidentiality_level (confidentiality)
├── compliance_status (compliance)
└── data_retention_category (retention)
```

---

## 📊 Performance Optimization Relationships

### Index Strategy
```
Primary Indexes (All Tables):
├── idx_[table]_law_firm_id
├── idx_[table]_ai_suggested
├── idx_[table]_priority_level
├── idx_[table]_created_at
└── idx_[table]_voice_processing_status

Table-Specific Indexes:
├── contact_basic_info: email, status, company_name
├── lead_core: lead_status_id, estimated_value
├── case_matters: matter_status, matter_type
├── billing_invoices: invoice_status, due_date
└── document_storage: document_type, confidentiality_level
```

### Materialized View Relationships
```
client_summary_view:
├── contact_basic_info (base)
├── lead_core (aggregation)
├── case_matters (aggregation)
└── billing_invoices (aggregation)

lead_pipeline_summary_view:
├── lead_core (base)
├── lead_sources (join)
└── lead_status (join)

case_performance_view:
├── case_matters (base)
└── case_milestones (aggregation)
```

---

## 🔒 Security Relationship Patterns

### Row Level Security (RLS)
```
Security Policies:
├── Users can view own law firm data
├── Users can insert own law firm data
├── Users can update own law firm data
├── Users can delete own law firm data
└── Admin can manage all data
```

### Data Classification Relationships
```
Confidentiality Levels:
├── Public (non-sensitive)
├── Standard (business info)
├── Confidential (sensitive)
└── Attorney-Client (privileged)

Retention Categories:
├── Permanent (legal records)
├── Long-Term (business records)
├── Standard (operational)
└── Short-Term (temporary)
```

---

## 🤖 AI Integration Relationships

### Voice Processing Flow
```
voice_note_reference (UUID)
├── voice_processing_status (state)
├── voice_confidence_score (quality)
├── voice_language_detected (language)
├── ai_summary_from_voice (summary)
└── ai_suggested_changes (suggestions)
```

### AI Suggestion Flow
```
ai_suggested (flag)
├── ai_review_status (Pending/Approved/Rejected)
├── ai_suggested_changes (JSONB data)
└── ai_summary_from_voice (voice summary)
```

### Document AI Analysis
```
document_storage
├── ai_document_analysis (analysis)
│   ├── analysis_type (document type)
│   ├── analysis_status (processing state)
│   ├── ai_summary (AI summary)
│   ├── key_extracted_data (JSONB)
│   └── confidence_score (quality)
└── document_versions (version control)
```

---

## 📈 Analytics Relationship Patterns

### Reporting Relationships
```
analytics_events
├── contact_basic_info (user tracking)
├── lead_core (lead analytics)
├── case_matters (case analytics)
├── billing_invoices (financial analytics)
└── calendar_events (scheduling analytics)

dashboard_widgets
├── reporting_templates (widget config)
└── analytics_events (data source)
```

### Performance Monitoring
```
system_audit_logs
├── contact_basic_info (user actions)
├── lead_core (lead changes)
├── case_matters (case changes)
└── billing_invoices (financial changes)

system_error_logs
├── All tables (error tracking)
└── system_configurations (error context)
```

---

## 🔄 Migration Relationship Patterns

### Schema Evolution
```
Migration Patterns:
├── Add new columns (non-breaking)
├── Modify existing columns (breaking)
├── Add new tables (non-breaking)
├── Add new relationships (non-breaking)
└── Remove deprecated features (breaking)
```

### Data Migration
```
Migration Strategies:
├── Forward-only migrations
├── Rollback capabilities
├── Data validation
├── Performance testing
└── Documentation updates
```

---

## 📚 Relationship Documentation Standards

### Naming Conventions
```
Foreign Key Naming:
├── [table_name]_[referenced_table]_[referenced_column]
├── Example: contact_basic_info_law_firm_id
└── Example: lead_core_contact_id

Index Naming:
├── idx_[table_name]_[column_name]
├── Example: idx_contact_basic_info_email
└── Example: idx_lead_core_estimated_value

Constraint Naming:
├── fk_[table_name]_[referenced_table]
├── Example: fk_lead_core_contact
└── Example: fk_case_matters_contact
```

### Documentation Standards
```
Relationship Documentation:
├── Purpose of relationship
├── Cardinality (1:1, 1:Many, Many:Many)
├── Foreign key constraints
├── Index requirements
├── Performance considerations
└── Business rules
```

---

**Last Updated:** August 6, 2025  
**Version:** 2.0  
**Maintained By:** Intakely Development Team 