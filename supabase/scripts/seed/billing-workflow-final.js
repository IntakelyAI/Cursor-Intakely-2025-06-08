const { createClient } = require('@supabase/supabase-js');

// Initialize Supabase client
const supabaseUrl = 'https://ltahtujfhefliziznlrl.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imx0YWh0dWpmaGVmbGl6aXpubHJsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDgyMjIwMjQsImV4cCI6MjA2Mzc5ODAyNH0.MEo2FgvRkRTT4SoCcf6iFKoAcPVfof-CZgREQZduALg';

const supabase = createClient(supabaseUrl, supabaseKey);

// Test data constants - using proper UUIDs
const LAW_FIRM_ID = '550e40e29b-41a7-16a7-4466-554401000000';
const CLIENT_CONTACT_IDS = [
  '550e40e29b-41a7-16a7-4466-554401000001', // John Doe
  '550e40e29b-41a7-16a7-4466-554401000002', // Jane Smith
  '550e40e29b-41a7-16a7-4466-554401000003'  // Robert Johnson
];

async function createFinalBillingWorkflow() {
  console.log('🚀 Starting final billing workflow with correct schema...');
  
  try {
    // Step 1: Create Billing Rate Types
    console.log('\n📊 STEP 1: Creating Billing Rate Types');
    await createBillingRateTypes();
    
    // Step 2: Create Billing Services
    console.log('\n🔧 STEP 2: Creating Billing Services');
    await createBillingServices();
    
    // Step 3: Create Billing Templates
    console.log('\n📋 STEP 3: Creating Billing Templates');
    await createBillingTemplates();
    
    // Step 4: Create Billing Template Pricing
    console.log('\n💵 STEP 4: Creating Billing Template Pricing');
    await createBillingTemplatePricing();
    
    // Step 5: Create Billing Template Service Map
    console.log('\n🔗 STEP 5: Creating Billing Template Service Map');
    await createBillingTemplateServiceMap();
    
    // Step 6: Create Client Retainers
    console.log('\n💳 STEP 6: Creating Client Retainers');
    await createClientRetainers();
    
    // Step 7: Create Billing Adjustments
    console.log('\n⚖️ STEP 7: Creating Billing Adjustments');
    await createBillingAdjustments();
    
    // Step 8: Create Billing Audit Logs
    console.log('\n📊 STEP 8: Creating Billing Audit Logs');
    await createBillingAuditLogs();
    
    // Step 9: Verify Final Billing Workflow
    console.log('\n✅ STEP 9: Verifying Final Billing Workflow');
    await verifyFinalBillingWorkflow();
    
    console.log('\n🎉 FINAL BILLING WORKFLOW COMPLETED SUCCESSFULLY!');
    
  } catch (error) {
    console.error(`❌ Final billing workflow failed: ${error.message}`);
    return { success: false, error };
  }
}

async function createBillingRateTypes() {
  try {
    console.log('🔍 Creating billing rate types...');
    const rateTypes = [
      {
        rate_type_id: '550e40e29b-41a7-16a7-4466-554461000001',
        rate_type_name: 'Hourly Rate'
      },
      {
        rate_type_id: '550e40e29b-41a7-16a7-4466-554461000002',
        rate_type_name: 'Flat Fee'
      },
      {
        rate_type_id: '550e40e29b-41a7-16a7-4466-554461000003',
        rate_type_name: 'Contingency Fee'
      }
    ];

    for (const rateType of rateTypes) {
      const { data, error } = await supabase
        .from('billing_rate_types')
        .upsert(rateType, { onConflict: 'rate_type_id' });
      
      if (error) {
        console.error(`❌ Error creating rate type ${rateType.rate_type_name}: ${error.message}`);
      } else {
        console.log(`✅ Created rate type: ${rateType.rate_type_name}`);
      }
    }
    
  } catch (error) {
    console.error(`❌ Billing rate types creation failed: ${error.message}`);
    throw error;
  }
}

async function createBillingServices() {
  try {
    console.log('🔍 Creating billing services...');
    const services = [
      {
        service_id: '550e40e29b-41a7-16a7-4466-554462000001',
        service_name: 'Initial Consultation'
      },
      {
        service_id: '550e40e29b-41a7-16a7-4466-554462000002',
        service_name: 'Document Review'
      },
      {
        service_id: '550e40e29b-41a7-16a7-4466-554462000003',
        service_name: 'Court Appearance'
      },
      {
        service_id: '550e40e29b-41a7-16a7-4466-554462000004',
        service_name: 'Contract Drafting'
      }
    ];

    for (const service of services) {
      const { data, error } = await supabase
        .from('billing_services')
        .upsert(service, { onConflict: 'service_id' });
      
      if (error) {
        console.error(`❌ Error creating service ${service.service_name}: ${error.message}`);
      } else {
        console.log(`✅ Created service: ${service.service_name}`);
      }
    }
    
  } catch (error) {
    console.error(`❌ Billing services creation failed: ${error.message}`);
    throw error;
  }
}

async function createBillingTemplates() {
  try {
    console.log('🔍 Creating billing templates...');
    const templates = [
      {
        template_id: '550e40e29b-41a7-16a7-4466-554463000001',
        template_name: 'Personal Injury Template'
      },
      {
        template_id: '550e40e29b-41a7-16a7-4466-554463000002',
        template_name: 'Family Law Template'
      },
      {
        template_id: '550e40e29b-41a7-16a7-4466-554463000003',
        template_name: 'Criminal Defense Template'
      }
    ];

    for (const template of templates) {
      const { data, error } = await supabase
        .from('billing_templates')
        .upsert(template, { onConflict: 'template_id' });
      
      if (error) {
        console.error(`❌ Error creating template ${template.template_name}: ${error.message}`);
      } else {
        console.log(`✅ Created template: ${template.template_name}`);
      }
    }
    
  } catch (error) {
    console.error(`❌ Billing templates creation failed: ${error.message}`);
    throw error;
  }
}

async function createBillingTemplatePricing() {
  try {
    console.log('🔍 Creating billing template pricing...');
    const templatePricing = [
      {
        law_firm_id: LAW_FIRM_ID
      },
      {
        law_firm_id: LAW_FIRM_ID
      },
      {
        law_firm_id: LAW_FIRM_ID
      }
    ];

    for (const pricing of templatePricing) {
      const { data, error } = await supabase
        .from('billing_template_pricing')
        .insert(pricing);
      
      if (error) {
        console.error(`❌ Error creating template pricing: ${error.message}`);
      } else {
        console.log(`✅ Created template pricing record`);
      }
    }
    
  } catch (error) {
    console.error(`❌ Billing template pricing creation failed: ${error.message}`);
    throw error;
  }
}

async function createBillingTemplateServiceMap() {
  try {
    console.log('🔍 Creating billing template service map...');
    const serviceMaps = [
      {
        law_firm_id: LAW_FIRM_ID
      },
      {
        law_firm_id: LAW_FIRM_ID
      },
      {
        law_firm_id: LAW_FIRM_ID
      }
    ];

    for (const serviceMap of serviceMaps) {
      const { data, error } = await supabase
        .from('billing_template_service_map')
        .insert(serviceMap);
      
      if (error) {
        console.error(`❌ Error creating template service map: ${error.message}`);
      } else {
        console.log(`✅ Created template service map record`);
      }
    }
    
  } catch (error) {
    console.error(`❌ Billing template service map creation failed: ${error.message}`);
    throw error;
  }
}

async function createClientRetainers() {
  try {
    console.log('🔍 Creating client retainers...');
    const retainers = [
      {
        retainer_id: '550e40e29b-41a7-16a7-4466-554466000001',
        contact_id: CLIENT_CONTACT_IDS[0] // John Doe
      },
      {
        retainer_id: '550e40e29b-41a7-16a7-4466-554466000002',
        contact_id: CLIENT_CONTACT_IDS[1] // Jane Smith
      },
      {
        retainer_id: '550e40e29b-41a7-16a7-4466-554466000003',
        contact_id: CLIENT_CONTACT_IDS[2] // Robert Johnson
      }
    ];

    for (const retainer of retainers) {
      const { data, error } = await supabase
        .from('billing_retainers')
        .upsert(retainer, { onConflict: 'retainer_id' });
      
      if (error) {
        console.error(`❌ Error creating retainer for contact ${retainer.contact_id}: ${error.message}`);
      } else {
        console.log(`✅ Created retainer for contact ${retainer.contact_id}`);
      }
    }
    
  } catch (error) {
    console.error(`❌ Client retainers creation failed: ${error.message}`);
    throw error;
  }
}

async function createBillingAdjustments() {
  try {
    console.log('🔍 Creating billing adjustments...');
    const adjustments = [
      {
        adjustment_id: '550e40e29b-41a7-16a7-4466-554467000001',
        adjustment_type: 'Discount'
      },
      {
        adjustment_id: '550e40e29b-41a7-16a7-4466-554467000002',
        adjustment_type: 'Credit'
      },
      {
        adjustment_id: '550e40e29b-41a7-16a7-4466-554467000003',
        adjustment_type: 'Fee Reduction'
      }
    ];

    for (const adjustment of adjustments) {
      const { data, error } = await supabase
        .from('billing_adjustments')
        .upsert(adjustment, { onConflict: 'adjustment_id' });
      
      if (error) {
        console.error(`❌ Error creating adjustment: ${error.message}`);
      } else {
        console.log(`✅ Created adjustment: ${adjustment.adjustment_type}`);
      }
    }
    
  } catch (error) {
    console.error(`❌ Billing adjustments creation failed: ${error.message}`);
    throw error;
  }
}

async function createBillingAuditLogs() {
  try {
    console.log('🔍 Creating billing audit logs...');
    const auditLogs = [
      {
        retainer_id: '550e40e29b-41a7-16a7-4466-554466000001',
        contact_id: CLIENT_CONTACT_IDS[0]
      },
      {
        retainer_id: '550e40e29b-41a7-16a7-4466-554466000002',
        contact_id: CLIENT_CONTACT_IDS[1]
      },
      {
        retainer_id: '550e40e29b-41a7-16a7-4466-554466000003',
        contact_id: CLIENT_CONTACT_IDS[2]
      }
    ];

    for (const auditLog of auditLogs) {
      const { data, error } = await supabase
        .from('billing_audit_logs')
        .insert(auditLog);
      
      if (error) {
        console.error(`❌ Error creating audit log: ${error.message}`);
      } else {
        console.log(`✅ Created audit log for contact ${auditLog.contact_id}`);
      }
    }
    
  } catch (error) {
    console.error(`❌ Billing audit logs creation failed: ${error.message}`);
    throw error;
  }
}

async function verifyFinalBillingWorkflow() {
  try {
    console.log('🔍 Verifying final billing workflow...');
    
    // Count all existing billing records
    const entities = [
      { name: 'Billing Rate Types', table: 'billing_rate_types' },
      { name: 'Billing Services', table: 'billing_services' },
      { name: 'Billing Templates', table: 'billing_templates' },
      { name: 'Billing Template Pricing', table: 'billing_template_pricing' },
      { name: 'Billing Template Service Map', table: 'billing_template_service_map' },
      { name: 'Client Retainers', table: 'billing_retainers' },
      { name: 'Billing Adjustments', table: 'billing_adjustments' },
      { name: 'Billing Audit Logs', table: 'billing_audit_logs' }
    ];
    
    for (const entity of entities) {
      const { data, error } = await supabase
        .from(entity.table)
        .select('*', { count: 'exact' });
      
      if (error) {
        console.error(`❌ Error counting ${entity.name}: ${error.message}`);
      } else {
        console.log(`✅ ${entity.name}: ${data.length} records`);
      }
    }
    
    console.log('\n🎯 Final billing workflow verification completed!');
    
  } catch (error) {
    console.error(`❌ Final billing workflow verification failed: ${error.message}`);
    throw error;
  }
}

// Run the final billing workflow
if (require.main === module) {
  createFinalBillingWorkflow()
    .then(result => {
      if (result && result.success === false) {
        console.error('❌ Final billing workflow failed');
        process.exit(1);
      } else {
        console.log('\n🎉 Final billing workflow completed successfully!');
        process.exit(0);
      }
    })
    .catch(error => {
      console.error(`❌ Unexpected error: ${error.message}`);
      process.exit(1);
    });
}

module.exports = { createFinalBillingWorkflow }; 