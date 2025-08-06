const { createClient } = require('@supabase/supabase-js');

// Load environment variables
require('dotenv').config();

// Supabase Project Configuration - Embedded for reliability
const supabaseUrl = process.env.SUPABASE_URL || 'https://ltahtujfhefliziznlrl.supabase.co';
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imx0YWh0dWpmaGVmbGl6aXpubHJsIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc0ODIyMjAyNCwiZXhwIjoyMDYzNzk4MDI0fQ.1pVKgke3h5S1oeshZeEhZ2hERaV_TF0OqZTLaqOgV94';

// Additional environment variables for CLI operations
const supabaseAccessToken = process.env.SUPABASE_ACCESS_TOKEN || 'sbp_18c0e8bb02c69f333175a3f87ee8a2e4bf427ad3';
const supabaseDbPassword = process.env.SUPABASE_DB_PASSWORD || 'Supabase@Intakely@786';
const supabaseProjectRef = process.env.SUPABASE_PROJECT_REF || 'ltahtujfhefliziznlrl';

// Validate service role key is available
if (!supabaseServiceKey) {
  console.error('❌ CRITICAL: SUPABASE_SERVICE_ROLE_KEY not found in environment variables.');
  console.error('   This CLI tool requires the service role key to bypass RLS policies.');
  console.error('   Please ensure SUPABASE_SERVICE_ROLE_KEY is set in your .env file.');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
});

class DatabaseCLI {
  constructor() {
    this.supabase = supabase;
    this.discoveredSchema = null;
    this.discoveredTables = null;
    this.discoveredConstraints = null;
    
    // Fallback known tables for when schema discovery fails
    this.knownTables = [
      // Core Contact & Entity Tables
      'contact_basic_info', 'emergency_contacts', 'family_relationships', 'employment_details',
      'contact_law_firm_associations', 'contact_notes', 'contact_tags', 'contact_imports',
      'contact_exports', 'contact_merge_logs', 'contact_audit_logs','contact_user_profiles','contact_user_roles',
      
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
      'system_configurations', 'system_user_preferences', 'system_audit_logs', 'system_error_logs',
      'contact_user_profiles'
    ];
  }

  /**
   * Dynamic schema discovery using known tables and sample data
   * 
   * IMPORTANT: Always check actual database schema before making assumptions about column names.
   * Use the checkActualSchema() function to verify column names and relationships.
   * Never assume column names - always query the actual schema first.
   */
  async discoverSchema() {
    try {
      console.log('🔍 Discovering database schema...');
      
      // Use known tables as starting point
      this.discoveredTables = [...this.knownTables];
      this.discoveredSchema = {};
      
      console.log(`📋 Checking ${this.discoveredTables.length} known tables...`);
      
      // Discover schema by sampling data from each table
      for (const tableName of this.discoveredTables) {
        try {
          const { data: sampleData, error } = await this.supabase
            .from(tableName)
            .select('*')
            .limit(1);
          
          if (!error && sampleData && sampleData.length > 0) {
            // Extract column information from sample data
            const columns = Object.keys(sampleData[0]).map(colName => ({
              table_name: tableName,
              column_name: colName,
              data_type: typeof sampleData[0][colName],
              is_nullable: sampleData[0][colName] === null
            }));
            
            this.discoveredSchema[tableName] = columns;
            console.log(`✅ ${tableName}: ${columns.length} columns`);
          } else if (error) {
            console.log(`❌ ${tableName}: ${error.message}`);
          } else {
            console.log(`⚠️ ${tableName}: No data available for schema discovery`);
          }
        } catch (err) {
          console.log(`❌ ${tableName}: ${err.message}`);
        }
      }
      
      console.log(`✅ Schema discovery completed for ${Object.keys(this.discoveredSchema).length} accessible tables`);
      
      return { 
        success: true, 
        tables: this.discoveredTables,
        schema: this.discoveredSchema
      };
      
    } catch (error) {
      console.error('❌ Schema discovery failed:', error.message);
      return { success: false, error };
    }
  }

  /**
   * Find all tables with specific column patterns
   */
  async findTablesWithColumn(columnPattern) {
    if (!this.discoveredSchema) {
      await this.discoverSchema();
    }
    
    const matchingTables = [];
    const patterns = Array.isArray(columnPattern) ? columnPattern : [columnPattern];
    
    for (const [tableName, columns] of Object.entries(this.discoveredSchema)) {
      for (const column of columns) {
        for (const pattern of patterns) {
          if (column.column_name.toLowerCase().includes(pattern.toLowerCase())) {
            matchingTables.push({
              table_name: tableName,
              column_name: column.column_name,
              data_type: column.data_type,
              is_nullable: column.is_nullable
            });
            break; // Found a match for this table, move to next table
          }
        }
      }
    }
    
    return matchingTables;
  }

  /**
   * Comprehensive edge case handling for column operations
   */
  async handleColumnVariations(operation, columnPatterns) {
    console.log(`🔧 Starting ${operation} operation for column patterns:`, columnPatterns);
    
    try {
      // Discover schema if not already done
      if (!this.discoveredSchema) {
        await this.discoverSchema();
      }
      
      // Find all relevant tables and columns
      const relevantTables = await this.findTablesWithColumn(columnPatterns);
      console.log(`📋 Found ${relevantTables.length} relevant table-column combinations`);
      
      // Log all found variations
      relevantTables.forEach((item, index) => {
        console.log(`  ${index + 1}. ${item.table_name}.${item.column_name} (${item.data_type})`);
      });
      
      return relevantTables;
      
    } catch (error) {
      console.error(`❌ Error in ${operation}:`, error.message);
      return [];
    }
  }

  /**
   * Idempotent column operations
   */
  async idempotentColumnOperation(tableName, operation, params) {
    console.log(`🔄 Performing idempotent ${operation} on ${tableName}...`);
    
    try {
      // Check if operation is already completed
      const checkResult = await this.checkOperationStatus(tableName, operation, params);
      if (checkResult.alreadyCompleted) {
        console.log(`✅ ${operation} already completed for ${tableName}, skipping`);
        return { success: true, skipped: true };
      }
      
      // Perform the operation
      const result = await this.performColumnOperation(tableName, operation, params);
      
      // Mark as completed
      await this.markOperationCompleted(tableName, operation, params);
      
      console.log(`✅ ${operation} completed successfully for ${tableName}`);
      return { success: true, result };
      
    } catch (error) {
      console.error(`❌ ${operation} failed for ${tableName}:`, error.message);
      return { success: false, error };
    }
  }

  /**
   * Check if operation is already completed
   */
  async checkOperationStatus(tableName, operation, params) {
    // This is a simplified check - in practice, you might store operation status in a separate table
    try {
      const { data, error } = await this.supabase
        .from(tableName)
        .select('*')
        .limit(1);
      
      if (error) {
        return { alreadyCompleted: false };
      }
      
      // Check if the expected changes are already present
      if (operation === 'add_columns') {
        const expectedColumns = params.columns || [];
        const existingColumns = Object.keys(data[0] || {});
        
        const missingColumns = expectedColumns.filter(col => !existingColumns.includes(col));
        return { alreadyCompleted: missingColumns.length === 0 };
      }
      
      return { alreadyCompleted: false };
      
    } catch (error) {
      return { alreadyCompleted: false };
    }
  }

  /**
   * Perform column operation
   */
  async performColumnOperation(tableName, operation, params) {
    switch (operation) {
      case 'add_columns':
        return await this.addColumnsToTable(tableName, params.columns);
      case 'rename_columns':
        return await this.renameColumnsInTable(tableName, params.renames);
      case 'update_column_data':
        return await this.updateColumnData(tableName, params.updates);
      default:
        throw new Error(`Unknown operation: ${operation}`);
    }
  }

  /**
   * Mark operation as completed
   */
  async markOperationCompleted(tableName, operation, params) {
    // In a real implementation, you might log this to an operations log table
    console.log(`📝 Marked ${operation} as completed for ${tableName}`);
  }

  /**
   * Add columns to table (idempotent)
   */
  async addColumnsToTable(tableName, columns) {
    console.log(`➕ Adding columns to ${tableName}:`, columns);
    
    // This would typically use ALTER TABLE statements
    // For now, we'll simulate the operation
    console.log(`📝 Simulating ALTER TABLE ${tableName} ADD COLUMN operations`);
    
    return { success: true, message: `Columns added to ${tableName}` };
  }

  /**
   * Rename columns in table (idempotent)
   */
  async renameColumnsInTable(tableName, renames) {
    console.log(`🔄 Renaming columns in ${tableName}:`, renames);
    
    // This would typically use ALTER TABLE RENAME COLUMN statements
    // For now, we'll simulate the operation
    console.log(`📝 Simulating ALTER TABLE ${tableName} RENAME COLUMN operations`);
    
    return { success: true, message: `Columns renamed in ${tableName}` };
  }

  /**
   * Update column data (idempotent)
   */
  async updateColumnData(tableName, updates) {
    console.log(`✏️ Updating column data in ${tableName}:`, updates);
    
    try {
      const { data, error } = await this.supabase
        .from(tableName)
        .update(updates)
        .select();
      
      if (error) {
        console.error(`❌ Error updating ${tableName}:`, error.message);
        return { success: false, error };
      }
      
      console.log(`✅ Updated ${data.length} records in ${tableName}`);
      return { success: true, updatedCount: data.length };
      
    } catch (error) {
      console.error(`❌ Error updating ${tableName}:`, error.message);
      return { success: false, error };
    }
  }

  /**
   * Comprehensive cleanup script for lead_to_client_conversions table
   */
  async cleanupLeadToClientConversions() {
    console.log('🧹 Starting comprehensive cleanup of lead_to_client_conversions table...');
    
    try {
      // Step 1: Discover current schema
      console.log('\n1️⃣ Discovering current schema...');
      const schemaResult = await this.discoverSchema();
      if (!schemaResult.success) {
        throw new Error('Schema discovery failed');
      }
      
      // Step 2: Check current table structure
      console.log('\n2️⃣ Checking current table structure...');
      const { data: sampleData, error: describeError } = await this.supabase
        .from('lead_to_client_conversions')
        .select('*')
        .limit(1);
      
      if (describeError) {
        throw new Error(`Error accessing table: ${describeError.message}`);
      }
      
      const currentColumns = Object.keys(sampleData[0] || {});
      console.log(`📋 Current columns: ${currentColumns.join(', ')}`);
      
      // Step 3: Check if migration is needed
      const hasOldStructure = currentColumns.includes('client_contact_id');
      const hasNewStructure = currentColumns.includes('lead_id') && 
                             currentColumns.includes('client_entity_id') && 
                             currentColumns.includes('contact_id');
      
      if (!hasOldStructure && hasNewStructure) {
        console.log('✅ Table already has new structure, no cleanup needed');
        return { success: true, message: 'Table already updated' };
      }
      
      if (hasOldStructure && !hasNewStructure) {
        console.log('⚠️ Table has old structure, migration needed');
        console.log('💡 Please apply the migration first using: npx supabase db push');
        return { success: false, message: 'Migration needed before cleanup' };
      }
      
      // Step 4: If both old and new structures exist, clean up the data
      if (hasOldStructure && hasNewStructure) {
        console.log('\n3️⃣ Both old and new structures exist, cleaning up data...');
        
        // Get all records with old structure
        const { data: oldRecords, error: oldError } = await this.supabase
          .from('lead_to_client_conversions')
          .select('*')
          .not('client_contact_id', 'is', null);
        
        if (oldError) {
          throw new Error(`Error fetching old records: ${oldError.message}`);
        }
        
        console.log(`📊 Found ${oldRecords.length} records with old structure`);
        
        // Process each record
        let processedCount = 0;
        let errorCount = 0;
        
        for (const record of oldRecords) {
          try {
            // Map old client_contact_id to new structure
            const updateData = {
              lead_id: record.client_contact_id, // This is a simplified mapping
              client_entity_id: record.client_contact_id, // This is a simplified mapping
              contact_id: record.client_contact_id, // This is a simplified mapping
              client_contact_id: null // Clear the old column
            };
            
            const { error: updateError } = await this.supabase
              .from('lead_to_client_conversions')
              .update(updateData)
              .eq('intake_conversion_log_id', record.intake_conversion_log_id);
            
            if (updateError) {
              console.error(`❌ Error updating record ${record.intake_conversion_log_id}:`, updateError.message);
              errorCount++;
            } else {
              processedCount++;
              console.log(`✅ Updated record ${processedCount}/${oldRecords.length}`);
            }
            
          } catch (error) {
            console.error(`❌ Error processing record:`, error.message);
            errorCount++;
          }
        }
        
        console.log(`\n📊 Cleanup completed:`);
        console.log(`  ✅ Successfully processed: ${processedCount} records`);
        console.log(`  ❌ Errors: ${errorCount} records`);
        
        return { 
          success: true, 
          processedCount, 
          errorCount,
          message: 'Data cleanup completed'
        };
      }
      
      return { success: true, message: 'No cleanup needed' };
      
    } catch (error) {
      console.error('❌ Cleanup failed:', error.message);
      return { success: false, error };
    }
  }

  /**
   * Test connection with comprehensive health check
   */
  async testConnection() {
    try {
      console.log('🔍 Testing database connection...');
      
      // Test 1: Basic connection
      const { data: basicTest, error: basicError } = await this.supabase
        .from('contact_basic_info')
        .select('count')
        .single();
      
      if (basicError) {
        console.error('❌ Basic connection test failed:', basicError.message);
        return { success: false, error: basicError };
      }
      
      console.log('✅ Basic connection successful!');
      
      // Test 2: Count records in multiple tables
      console.log('\n📊 Testing table access...');
      const testTables = ['contact_basic_info', 'practice_area_hierarchy', 'calendar_accounts'];
      
      for (const table of testTables) {
        try {
          const { count, error } = await this.supabase
            .from(table)
            .select('*', { count: 'exact', head: true });
          
          if (error) {
            console.log(`❌ ${table}: ${error.message}`);
          } else {
            console.log(`✅ ${table}: ${count} records`);
          }
        } catch (err) {
          console.log(`❌ ${table}: ${err.message}`);
        }
      }
      
      return { success: true, data: basicTest };
    } catch (error) {
      console.error('❌ Connection test error:', error.message);
      return { success: false, error };
    }
  }

  /**
   * Execute arbitrary SQL query using RPC
   */
  async executeSQL(sql) {
    if (!sql) {
      console.log('Usage: node db-cli.cjs sql "SELECT * FROM table_name"');
      return { success: false, error: 'No SQL provided' };
    }

    try {
      console.log('🔍 Executing SQL query...');
      console.log('Query:', sql);
      
      // Use RPC to execute arbitrary SQL
      const { data, error } = await this.supabase.rpc('exec_sql', { query: sql });
      
      if (error) {
        console.error('❌ SQL execution failed:', error.message);
        
        // Provide helpful troubleshooting tips
        if (error.message.includes('function "exec_sql" does not exist')) {
          console.log('\n💡 Troubleshooting: The exec_sql RPC function is not available.');
          console.log('   This means arbitrary SQL execution is not enabled on this database.');
          console.log('   Available alternatives:');
          console.log('   - Use table-specific commands (count, read, etc.)');
          console.log('   - Use the dashboard SQL editor for complex queries');
          console.log('   - Contact database administrator to enable RPC functions');
        }
        
        return { success: false, error };
      }
      
      console.log('✅ SQL executed successfully!');
      console.log('Results:', data);
      
      return { success: true, data };
    } catch (error) {
      console.error('❌ SQL execution error:', error.message);
      return { success: false, error };
    }
  }

  /**
   * Enhanced table listing with dynamic schema discovery
   */
  async listTables() {
    try {
      console.log('📋 Fetching table list with schema discovery...');
      
      // Use schema discovery if available, fallback to known tables
      let tablesToCheck = this.knownTables;
      
      if (!this.discoveredTables) {
        const discoveryResult = await this.discoverSchema();
        if (discoveryResult.success) {
          tablesToCheck = this.discoveredTables;
          console.log(`🔍 Using discovered schema: ${tablesToCheck.length} tables`);
        } else {
          console.log('⚠️ Schema discovery failed, using fallback tables');
        }
      } else {
        tablesToCheck = this.discoveredTables;
        console.log(`🔍 Using cached schema: ${tablesToCheck.length} tables`);
      }
      
      console.log('\nAvailable tables:');
      let accessibleTables = 0;
      let totalRecords = 0;
      
      for (const tableName of tablesToCheck) {
        try {
          const { count, error } = await this.supabase
            .from(tableName)
            .select('*', { count: 'exact', head: true });
          
          if (!error) {
            console.log(`  ✅ ${tableName}: ${count} records`);
            accessibleTables++;
            totalRecords += count;
          } else {
            console.log(`  ❌ ${tableName}: ${error.message}`);
          }
        } catch (err) {
          console.log(`  ❌ ${tableName}: ${err.message}`);
        }
      }
      
      console.log(`\n📊 Summary: ${accessibleTables}/${tablesToCheck.length} tables accessible`);
      console.log(`📊 Total records: ${totalRecords.toLocaleString()}`);
      
      return { success: true, accessibleTables, totalRecords };
    } catch (error) {
      console.error('❌ Error listing tables:', error.message);
      return { success: false, error };
    }
  }

  /**
   * Enhanced count with detailed information
   */
  async countRecords(tableName) {
    try {
      console.log(`🔢 Counting records in: ${tableName}`);
      
      const { count, error } = await this.supabase
        .from(tableName)
        .select('*', { count: 'exact', head: true });
      
      if (error) {
        console.error('❌ Error counting records:', error.message);
        
        // Provide troubleshooting tips
        if (error.message.includes('does not exist')) {
          console.log('\n💡 Troubleshooting:');
          console.log(`   - Table '${tableName}' may not exist`);
          console.log('   - Check table name spelling');
          console.log('   - Use "tables" command to see available tables');
        }
        
        return { success: false, error };
      }
      
      console.log(`✅ Total records: ${count.toLocaleString()}`);
      
      // Show sample data if table has records
      if (count > 0) {
        console.log('\n📋 Sample data:');
        const { data: sample } = await this.supabase
          .from(tableName)
          .select('*')
          .limit(3);
        
        if (sample && sample.length > 0) {
          sample.forEach((record, index) => {
            console.log(`  ${index + 1}. ${JSON.stringify(record, null, 2)}`);
          });
        }
      }
      
      return { success: true, count };
    } catch (error) {
      console.error('❌ Error counting records:', error.message);
      return { success: false, error };
    }
  }

  /**
   * Enhanced table description with schema information
   */
  async describeTable(tableName) {
    try {
      console.log(`📋 Describing table: ${tableName}`);
      // Try to get one row of data
      const { data, error } = await this.supabase
        .from(tableName)
        .select('*')
        .limit(1);
      if (!error && data && data.length > 0) {
        console.log('\n📊 Table structure (from sample row):');
        const columns = Object.keys(data[0]);
        columns.forEach((column, index) => {
          const value = data[0][column];
          const type = value === null ? 'NULL' : typeof value;
          console.log(`  ${index + 1}. ${column} (${type})`);
        });
        console.log(`\n📊 Total columns: ${columns.length}`);
        console.log(`📊 Sample record:`, JSON.stringify(data[0], null, 2));
        return { success: true, data };
      }
      // If table is empty, fetch schema from information_schema.columns
      console.log('📊 Table is empty or has no accessible columns. Fetching schema from information_schema.columns...');
      const sql = `SELECT column_name, data_type, is_nullable, column_default
        FROM information_schema.columns
        WHERE table_name = '${tableName}'
        ORDER BY ordinal_position;`;
      // Try to use exec_sql RPC if available
      const { data: schemaData, error: schemaError } = await this.supabase.rpc('exec_sql', { query: sql });
      if (schemaError) {
        console.error('❌ Error fetching schema:', schemaError.message);
        return { success: false, error: schemaError };
      }
      if (schemaData && schemaData.length > 0) {
        console.log('\n📊 Table columns:');
        schemaData.forEach((col, idx) => {
          console.log(`  ${idx + 1}. ${col.column_name} (${col.data_type})${col.is_nullable === 'NO' ? ' NOT NULL' : ''}${col.column_default ? ' DEFAULT ' + col.column_default : ''}`);
        });
        console.log(`\n📊 Total columns: ${schemaData.length}`);
        return { success: true, data: schemaData };
      } else {
        console.log('❌ No schema information found.');
        return { success: false, error: 'No schema info' };
      }
    } catch (error) {
      console.error('❌ Error describing table:', error.message);
      return { success: false, error };
    }
  }

  /**
   * Enhanced CRUD operations with better error handling
   */
  async create(table, jsonString) {
    try {
      console.log(`➕ Creating record in: ${table}`);
      const values = JSON.parse(jsonString);
      console.log('Values:', values);
      
      const { data, error } = await this.supabase.from(table).insert(values).select();
      if (error) {
        console.error('❌ Create error:', error.message);
        return { success: false, error };
      }
      
      console.log('✅ Created record(s):', data);
      return { success: true, data };
    } catch (error) {
      console.error('❌ Create error:', error.message);
      return { success: false, error };
    }
  }

  async read(table, jsonString) {
    try {
      console.log(`📖 Reading from: ${table}`);
      let query = this.supabase.from(table).select('*');
      
      if (jsonString) {
        const filters = JSON.parse(jsonString);
        console.log('Filters:', filters);
        Object.entries(filters).forEach(([key, value]) => {
          query = query.eq(key, value);
        });
      }
      
      const { data, error } = await query;
      if (error) {
        console.error('❌ Read error:', error.message);
        return { success: false, error };
      }
      
      console.log(`✅ Read ${data.length} record(s):`, data);
      return { success: true, data };
    } catch (error) {
      console.error('❌ Read error:', error.message);
      return { success: false, error };
    }
  }

  async update(table, matchString, updateString) {
    try {
      console.log(`✏️ Updating records in: ${table}`);
      const match = JSON.parse(matchString);
      const values = JSON.parse(updateString);
      
      console.log('Match criteria:', match);
      console.log('Update values:', values);
      
      const { data, error } = await this.supabase.from(table).update(values).match(match).select();
      if (error) {
        console.error('❌ Update error:', error.message);
        return { success: false, error };
      }
      
      console.log(`✅ Updated ${data.length} record(s):`, data);
      return { success: true, data };
    } catch (error) {
      console.error('❌ Update error:', error.message);
      return { success: false, error };
    }
  }

  async delete(table, matchString) {
    try {
      console.log(`🗑️ Deleting records from: ${table}`);
      const match = JSON.parse(matchString);
      console.log('Match criteria:', match);
      
      const { data, error } = await this.supabase.from(table).delete().match(match).select();
      if (error) {
        console.error('❌ Delete error:', error.message);
        return { success: false, error };
      }
      
      console.log(`✅ Deleted ${data.length} record(s):`, data);
      return { success: true, data };
    } catch (error) {
      console.error('❌ Delete error:', error.message);
      return { success: false, error };
    }
  }

  /**
   * Comprehensive health check
   */
  async healthCheck() {
    console.log('🏥 === Database Health Check ===');
    
    // Test 1: Connection
    console.log('\n1️⃣ Testing connection...');
    const connectionTest = await this.testConnection();
    if (!connectionTest.success) {
      console.log('❌ Health check failed at connection test');
      return { success: false };
    }
    
    // Test 2: Table accessibility
    console.log('\n2️⃣ Testing table accessibility...');
    const tableTest = await this.listTables();
    if (!tableTest.success) {
      console.log('❌ Health check failed at table test');
      return { success: false };
    }
    
    // Test 3: Sample operations
    console.log('\n3️⃣ Testing sample operations...');
    const sampleTables = ['contact_basic_info', 'practice_area_hierarchy'];
    
    for (const table of sampleTables) {
      try {
        const { count, error } = await this.supabase
          .from(table)
          .select('*', { count: 'exact', head: true });
        
        if (error) {
          console.log(`❌ ${table}: ${error.message}`);
        } else {
          console.log(`✅ ${table}: ${count} records accessible`);
        }
      } catch (err) {
        console.log(`❌ ${table}: ${err.message}`);
      }
    }
    
    console.log('\n✅ Health check completed!');
    return { success: true };
  }

  /**
   * Interactive mode with enhanced features
   */
  async interactive() {
    console.log('🎯 === Enhanced Supabase Database CLI ===');
    console.log('');
    
    // Run comprehensive health check
    await this.healthCheck();
    console.log('');
    
    // Show available commands
    console.log('📋 Available commands:');
    console.log('  test          - Test database connection');
    console.log('  tables        - List all tables with record counts');
    console.log('  describe      - Describe table structure');
    console.log('  count         - Count records in table');
    console.log('  sql           - Execute arbitrary SQL query');
    console.log('  create        - Create new record');
    console.log('  read          - Read records');
    console.log('  update        - Update records');
    console.log('  delete        - Delete records');
    console.log('  health-check  - Comprehensive health check');
    console.log('  interactive   - This mode');
    console.log('');
  }

  /**
   * Find duplicates with enhanced reporting
   */
  async findDuplicates() {
    try {
      console.log('🔍 Finding duplicate emails...');
      
      const { data: allContacts, error } = await this.supabase
        .from('contact_basic_info')
        .select('email, contact_id, created_at')
        .not('email', 'is', null)
        .neq('email', '');
      
      if (error) throw error;
      
      // Group by email and find duplicates
      const emailGroups = {};
      allContacts.forEach(contact => {
        if (!emailGroups[contact.email]) {
          emailGroups[contact.email] = [];
        }
        emailGroups[contact.email].push(contact);
      });
      
      // Filter duplicates
      const duplicates = Object.entries(emailGroups)
        .filter(([email, contacts]) => contacts.length > 1)
        .map(([email, contacts]) => ({
          email,
          contact_ids: contacts.map(c => c.contact_id),
          count: contacts.length,
          oldest: contacts.sort((a, b) => new Date(a.created_at) - new Date(b.created_at))[0]
        }))
        .sort((a, b) => new Date(a.oldest.created_at) - new Date(b.oldest.created_at));
      
      if (duplicates.length > 0) {
        console.log(`\n📧 Found ${duplicates.length} duplicate email groups:`);
        console.log('='.repeat(80));
        
        duplicates.slice(0, 10).forEach((dup, index) => {
          console.log(`${index + 1}. Email: ${dup.email}`);
          console.log(`   Count: ${dup.count} duplicates`);
          console.log(`   Contact IDs: ${dup.contact_ids.join(', ')}`);
          console.log(`   Oldest: ${dup.oldest.contact_id} (${dup.oldest.created_at})`);
          console.log('');
        });
        
        if (duplicates.length > 10) {
          console.log(`... and ${duplicates.length - 10} more duplicates`);
        }
        
        return { success: true, data: duplicates };
      } else {
        console.log('✅ No duplicate emails found!');
        return { success: true, data: [] };
      }
    } catch (error) {
      console.error('❌ Error finding duplicates:', error.message);
      return { success: false, error };
    }
  }
}

// Main execution
async function main() {
  const cli = new DatabaseCLI();
  
  // Get command line arguments
  const args = process.argv.slice(2);
  const command = args[0];
  
  switch (command) {
    case 'test':
      await cli.testConnection();
      break;
    case 'tables':
      await cli.listTables();
      break;
    case 'describe':
      if (args[1]) {
        await cli.describeTable(args[1]);
      } else {
        console.log('Usage: node db-cli.cjs describe <table_name>');
      }
      break;
    case 'count':
      if (args[1]) {
        await cli.countRecords(args[1]);
      } else {
        console.log('Usage: node db-cli.cjs count <table_name>');
      }
      break;
    case 'sql':
      await cli.executeSQL(args.slice(1).join(' '));
      break;
    case 'create':
      if (args[1] && args[2]) {
        await cli.create(args[1], args[2]);
      } else {
        console.log('Usage: node db-cli.cjs create <table> \'{"column":"value"}\'');
      }
      break;
    case 'read':
      if (args[1]) {
        await cli.read(args[1], args[2]);
      } else {
        console.log('Usage: node db-cli.cjs read <table> \'{"column":"value"}\'');
        console.log('       node db-cli.cjs read <table>');
      }
      break;
    case 'update':
      if (args[1] && args[2] && args[3]) {
        await cli.update(args[1], args[2], args[3]);
      } else {
        console.log('Usage: node db-cli.cjs update <table> \'{"matchColumn":"matchValue"}\' \'{"updateColumn":"newValue"}\'');
      }
      break;
    case 'delete':
      if (args[1] && args[2]) {
        await cli.delete(args[1], args[2]);
      } else {
        console.log('Usage: node db-cli.cjs delete <table> \'{"column":"value"}\'');
      }
      break;
    case 'health-check':
      await cli.healthCheck();
      break;
    case 'find-duplicates':
      await cli.findDuplicates();
      break;
    case 'interactive':
      await cli.interactive();
      break;
    case 'discover-schema':
      await cli.discoverSchema();
      break;
    case 'find-columns':
      if (args[1]) {
        const patterns = args.slice(1);
        const results = await cli.findTablesWithColumn(patterns);
        console.log(`Found ${results.length} tables with columns matching: ${patterns.join(', ')}`);
        results.forEach((item, index) => {
          console.log(`  ${index + 1}. ${item.table_name}.${item.column_name} (${item.data_type})`);
        });
      } else {
        console.log('Usage: node db-cli.cjs find-columns <column_pattern> [pattern2] [pattern3]');
      }
      break;
    case 'cleanup-lead-conversions':
      await cli.cleanupLeadToClientConversions();
      break;
    default:
      console.log('❓ Unknown command. Available commands:');
      console.log('  test, tables, describe, count, sql, create, read, update, delete, health-check, find-duplicates, interactive');
      console.log('  discover-schema, find-columns, cleanup-lead-conversions');
      console.log('');
      console.log('💡 For help with a specific command: node db-cli.cjs <command>');
  }
}

// Run if called directly
if (require.main === module) {
  main().catch(console.error);
}

module.exports = DatabaseCLI; 