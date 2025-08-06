const { createClient } = require('@supabase/supabase-js');

// Initialize Supabase client
const supabaseUrl = 'https://ltahtujfhefliziznlrl.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imx0YWh0dWpmaGVmbGl6aXpubHJsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDgyMjIwMjQsImV4cCI6MjA2Mzc5ODAyNH0.MEo2FgvRkRTT4SoCcf6iFKoAcPVfof-CZgREQZduALg';

const supabase = createClient(supabaseUrl, supabaseKey);

async function testBasicBilling() {
  console.log('🧪 Testing basic billing functionality...');
  
  try {
    // Test 1: Try to insert a simple billing rate type
    console.log('\n📊 Test 1: Creating a simple billing rate type...');
    const testRateType = {
      rate_type_name: 'Test Hourly Rate'
    };
    
    const { data: rateData, error: rateError } = await supabase
      .from('billing_rate_types')
      .insert(testRateType)
      .select();
    
    if (rateError) {
      console.error(`❌ Rate type creation failed: ${rateError.message}`);
    } else {
      console.log(`✅ Rate type created successfully: ${rateData[0].rate_type_name}`);
    }
    
    // Test 2: Try to insert a simple billing service
    console.log('\n🔧 Test 2: Creating a simple billing service...');
    const testService = {
      service_name: 'Test Consultation'
    };
    
    const { data: serviceData, error: serviceError } = await supabase
      .from('billing_services')
      .insert(testService)
      .select();
    
    if (serviceError) {
      console.error(`❌ Service creation failed: ${serviceError.message}`);
    } else {
      console.log(`✅ Service created successfully: ${serviceData[0].service_name}`);
    }
    
    // Test 3: Try to insert a simple billing template
    console.log('\n📋 Test 3: Creating a simple billing template...');
    const testTemplate = {
      template_name: 'Test Template'
    };
    
    const { data: templateData, error: templateError } = await supabase
      .from('billing_templates')
      .insert(testTemplate)
      .select();
    
    if (templateError) {
      console.error(`❌ Template creation failed: ${templateError.message}`);
    } else {
      console.log(`✅ Template created successfully: ${templateData[0].template_name}`);
    }
    
    // Test 4: Check what records we have
    console.log('\n📊 Test 4: Checking current records...');
    const tables = ['billing_rate_types', 'billing_services', 'billing_templates'];
    
    for (const table of tables) {
      const { data, error } = await supabase
        .from(table)
        .select('*');
      
      if (error) {
        console.error(`❌ Error checking ${table}: ${error.message}`);
      } else {
        console.log(`✅ ${table}: ${data.length} records`);
        if (data.length > 0) {
          console.log(`   Sample record: ${JSON.stringify(data[0], null, 2)}`);
        }
      }
    }
    
    console.log('\n🎉 Basic billing tests completed!');
    
  } catch (error) {
    console.error(`❌ Basic billing test failed: ${error.message}`);
    throw error;
  }
}

// Run the basic test
if (require.main === module) {
  testBasicBilling()
    .then(() => {
      console.log('\n🎉 All tests completed successfully!');
      process.exit(0);
    })
    .catch(error => {
      console.error(`❌ Test failed: ${error.message}`);
      process.exit(1);
    });
}

module.exports = { testBasicBilling }; 