const { createClient } = require('@supabase/supabase-js');

// Initialize Supabase client
const supabaseUrl = 'https://ltahtujfhefliziznlrl.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imx0YWh0dWpmaGVmbGl6aXpubHJsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDgyMjIwMjQsImV4cCI6MjA2Mzc5ODAyNH0.MEo2FgvRkRTT4SoCcf6iFKoAcPVfof-CZgREQZduALg';

const supabase = createClient(supabaseUrl, supabaseKey);

async function checkBillingTableSchemas() {
  console.log('🔍 Checking actual billing table schemas...');
  
  const billingTables = [
    'law_firm_fee_structures',
    'billing_rate_types',
    'billing_services',
    'billing_templates',
    'billing_template_pricing',
    'billing_template_service_map',
    'billing_retainers',
    'case_billing_summary',
    'billing_invoice_generation',
    'billing_time_entries',
    'billing_expense_allocations',
    'client_payment_transactions',
    'billing_adjustments',
    'billing_audit_logs',
    'law_firm_financial_overview'
  ];
  
  for (const tableName of billingTables) {
    try {
      console.log(`\n📋 Checking schema for ${tableName}...`);
      
      // Try to get one record to see the structure
      const { data, error } = await supabase
        .from(tableName)
        .select('*')
        .limit(1);
      
      if (error) {
        console.error(`❌ Error accessing ${tableName}: ${error.message}`);
      } else {
        console.log(`✅ ${tableName} is accessible`);
        if (data && data.length > 0) {
          console.log(`📊 Sample record columns: ${Object.keys(data[0]).join(', ')}`);
        } else {
          console.log(`📊 Table is empty, checking structure...`);
          // Try a simple insert to see what columns are required
          const testRecord = {
            test_column: 'test_value'
          };
          
          const { error: insertError } = await supabase
            .from(tableName)
            .insert(testRecord);
          
          if (insertError) {
            console.log(`🔍 Insert error reveals required columns: ${insertError.message}`);
          }
        }
      }
    } catch (error) {
      console.error(`❌ Failed to check ${tableName}: ${error.message}`);
    }
  }
}

// Run the schema check
if (require.main === module) {
  checkBillingTableSchemas()
    .then(() => {
      console.log('\n🎉 Schema check completed!');
      process.exit(0);
    })
    .catch(error => {
      console.error(`❌ Schema check failed: ${error.message}`);
      process.exit(1);
    });
}

module.exports = { checkBillingTableSchemas }; 