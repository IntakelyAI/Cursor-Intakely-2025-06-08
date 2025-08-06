const { createClient } = require('@supabase/supabase-js');

// Initialize Supabase client
const supabaseUrl = 'https://ltahtujfhefliziznlrl.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imx0YWh0dWpmaGVmbGl6aXpubHJsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDgyMjIwMjQsImV4cCI6MjA2Mzc5ODAyNH0.MEo2FgvRkRTT4SoCcf6iFKoAcPVfof-CZgREQZduALg';

const supabase = createClient(supabaseUrl, supabaseKey);

async function discoverBillingSchema() {
  console.log('🔍 Discovering actual billing table schemas...');
  
  const billingTables = [
    'billing_rate_types',
    'billing_services', 
    'billing_templates',
    'billing_template_pricing',
    'billing_template_service_map',
    'billing_retainers',
    'billing_adjustments',
    'billing_audit_logs'
  ];
  
  for (const tableName of billingTables) {
    console.log(`\n📋 Discovering schema for ${tableName}...`);
    
    // Test different column combinations to find the actual schema
    const testColumns = [
      ['id'],
      ['rate_type_id', 'rate_type_name'],
      ['service_id', 'service_name'],
      ['template_id', 'template_name'],
      ['retainer_id', 'contact_id'],
      ['adjustment_id', 'adjustment_type'],
      ['audit_log_id', 'action_type'],
      ['law_firm_id'],
      ['created_at'],
      ['updated_at']
    ];
    
    for (const columns of testColumns) {
      try {
        const { data, error } = await supabase
          .from(tableName)
          .select(columns.join(', '))
          .limit(1);
        
        if (!error) {
          console.log(`✅ ${tableName} supports columns: ${columns.join(', ')}`);
          break;
        }
      } catch (error) {
        // Continue to next column combination
      }
    }
    
    // Try to insert a minimal record to see what's required
    const minimalRecord = {
      test_field: 'test_value'
    };
    
    try {
      const { error } = await supabase
        .from(tableName)
        .insert(minimalRecord);
      
      if (error) {
        console.log(`🔍 ${tableName} insert error: ${error.message}`);
      } else {
        console.log(`✅ ${tableName} accepts minimal record`);
      }
    } catch (error) {
      console.log(`❌ ${tableName} insert failed: ${error.message}`);
    }
  }
}

// Run the schema discovery
if (require.main === module) {
  discoverBillingSchema()
    .then(() => {
      console.log('\n🎉 Schema discovery completed!');
      process.exit(0);
    })
    .catch(error => {
      console.error(`❌ Schema discovery failed: ${error.message}`);
      process.exit(1);
    });
}

module.exports = { discoverBillingSchema }; 