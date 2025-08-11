const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '../../.env' });

// Initialize Supabase client
const supabaseUrl = process.env.SUPABASE_URL || 'https://ltahtujfhefliziznlrl.supabase.co';
const supabaseKey = process.env.SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imx0YWh0dWpmaGVmbGl6aXpubHJsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDgyMjIwMjQsImV4cCI6MjA2Mzc5ODAyNH0.MEo2FgvRkRTT4SoCcf6iFKoAcPVfof-CZgREQZduALg';

const supabase = createClient(supabaseUrl, supabaseKey);

// Required AI-enabled fields that should be in all tables
const REQUIRED_AI_FIELDS = [
  'ai_suggested',
  'ai_review_status', 
  'ai_suggested_changes',
  'voice_note_reference',
  'ai_summary_from_voice',
  'voice_processing_status',
  'voice_confidence_score',
  'voice_language_detected'
];

// Required audit trail fields
const REQUIRED_AUDIT_FIELDS = [
  'created_by',
  'modified_by',
  'created_at',
  'updated_at'
];

// Required legal practice fields
const REQUIRED_LEGAL_FIELDS = [
  'law_firm_id',
  'priority_level',
  'client_confidentiality_level',
  'compliance_status',
  'data_retention_category'
];

// All required fields combined
const ALL_REQUIRED_FIELDS = [
  ...REQUIRED_AI_FIELDS,
  ...REQUIRED_AUDIT_FIELDS,
  ...REQUIRED_LEGAL_FIELDS
];

// Known tables to validate
const KNOWN_TABLES = [
  // Core Contact & Entity Tables
  'contact_basic_info', 'emergency_contacts', 'family_relationships', 'employment_details',
  'contact_law_firm_associations', 'contact_notes', 'contact_tags', 'contact_imports',
  'contact_exports', 'contact_merge_logs', 'contact_audit_logs', 'contact_user_profiles', 'contact_user_roles',
  
  // Law Firm & Practice Tables
  'law_firm_profiles', 'law_firm_addresses', 'law_firm_branches', 'law_firm_departments',
  'law_firm_staff_profiles', 'law_firm_services', 'practice_areas', 'practice_area_hierarchy',
  'law_firm_practice_areas', 'law_firm_billing_templates', 'law_firm_document_templates',
  
  // Lead Management Tables
  'lead_core', 'lead_interactions', 'lead_notes', 'lead_pipeline', 'lead_pipeline_stages',
  'lead_sources', 'lead_status', 'lead_to_client_conversions',
  
  // Intake & Consultation Tables
  'intake_consultation_appointments', 'intake_workflow_templates', 'intake_sessions',
  'intake_forms', 'intake_form_responses', 'intake_documents', 'intake_notes',
  'intake_communications', 'intake_reminders', 'intake_conflicts', 'intake_qualification',
  
  // Client Management Tables
  'client_entities', 'client_corporate_profiles', 'client_individual_profiles',
  'client_contracts', 'client_retainer_accounts', 'client_trust_accounts',
  'client_statuses', 'client_notes', 'client_communications', 'client_preferences',
  'client_portal_access', 'client_feedback', 'client_intake_pipeline', 'client_relationship_networks',
  
  // Case Management Tables
  'case_matters', 'case_notes', 'case_documents', 'case_communications',
  'case_tasks', 'case_milestones',
  
  // Billing Tables
  'billing_invoices', 'billing_payments', 'billing_rate_cards', 'billing_templates',
  'billing_rate_types', 'billing_service_rates', 'billing_payment_methods',
  'billing_payment_reminders', 'billing_overdue_payments', 'billing_revenue_analytics',
  'billing_financial_reports', 'billing_tax_management',
  
  // Calendar & Scheduling Tables
  'calendar_providers', 'calendar_accounts', 'calendar_events', 'calendar_event_types',
  'calendar_availability_slots', 'calendar_attorney_preferences', 'calendar_attorney_availability_patterns',
  'calendar_attorney_booking_rules', 'calendar_appointment_reschedules', 'calendar_appointment_reminders',
  'calendar_intake_integration', 'calendar_client_booking_requests', 'calendar_appointment_confirmation_logs',
  'calendar_intake_event_links',
  
  // Document Management Tables
  'document_storage', 'document_categories', 'document_versions',
  'document_access_logs', 'document_templates',
  
  // Communication & Notification Tables
  'communications', 'notifications', 'email_templates', 'sms_templates',
  'communication_logs', 'notification_preferences',
  
  // Task & Workflow Tables
  'tasks', 'task_categories', 'task_assignments', 'task_progress_logs',
  
  // Analytics & Reporting Tables
  'analytics_events', 'reporting_templates', 'dashboard_widgets',
  
  // System & Configuration Tables
  'system_configurations', 'system_user_preferences', 'system_audit_logs', 'system_error_logs'
];

async function validateAIFields() {
  console.log('🔍 Starting AI field validation for all tables...');
  console.log(`📋 Checking ${KNOWN_TABLES.length} known tables`);
  console.log(`📋 Required AI fields: ${REQUIRED_AI_FIELDS.length}`);
  console.log(`📋 Required audit fields: ${REQUIRED_AUDIT_FIELDS.length}`);
  console.log(`📋 Required legal fields: ${REQUIRED_LEGAL_FIELDS.length}`);
  console.log('');

  const validationResults = {
    totalTables: KNOWN_TABLES.length,
    accessibleTables: 0,
    compliantTables: 0,
    nonCompliantTables: [],
    missingFields: {},
    errors: []
  };

  for (const tableName of KNOWN_TABLES) {
    try {
      console.log(`🔍 Checking table: ${tableName}`);
      
      // Try to get one row to check schema
      const { data, error } = await supabase
        .from(tableName)
        .select('*')
        .limit(1);
      
      if (error) {
        console.log(`❌ ${tableName}: ${error.message}`);
        validationResults.errors.push({
          table: tableName,
          error: error.message
        });
        continue;
      }
      
      validationResults.accessibleTables++;
      
      if (data && data.length > 0) {
        const actualColumns = Object.keys(data[0]);
        const missingFields = [];
        
        // Check for required fields
        for (const requiredField of ALL_REQUIRED_FIELDS) {
          if (!actualColumns.includes(requiredField)) {
            missingFields.push(requiredField);
          }
        }
        
        if (missingFields.length === 0) {
          console.log(`✅ ${tableName}: All required fields present`);
          validationResults.compliantTables++;
        } else {
          console.log(`❌ ${tableName}: Missing fields: ${missingFields.join(', ')}`);
          validationResults.nonCompliantTables.push(tableName);
          validationResults.missingFields[tableName] = missingFields;
        }
      } else {
        console.log(`⚠️ ${tableName}: No data available for schema check`);
        validationResults.nonCompliantTables.push(tableName);
        validationResults.missingFields[tableName] = ['No data available'];
      }
      
    } catch (error) {
      console.log(`❌ ${tableName}: ${error.message}`);
      validationResults.errors.push({
        table: tableName,
        error: error.message
      });
    }
  }
  
  // Print summary
  console.log('\n📊 === VALIDATION SUMMARY ===');
  console.log(`Total tables: ${validationResults.totalTables}`);
  console.log(`Accessible tables: ${validationResults.accessibleTables}`);
  console.log(`Compliant tables: ${validationResults.compliantTables}`);
  console.log(`Non-compliant tables: ${validationResults.nonCompliantTables.length}`);
  console.log(`Errors: ${validationResults.errors.length}`);
  
  if (validationResults.nonCompliantTables.length > 0) {
    console.log('\n❌ NON-COMPLIANT TABLES:');
    validationResults.nonCompliantTables.forEach(table => {
      const missingFields = validationResults.missingFields[table];
      console.log(`  - ${table}: Missing ${missingFields.join(', ')}`);
    });
  }
  
  if (validationResults.errors.length > 0) {
    console.log('\n❌ ERRORS:');
    validationResults.errors.forEach(error => {
      console.log(`  - ${error.table}: ${error.error}`);
    });
  }
  
  console.log('\n📋 RECOMMENDATIONS:');
  if (validationResults.compliantTables === validationResults.accessibleTables) {
    console.log('✅ All accessible tables are compliant with AI field requirements!');
  } else {
    console.log('⚠️ Some tables need to be updated with required AI fields.');
    console.log('💡 Run database migrations to add missing fields.');
  }
  
  return validationResults;
}

async function generateMigrationScript(validationResults) {
  console.log('\n📝 === GENERATING MIGRATION SCRIPT ===');
  
  if (validationResults.nonCompliantTables.length === 0) {
    console.log('✅ No migration needed - all tables are compliant!');
    return;
  }
  
  let migrationScript = `-- AI Field Standardization Migration
-- Generated on: ${new Date().toISOString()}
-- This script adds missing AI-enabled fields to non-compliant tables

`;

  for (const tableName of validationResults.nonCompliantTables) {
    const missingFields = validationResults.missingFields[tableName];
    
    if (missingFields.includes('No data available')) {
      continue; // Skip tables with no data
    }
    
    migrationScript += `-- Add missing fields to ${tableName}
ALTER TABLE ${tableName} ADD COLUMN IF NOT EXISTS ai_suggested BOOLEAN DEFAULT FALSE;
ALTER TABLE ${tableName} ADD COLUMN IF NOT EXISTS ai_review_status VARCHAR(50) CHECK (ai_review_status IN ('Pending', 'Approved', 'Rejected'));
ALTER TABLE ${tableName} ADD COLUMN IF NOT EXISTS ai_suggested_changes JSONB;
ALTER TABLE ${tableName} ADD COLUMN IF NOT EXISTS voice_note_reference UUID;
ALTER TABLE ${tableName} ADD COLUMN IF NOT EXISTS ai_summary_from_voice TEXT;
ALTER TABLE ${tableName} ADD COLUMN IF NOT EXISTS voice_processing_status VARCHAR(20) CHECK (voice_processing_status IN ('Pending', 'Processing', 'Completed', 'Failed'));
ALTER TABLE ${tableName} ADD COLUMN IF NOT EXISTS voice_confidence_score DECIMAL(3,2) CHECK (voice_confidence_score BETWEEN 0.00 AND 1.00);
ALTER TABLE ${tableName} ADD COLUMN IF NOT EXISTS voice_language_detected VARCHAR(10);

-- Add audit trail fields
ALTER TABLE ${tableName} ADD COLUMN IF NOT EXISTS created_by UUID;
ALTER TABLE ${tableName} ADD COLUMN IF NOT EXISTS modified_by UUID;
ALTER TABLE ${tableName} ADD COLUMN IF NOT EXISTS created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP;
ALTER TABLE ${tableName} ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP;

-- Add legal practice fields
ALTER TABLE ${tableName} ADD COLUMN IF NOT EXISTS law_firm_id UUID;
ALTER TABLE ${tableName} ADD COLUMN IF NOT EXISTS priority_level INTEGER DEFAULT 3 CHECK (priority_level BETWEEN 1 AND 5);
ALTER TABLE ${tableName} ADD COLUMN IF NOT EXISTS client_confidentiality_level VARCHAR(20) DEFAULT 'Standard' CHECK (client_confidentiality_level IN ('Public', 'Standard', 'Confidential', 'Attorney-Client'));
ALTER TABLE ${tableName} ADD COLUMN IF NOT EXISTS compliance_status VARCHAR(20) DEFAULT 'Compliant' CHECK (compliance_status IN ('Compliant', 'Under Review', 'Non-Compliant'));
ALTER TABLE ${tableName} ADD COLUMN IF NOT EXISTS data_retention_category VARCHAR(30) DEFAULT 'Standard' CHECK (data_retention_category IN ('Permanent', 'Long-Term', 'Standard', 'Short-Term'));

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_${tableName}_law_firm_id ON ${tableName}(law_firm_id);
CREATE INDEX IF NOT EXISTS idx_${tableName}_ai_suggested ON ${tableName}(ai_suggested);
CREATE INDEX IF NOT EXISTS idx_${tableName}_priority_level ON ${tableName}(priority_level);
CREATE INDEX IF NOT EXISTS idx_${tableName}_created_at ON ${tableName}(created_at);
CREATE INDEX IF NOT EXISTS idx_${tableName}_voice_processing_status ON ${tableName}(voice_processing_status);

`;
  }
  
  // Write migration script to file
  const fs = require('fs');
  const migrationPath = 'supabase/migrations/ai-field-standardization.sql';
  
  try {
    fs.writeFileSync(migrationPath, migrationScript);
    console.log(`✅ Migration script written to: ${migrationPath}`);
  } catch (error) {
    console.error(`❌ Error writing migration script: ${error.message}`);
  }
}

// Main execution
if (require.main === module) {
  validateAIFields()
    .then(async (results) => {
      await generateMigrationScript(results);
      console.log('\n🎉 AI field validation completed!');
      process.exit(0);
    })
    .catch((error) => {
      console.error('❌ AI field validation failed:', error);
      process.exit(1);
    });
}

module.exports = { validateAIFields, generateMigrationScript }; 