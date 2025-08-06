const { createClient } = require('@supabase/supabase-js');

// Initialize Supabase client
const supabaseUrl = 'https://ltahtujfhefliziznlrl.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imx0YWh0dWpmaGVmbGl6aXpubHJsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDgyMjIwMjQsImV4cCI6MjA2Mzc5ODAyNH0.MEo2FgvRkRTT4SoCcf6iFKoAcPVfof-CZgREQZduALg';

const supabase = createClient(supabaseUrl, supabaseKey);

async function checkBillingSchema() {
  console.log('🔍 Checking billing table schema...');
  
  const billingTables = [
    'billing_rate_types',
    'billing_services', 
    'billing_templates',
    'billing_retainers',
    'billing_invoices',
    'billing_payments',
    'billing_adjustments',
    'billing_audit_logs'
  ];
  
  for (const tableName of billingTables) {
    try {
      console.log(`\n📋 Checking table: ${tableName}`);
      
      // Try to get one record to see the structure
      const { data, error } = await supabase
        .from(tableName)
        .select('*')
        .limit(1);
      
      if (error) {
        console.log(`❌ Table ${tableName} error: ${error.message}`);
      } else {
        console.log(`✅ Table ${tableName} exists`);
        if (data && data.length > 0) {
          console.log(`📊 Sample columns: ${Object.keys(data[0]).join(', ')}`);
        } else {
          console.log(`📊 Table is empty, checking schema...`);
          // Try to insert a test record to see what columns are required
          const testRecord = { law_firm_id: '55040e29b-41-a716-4466554401' };
          const { error: insertError } = await supabase
            .from(tableName)
            .insert(testRecord);
          
          if (insertError) {
            console.log(`❌ Insert error shows required columns: ${insertError.message}`);
          }
        }
      }
    } catch (error) {
      console.log(`❌ Error checking ${tableName}: ${error.message}`);
    }
  }
}

// Run the schema check
if (require.main === module) {
  checkBillingSchema()
    .then(() => {
      console.log('\n🎯 Schema check completed!');
      process.exit(0);
    })
    .catch(error => {
      console.error(`❌ Schema check failed: ${error.message}`);
      process.exit(1);
    });
}

module.exports = { checkBillingSchema }; 