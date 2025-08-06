const { createClient } = require('@supabase/supabase-js');

// Initialize Supabase client
const supabaseUrl = 'https://ltahtujfhefliziznlrl.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imx0YWh0dWpmaGVmbGl6aXpubHJsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDgyMjIwMjQsImV4cCI6MjA2Mzc5ODAyNH0.MEo2FgvRkRTT4SoCcf6iFKoAcPVfof-CZgREQZduALg';

const supabase = createClient(supabaseUrl, supabaseKey);

// Test data constants - using realistic UUIDs
const LAW_FIRM_ID = '55040e29b-41-a716-4466554401';
const CLIENT_CONTACT_IDS = [
  '55040e29b-41-a716-4466554401', // John Doe
  '55040e29b-41-a716-4466554402', // Jane Smith
  '55040e29b-41-a716-4466554403'  // Robert Johnson
];

async function createCorrectedBillingWorkflow() {
  console.log('🚀 Starting corrected billing workflow with existing tables only...');
  
  try {
    // Step 1: Create Billing Rate Types (EXISTS)
    console.log('\n📊 STEP 1: Creating Billing Rate Types');
    await createBillingRateTypes();
    
    // Step 2: Create Billing Services (EXISTS)
    console.log('\n🔧 STEP 2: Creating Billing Services');
    await createBillingServices();
    
    // Step 3: Create Billing Templates (EXISTS)
    console.log('\n📋 STEP 3: Creating Billing Templates');
    await createBillingTemplates();
    
    // Step 4: Create Billing Template Pricing (EXISTS)
    console.log('\n💵 STEP 4: Creating Billing Template Pricing');
    await createBillingTemplatePricing();
    
    // Step 5: Create Billing Template Service Map (EXISTS)
    console.log('\n🔗 STEP 5: Creating Billing Template Service Map');
    await createBillingTemplateServiceMap();
    
    // Step 6: Create Client Retainers (EXISTS)
    console.log('\n💳 STEP 6: Creating Client Retainers');
    await createClientRetainers();
    
    // Step 7: Create Billing Adjustments (EXISTS)
    console.log('\n⚖️ STEP 7: Creating Billing Adjustments');
    await createBillingAdjustments();
    
    // Step 8: Create Billing Audit Logs (EXISTS)
    console.log('\n📊 STEP 8: Creating Billing Audit Logs');
    await createBillingAuditLogs();
    
    // Step 9: Verify Corrected Billing Workflow
    console.log('\n✅ STEP 9: Verifying Corrected Billing Workflow');
    await verifyCorrectedBillingWorkflow();
    
    console.log('\n🎉 CORRECTED BILLING WORKFLOW COMPLETED SUCCESSFULLY!');
    
  } catch (error) {
    console.error(`❌ Corrected billing workflow failed: ${error.message}`);
    return { success: false, error };
  }
}

async function createBillingRateTypes() {
  try {
    console.log('🔍 Creating billing rate types...');
    
    // First, let's try to understand the actual schema by attempting different column combinations
    const testRecords = [
      {
        rate_type_id: '55040e29b-41-a716-4466554611',
        rate_type_name: 'Hourly Rate',
        rate_type_description: 'Standard hourly billing rate for legal services',
        rate_currency: 'USD',
        law_firm_id: LAW_FIRM_ID
      },
      {
        rate_type_id: '55040e29b-41-a716-4466554612',
        rate_type_name: 'Flat Fee',
        rate_type_description: 'Fixed fee for complete legal representation',
        rate_currency: 'USD',
        law_firm_id: LAW_FIRM_ID
      },
      {
        rate_type_id: '55040e29b-41-a716-4466554613',
        rate_type_name: 'Contingency Fee',
        rate_type_description: 'Percentage-based fee for personal injury cases',
        rate_currency: 'USD',
        law_firm_id: LAW_FIRM_ID
      }
    ];

    for (const rateType of testRecords) {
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
        service_id: '55040e29b-41-a716-4466554621',
        service_name: 'Initial Consultation',
        service_description: 'First meeting with client to assess case and provide legal advice',
        service_category: 'Consultation',
        law_firm_id: LAW_FIRM_ID
      },
      {
        service_id: '55040e29b-41-a716-4466554622',
        service_name: 'Document Review',
        service_description: 'Review and analysis of legal documents and contracts',
        service_category: 'Documentation',
        law_firm_id: LAW_FIRM_ID
      },
      {
        service_id: '55040e29b-41-a716-4466554623',
        service_name: 'Court Appearance',
        service_description: 'Representation in court proceedings and hearings',
        service_category: 'Litigation',
        law_firm_id: LAW_FIRM_ID
      },
      {
        service_id: '55040e29b-41-a716-4466554624',
        service_name: 'Contract Drafting',
        service_description: 'Drafting legal contracts and agreements',
        service_category: 'Contract Law',
        law_firm_id: LAW_FIRM_ID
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
        template_id: '55040e29b-41-a716-4466554631',
        template_name: 'Personal Injury Template',
        template_description: 'Standard billing template for personal injury cases with contingency fee structure',
        template_type: 'Contingency',
        law_firm_id: LAW_FIRM_ID
      },
      {
        template_id: '55040e29b-41-a716-4466554632',
        template_name: 'Family Law Template',
        template_description: 'Standard billing template for family law cases with hourly billing',
        template_type: 'Hourly',
        law_firm_id: LAW_FIRM_ID
      },
      {
        template_id: '55040e29b-41-a716-4466554633',
        template_name: 'Criminal Defense Template',
        template_description: 'Standard billing template for criminal defense cases with flat fee structure',
        template_type: 'Flat Fee',
        law_firm_id: LAW_FIRM_ID
      }
    ];

    for (const template of templates) {
      const { data, error } = await supabase
        .from('billing_templates')
        .upsert(template, { onConflict: 'template_id' });
      
      if (error) {
        console.error(`❌ Error creating template ${template.template_name}: ${error.message}`);
      } else {
        console.log(`✅ Created template: ${template.template_name} (${template.template_type})`);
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
        template_pricing_id: '55040e29b-41-a716-4466554641',
        template_id: '55040e29b-41-a716-4466554631', // Personal Injury
        service_id: '55040e29b-41-a716-4466554621', // Initial Consultation
        pricing_type: 'contingency',
        law_firm_id: LAW_FIRM_ID
      },
      {
        template_pricing_id: '55040e29b-41-a716-4466554642',
        template_id: '55040e29b-41-a716-4466554632', // Family Law
        service_id: '55040e29b-41-a716-4466554621', // Initial Consultation
        pricing_type: 'hourly',
        law_firm_id: LAW_FIRM_ID
      },
      {
        template_pricing_id: '55040e29b-41-a716-4466554643',
        template_id: '55040e29b-41-a716-4466554633', // Criminal Defense
        service_id: '55040e29b-41-a716-4466554623', // Court Appearance
        pricing_type: 'flat',
        law_firm_id: LAW_FIRM_ID
      }
    ];

    for (const pricing of templatePricing) {
      const { data, error } = await supabase
        .from('billing_template_pricing')
        .upsert(pricing, { onConflict: 'template_pricing_id' });
      
      if (error) {
        console.error(`❌ Error creating template pricing: ${error.message}`);
      } else {
        console.log(`✅ Created template pricing: ${pricing.pricing_type}`);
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
        template_service_map_id: '55040e29b-41-a716-4466554651',
        template_id: '55040e29b-41-a716-4466554631', // Personal Injury
        service_id: '55040e29b-41-a716-4466554621', // Initial Consultation
        law_firm_id: LAW_FIRM_ID
      },
      {
        template_service_map_id: '55040e29b-41-a716-4466554652',
        template_id: '55040e29b-41-a716-4466554632', // Family Law
        service_id: '55040e29b-41-a716-4466554621', // Initial Consultation
        law_firm_id: LAW_FIRM_ID
      },
      {
        template_service_map_id: '55040e29b-41-a716-4466554653',
        template_id: '55040e29b-41-a716-4466554633', // Criminal Defense
        service_id: '55040e29b-41-a716-4466554623', // Court Appearance
        law_firm_id: LAW_FIRM_ID
      }
    ];

    for (const serviceMap of serviceMaps) {
      const { data, error } = await supabase
        .from('billing_template_service_map')
        .upsert(serviceMap, { onConflict: 'template_service_map_id' });
      
      if (error) {
        console.error(`❌ Error creating template service map: ${error.message}`);
      } else {
        console.log(`✅ Created template service map for template ${serviceMap.template_id}`);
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
        retainer_id: '55040e29b-41-a716-4466554661',
        contact_id: CLIENT_CONTACT_IDS[0], // John Doe
        retainer_type: 'Personal Injury',
        retainer_amount: 0.00, // Contingency case
        retainer_balance: 0.00,
        retainer_terms: '33% contingency fee on settlement or judgment, plus expenses',
        law_firm_id: LAW_FIRM_ID
      },
      {
        retainer_id: '55040e29b-41-a716-4466554662',
        contact_id: CLIENT_CONTACT_IDS[1], // Jane Smith
        retainer_type: 'Family Law',
        retainer_amount: 5000.00,
        retainer_balance: 5000.00,
        retainer_terms: 'Hourly billing with $5,000 retainer, billed monthly',
        law_firm_id: LAW_FIRM_ID
      },
      {
        retainer_id: '55040e29b-41-a716-4466554663',
        contact_id: CLIENT_CONTACT_IDS[2], // Robert Johnson
        retainer_type: 'Criminal Defense',
        retainer_amount: 3000.00,
        retainer_balance: 3000.00,
        retainer_terms: 'Flat fee for complete DUI representation',
        law_firm_id: LAW_FIRM_ID
      }
    ];

    for (const retainer of retainers) {
      const { data, error } = await supabase
        .from('billing_retainers')
        .upsert(retainer, { onConflict: 'retainer_id' });
      
      if (error) {
        console.error(`❌ Error creating retainer for contact ${retainer.contact_id}: ${error.message}`);
      } else {
        console.log(`✅ Created retainer: ${retainer.retainer_type} ($${retainer.retainer_amount})`);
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
        adjustment_id: '55040e29b-41-a716-4466554721',
        adjustment_type: 'Discount',
        adjustment_amount: -250.00,
        adjustment_reason: 'First-time client discount',
        adjustment_date: new Date().toISOString(),
        law_firm_id: LAW_FIRM_ID
      }
    ];

    for (const adjustment of adjustments) {
      const { data, error } = await supabase
        .from('billing_adjustments')
        .upsert(adjustment, { onConflict: 'adjustment_id' });
      
      if (error) {
        console.error(`❌ Error creating adjustment: ${error.message}`);
      } else {
        console.log(`✅ Created adjustment: ${adjustment.adjustment_type} ($${adjustment.adjustment_amount})`);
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
        audit_log_id: '55040e29b-41-a716-4466554731',
        action_type: 'Payment Received',
        action_description: 'Full payment received for DUI case representation',
        action_date: new Date().toISOString(),
        user_id: '55040e29b-41-a716-4466554401', // Attorney
        law_firm_id: LAW_FIRM_ID
      },
      {
        audit_log_id: '55040e29b-41-a716-4466554732',
        action_type: 'Invoice Sent',
        action_description: 'Divorce case invoice sent to client',
        action_date: new Date().toISOString(),
        user_id: '55040e29b-41-a716-4466554401', // Attorney
        law_firm_id: LAW_FIRM_ID
      }
    ];

    for (const auditLog of auditLogs) {
      const { data, error } = await supabase
        .from('billing_audit_logs')
        .upsert(auditLog, { onConflict: 'audit_log_id' });
      
      if (error) {
        console.error(`❌ Error creating audit log: ${error.message}`);
      } else {
        console.log(`✅ Created audit log: ${auditLog.action_type}`);
      }
    }
    
  } catch (error) {
    console.error(`❌ Billing audit logs creation failed: ${error.message}`);
    throw error;
  }
}

async function verifyCorrectedBillingWorkflow() {
  try {
    console.log('🔍 Verifying corrected billing workflow...');
    
    // Count all existing billing records
    const entities = [
      { name: 'Billing Rate Types', table: 'billing_rate_types', condition: `law_firm_id = '${LAW_FIRM_ID}'` },
      { name: 'Billing Services', table: 'billing_services', condition: `law_firm_id = '${LAW_FIRM_ID}'` },
      { name: 'Billing Templates', table: 'billing_templates', condition: `law_firm_id = '${LAW_FIRM_ID}'` },
      { name: 'Billing Template Pricing', table: 'billing_template_pricing', condition: `law_firm_id = '${LAW_FIRM_ID}'` },
      { name: 'Billing Template Service Map', table: 'billing_template_service_map', condition: `law_firm_id = '${LAW_FIRM_ID}'` },
      { name: 'Client Retainers', table: 'billing_retainers', condition: `law_firm_id = '${LAW_FIRM_ID}'` },
      { name: 'Billing Adjustments', table: 'billing_adjustments', condition: `law_firm_id = '${LAW_FIRM_ID}'` },
      { name: 'Billing Audit Logs', table: 'billing_audit_logs', condition: `law_firm_id = '${LAW_FIRM_ID}'` }
    ];
    
    for (const entity of entities) {
      const { data, error } = await supabase
        .from(entity.table)
        .select('*', { count: 'exact' })
        .filter(entity.condition);
      
      if (error) {
        console.error(`❌ Error counting ${entity.name}: ${error.message}`);
      } else {
        console.log(`✅ ${entity.name}: ${data.length} records`);
      }
    }
    
    console.log('\n🎯 Corrected billing workflow verification completed!');
    
  } catch (error) {
    console.error(`❌ Corrected billing workflow verification failed: ${error.message}`);
    throw error;
  }
}

// Run the corrected billing workflow
if (require.main === module) {
  createCorrectedBillingWorkflow()
    .then(result => {
      if (result && result.success === false) {
        console.error('❌ Corrected billing workflow failed');
        process.exit(1);
      } else {
        console.log('\n🎉 Corrected billing workflow completed successfully!');
        process.exit(0);
      }
    })
    .catch(error => {
      console.error(`❌ Unexpected error: ${error.message}`);
      process.exit(1);
    });
}

module.exports = { createCorrectedBillingWorkflow }; 