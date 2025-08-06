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

async function createCompleteBillingWorkflow() {
  console.log('🚀 Starting comprehensive billing workflow with realistic data...');
  
  try {
    // Step 1: Create Law Firm Fee Structures (Foundation)
    console.log('\n💰 STEP 1: Creating Law Firm Fee Structures');
    await createLawFirmFeeStructures();
    
    // Step 2: Create Billing Rate Types
    console.log('\n📊 STEP 2: Creating Billing Rate Types');
    await createBillingRateTypes();
    
    // Step 3: Create Billing Services
    console.log('\n🔧 STEP 3: Creating Billing Services');
    await createBillingServices();
    
    // Step 4: Create Billing Templates
    console.log('\n📋 STEP 4: Creating Billing Templates');
    await createBillingTemplates();
    
    // Step 5: Create Billing Template Pricing
    console.log('\n💵 STEP 5: Creating Billing Template Pricing');
    await createBillingTemplatePricing();
    
    // Step 6: Create Billing Template Service Map
    console.log('\n🔗 STEP 6: Creating Billing Template Service Map');
    await createBillingTemplateServiceMap();
    
    // Step 7: Create Client Retainers
    console.log('\n💳 STEP 7: Creating Client Retainers');
    await createClientRetainers();
    
    // Step 8: Create Case Billing Summary
    console.log('\n📈 STEP 8: Creating Case Billing Summary');
    await createCaseBillingSummary();
    
    // Step 9: Create Billing Invoice Generation
    console.log('\n🧾 STEP 9: Creating Billing Invoice Generation');
    await createBillingInvoiceGeneration();
    
    // Step 10: Create Billing Time Entries
    console.log('\n⏰ STEP 10: Creating Billing Time Entries');
    await createBillingTimeEntries();
    
    // Step 11: Create Billing Expense Allocations
    console.log('\n💸 STEP 11: Creating Billing Expense Allocations');
    await createBillingExpenseAllocations();
    
    // Step 12: Create Client Payment Transactions
    console.log('\n💵 STEP 12: Creating Client Payment Transactions');
    await createClientPaymentTransactions();
    
    // Step 13: Create Billing Adjustments
    console.log('\n⚖️ STEP 13: Creating Billing Adjustments');
    await createBillingAdjustments();
    
    // Step 14: Create Billing Audit Logs
    console.log('\n📊 STEP 14: Creating Billing Audit Logs');
    await createBillingAuditLogs();
    
    // Step 15: Create Law Firm Financial Overview
    console.log('\n📊 STEP 15: Creating Law Firm Financial Overview');
    await createLawFirmFinancialOverview();
    
    // Step 16: Verify Complete Billing Workflow
    console.log('\n✅ STEP 16: Verifying Complete Billing Workflow');
    await verifyCompleteBillingWorkflow();
    
    console.log('\n🎉 COMPLETE BILLING WORKFLOW COMPLETED SUCCESSFULLY!');
    
  } catch (error) {
    console.error(`❌ Billing workflow failed: ${error.message}`);
    return { success: false, error };
  }
}

async function createLawFirmFeeStructures() {
  try {
    console.log('🔍 Creating law firm fee structures...');
    const feeStructures = [
      {
        fee_structure_id: '55040e29b-41-a716-4466554601',
        firm_id: LAW_FIRM_ID,
        practice_area_id: '55040e29b-41-a716-4466554301', // Personal Injury
        fee_type: 'contingency',
        default_rate: 33.33,
        structure_details: {
          contingency_percentage: 33.33,
          expenses_reimbursed: true,
          settlement_threshold: 10000
        },
        effective_date: new Date().toISOString().split('T')[0],
        is_active: true
      },
      {
        fee_structure_id: '55040e29b-41-a716-4466554602',
        firm_id: LAW_FIRM_ID,
        practice_area_id: '55040e29b-41-a716-4466554302', // Family Law
        fee_type: 'hourly',
        default_rate: 250.00,
        structure_details: {
          hourly_rate: 250.00,
          retainer_required: 5000.00,
          billing_increment: 0.25
        },
        effective_date: new Date().toISOString().split('T')[0],
        is_active: true
      },
      {
        fee_structure_id: '55040e29b-41-a716-4466554603',
        firm_id: LAW_FIRM_ID,
        practice_area_id: '55040e29b-41-a716-4466554303', // Criminal Defense
        fee_type: 'flat',
        default_rate: 3000.00,
        structure_details: {
          flat_fee: 3000.00,
          payment_plan_available: true,
          includes_appeals: false
        },
        effective_date: new Date().toISOString().split('T')[0],
        is_active: true
      }
    ];

    for (const structure of feeStructures) {
      const { data, error } = await supabase
        .from('law_firm_fee_structures')
        .upsert(structure, { onConflict: 'fee_structure_id' });
      
      if (error) {
        console.error(`❌ Error creating fee structure ${structure.fee_type}: ${error.message}`);
      } else {
        console.log(`✅ Created fee structure: ${structure.fee_type} ($${structure.default_rate})`);
      }
    }
    
  } catch (error) {
    console.error(`❌ Law firm fee structures creation failed: ${error.message}`);
    throw error;
  }
}

async function createBillingRateTypes() {
  try {
    console.log('🔍 Creating billing rate types...');
    const rateTypes = [
      {
        rate_type_id: '55040e29b-41-a716-4466554611',
        rate_type_name: 'Hourly Rate',
        rate_type_description: 'Standard hourly billing rate for legal services',
        rate_amount: 250.00,
        rate_currency: 'USD',
        is_active: true,
        law_firm_id: LAW_FIRM_ID
      },
      {
        rate_type_id: '55040e29b-41-a716-4466554612',
        rate_type_name: 'Flat Fee',
        rate_type_description: 'Fixed fee for complete legal representation',
        rate_amount: 3000.00,
        rate_currency: 'USD',
        is_active: true,
        law_firm_id: LAW_FIRM_ID
      },
      {
        rate_type_id: '55040e29b-41-a716-4466554613',
        rate_type_name: 'Contingency Fee',
        rate_type_description: 'Percentage-based fee for personal injury cases',
        rate_amount: 33.33,
        rate_currency: 'USD',
        is_active: true,
        law_firm_id: LAW_FIRM_ID
      }
    ];

    for (const rateType of rateTypes) {
      const { data, error } = await supabase
        .from('billing_rate_types')
        .upsert(rateType, { onConflict: 'rate_type_id' });
      
      if (error) {
        console.error(`❌ Error creating rate type ${rateType.rate_type_name}: ${error.message}`);
      } else {
        console.log(`✅ Created rate type: ${rateType.rate_type_name} ($${rateType.rate_amount})`);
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
        default_rate_type_id: '55040e29b-41-a716-4466554611',
        default_rate_amount: 250.00,
        is_active: true,
        law_firm_id: LAW_FIRM_ID
      },
      {
        service_id: '55040e29b-41-a716-4466554622',
        service_name: 'Document Review',
        service_description: 'Review and analysis of legal documents and contracts',
        service_category: 'Documentation',
        default_rate_type_id: '55040e29b-41-a716-4466554611',
        default_rate_amount: 200.00,
        is_active: true,
        law_firm_id: LAW_FIRM_ID
      },
      {
        service_id: '55040e29b-41-a716-4466554623',
        service_name: 'Court Appearance',
        service_description: 'Representation in court proceedings and hearings',
        service_category: 'Litigation',
        default_rate_type_id: '55040e29b-41-a716-4466554611',
        default_rate_amount: 350.00,
        is_active: true,
        law_firm_id: LAW_FIRM_ID
      },
      {
        service_id: '55040e29b-41-a716-4466554624',
        service_name: 'Contract Drafting',
        service_description: 'Drafting legal contracts and agreements',
        service_category: 'Contract Law',
        default_rate_type_id: '55040e29b-41-a716-4466554612',
        default_rate_amount: 1500.00,
        is_active: true,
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
        console.log(`✅ Created service: ${service.service_name} ($${service.default_rate_amount})`);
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
        template_terms: '33% contingency fee on settlement or judgment, plus expenses',
        is_active: true,
        law_firm_id: LAW_FIRM_ID
      },
      {
        template_id: '55040e29b-41-a716-4466554632',
        template_name: 'Family Law Template',
        template_description: 'Standard billing template for family law cases with hourly billing',
        template_type: 'Hourly',
        template_terms: 'Hourly rate billing with $5,000 retainer requirement',
        is_active: true,
        law_firm_id: LAW_FIRM_ID
      },
      {
        template_id: '55040e29b-41-a716-4466554633',
        template_name: 'Criminal Defense Template',
        template_description: 'Standard billing template for criminal defense cases with flat fee structure',
        template_type: 'Flat Fee',
        template_terms: 'Flat fee for complete representation, payment plans available',
        is_active: true,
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
        base_amount: 0.00,
        contingency_percentage: 33.33,
        is_active: true,
        law_firm_id: LAW_FIRM_ID
      },
      {
        template_pricing_id: '55040e29b-41-a716-4466554642',
        template_id: '55040e29b-41-a716-4466554632', // Family Law
        service_id: '55040e29b-41-a716-4466554621', // Initial Consultation
        pricing_type: 'hourly',
        base_amount: 250.00,
        hourly_rate: 250.00,
        is_active: true,
        law_firm_id: LAW_FIRM_ID
      },
      {
        template_pricing_id: '55040e29b-41-a716-4466554643',
        template_id: '55040e29b-41-a716-4466554633', // Criminal Defense
        service_id: '55040e29b-41-a716-4466554623', // Court Appearance
        pricing_type: 'flat',
        base_amount: 3000.00,
        flat_fee: 3000.00,
        is_active: true,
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
        console.log(`✅ Created template pricing: ${pricing.pricing_type} ($${pricing.base_amount})`);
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
        is_included: true,
        is_active: true,
        law_firm_id: LAW_FIRM_ID
      },
      {
        template_service_map_id: '55040e29b-41-a716-4466554652',
        template_id: '55040e29b-41-a716-4466554632', // Family Law
        service_id: '55040e29b-41-a716-4466554621', // Initial Consultation
        is_included: true,
        is_active: true,
        law_firm_id: LAW_FIRM_ID
      },
      {
        template_service_map_id: '55040e29b-41-a716-4466554653',
        template_id: '55040e29b-41-a716-4466554633', // Criminal Defense
        service_id: '55040e29b-41-a716-4466554623', // Court Appearance
        is_included: true,
        is_active: true,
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
        is_active: true,
        law_firm_id: LAW_FIRM_ID
      },
      {
        retainer_id: '55040e29b-41-a716-4466554662',
        contact_id: CLIENT_CONTACT_IDS[1], // Jane Smith
        retainer_type: 'Family Law',
        retainer_amount: 5000.00,
        retainer_balance: 5000.00,
        retainer_terms: 'Hourly billing with $5,000 retainer, billed monthly',
        is_active: true,
        law_firm_id: LAW_FIRM_ID
      },
      {
        retainer_id: '55040e29b-41-a716-4466554663',
        contact_id: CLIENT_CONTACT_IDS[2], // Robert Johnson
        retainer_type: 'Criminal Defense',
        retainer_amount: 3000.00,
        retainer_balance: 3000.00,
        retainer_terms: 'Flat fee for complete DUI representation',
        is_active: true,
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

async function createCaseBillingSummary() {
  try {
    console.log('🔍 Creating case billing summary...');
    const billingSummaries = [
      {
        billing_summary_id: '55040e29b-41-a716-4466554671',
        case_id: '55040e29b-41-a716-4466554491', // Personal Injury case
        billing_status: 'Active',
        total_billable_hours: 0.00, // Will be calculated from time entries
        total_billed_amount: 0.00, // Will be calculated from time entries
        total_payments_received: 0.00, // Will be calculated from payments
        outstanding_balance: 0.00, // Will be calculated
        last_billed_date: null,
        next_billing_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        law_firm_id: LAW_FIRM_ID
      },
      {
        billing_summary_id: '55040e29b-41-a716-4466554672',
        case_id: '55040e29b-41-a716-4466554492', // Family Law case
        billing_status: 'Active',
        total_billable_hours: 0.00,
        total_billed_amount: 0.00,
        total_payments_received: 0.00,
        outstanding_balance: 0.00,
        last_billed_date: null,
        next_billing_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        law_firm_id: LAW_FIRM_ID
      },
      {
        billing_summary_id: '55040e29b-41-a716-4466554673',
        case_id: '55040e29b-41-a716-4466554493', // Criminal Defense case
        billing_status: 'Active',
        total_billable_hours: 0.00,
        total_billed_amount: 0.00,
        total_payments_received: 0.00,
        outstanding_balance: 0.00,
        last_billed_date: null,
        next_billing_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        law_firm_id: LAW_FIRM_ID
      }
    ];

    for (const summary of billingSummaries) {
      const { data, error } = await supabase
        .from('case_billing_summary')
        .upsert(summary, { onConflict: 'billing_summary_id' });
      
      if (error) {
        console.error(`❌ Error creating billing summary: ${error.message}`);
      } else {
        console.log(`✅ Created billing summary for case ${summary.case_id}`);
      }
    }
    
  } catch (error) {
    console.error(`❌ Case billing summary creation failed: ${error.message}`);
    throw error;
  }
}

async function createBillingInvoiceGeneration() {
  try {
    console.log('🔍 Creating billing invoice generation...');
    const invoices = [
      {
        invoice_id: '55040e29b-41-a716-4466554681',
        crm_client_entity_id: CLIENT_CONTACT_IDS[0], // John Doe
        case_id: '55040e29b-41-a716-4466554491', // Personal Injury case
        invoice_number: 'INV-2024-001',
        invoice_date: new Date().toISOString().split('T')[0],
        due_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        invoice_status: 'Pending',
        total_billed_amount: 0.00, // Contingency case
        total_payments_received: 0.00,
        outstanding_balance: 0.00,
        payment_terms: '33% contingency fee on settlement or judgment',
        law_firm_id: LAW_FIRM_ID
      },
      {
        invoice_id: '55040e29b-41-a716-4466554682',
        crm_client_entity_id: CLIENT_CONTACT_IDS[1], // Jane Smith
        case_id: '55040e29b-41-a716-4466554492', // Family Law case
        invoice_number: 'INV-2024-002',
        invoice_date: new Date().toISOString().split('T')[0],
        due_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        invoice_status: 'Sent',
        total_billed_amount: 2500.00,
        total_payments_received: 0.00,
        outstanding_balance: 2500.00,
        payment_terms: 'Net 30 days',
        law_firm_id: LAW_FIRM_ID
      },
      {
        invoice_id: '55040e29b-41-a716-4466554683',
        crm_client_entity_id: CLIENT_CONTACT_IDS[2], // Robert Johnson
        case_id: '55040e29b-41-a716-4466554493', // Criminal Defense case
        invoice_number: 'INV-2024-003',
        invoice_date: new Date().toISOString().split('T')[0],
        due_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        invoice_status: 'Paid',
        total_billed_amount: 3000.00,
        total_payments_received: 3000.00,
        outstanding_balance: 0.00,
        payment_terms: 'Payment in full upon receipt',
        law_firm_id: LAW_FIRM_ID
      }
    ];

    for (const invoice of invoices) {
      const { data, error } = await supabase
        .from('billing_invoice_generation')
        .upsert(invoice, { onConflict: 'invoice_id' });
      
      if (error) {
        console.error(`❌ Error creating invoice ${invoice.invoice_number}: ${error.message}`);
      } else {
        console.log(`✅ Created invoice: ${invoice.invoice_number} ($${invoice.total_billed_amount})`);
      }
    }
    
  } catch (error) {
    console.error(`❌ Billing invoice generation creation failed: ${error.message}`);
    throw error;
  }
}

async function createBillingTimeEntries() {
  try {
    console.log('🔍 Creating billing time entries...');
    const timeEntries = [
      {
        time_entry_id: '55040e29b-41-a716-4466554691',
        case_id: '55040e29b-41-a716-4466554492', // Family Law case
        billed_by: '55040e29b-41-a716-4466554401', // Attorney
        billing_date: new Date().toISOString().split('T')[0],
        start_time: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
        end_time: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(), // 1 hour ago
        description: 'Initial client consultation and case assessment',
        billing_rate: 250.00,
        billing_status: 'Billed',
        invoice_id: '55040e29b-41-a716-4466554682',
        law_firm_id: LAW_FIRM_ID
      },
      {
        time_entry_id: '55040e29b-41-a716-4466554692',
        case_id: '55040e29b-41-a716-4466554492', // Family Law case
        billed_by: '55040e29b-41-a716-4466554401', // Attorney
        billing_date: new Date().toISOString().split('T')[0],
        start_time: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(), // 4 hours ago
        end_time: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
        description: 'Document review and preparation of divorce petition',
        billing_rate: 250.00,
        billing_status: 'Billed',
        invoice_id: '55040e29b-41-a716-4466554682',
        law_firm_id: LAW_FIRM_ID
      }
    ];

    for (const timeEntry of timeEntries) {
      const { data, error } = await supabase
        .from('billing_time_entries')
        .upsert(timeEntry, { onConflict: 'time_entry_id' });
      
      if (error) {
        console.error(`❌ Error creating time entry: ${error.message}`);
      } else {
        console.log(`✅ Created time entry: ${timeEntry.description} ($${timeEntry.billing_rate}/hr)`);
      }
    }
    
  } catch (error) {
    console.error(`❌ Billing time entries creation failed: ${error.message}`);
    throw error;
  }
}

async function createBillingExpenseAllocations() {
  try {
    console.log('🔍 Creating billing expense allocations...');
    const expenses = [
      {
        expense_id: '55040e29b-41-a716-4466554701',
        matter_id: '55040e29b-41-a716-4466554492', // Family Law case
        expense_type: 'filing_fee',
        expense_date: new Date().toISOString().split('T')[0],
        description: 'Court filing fee for divorce petition',
        amount: 250.00,
        receipt_url: '/receipts/filing_fee_001.pdf',
        status: 'approved',
        law_firm_id: LAW_FIRM_ID
      },
      {
        expense_id: '55040e29b-41-a716-4466554702',
        matter_id: '55040e29b-41-a716-4466554493', // Criminal Defense case
        expense_type: 'expert',
        expense_date: new Date().toISOString().split('T')[0],
        description: 'Expert witness consultation fee',
        amount: 500.00,
        receipt_url: '/receipts/expert_witness_001.pdf',
        status: 'approved',
        law_firm_id: LAW_FIRM_ID
      }
    ];

    for (const expense of expenses) {
      const { data, error } = await supabase
        .from('billing_expense_allocations')
        .upsert(expense, { onConflict: 'expense_id' });
      
      if (error) {
        console.error(`❌ Error creating expense allocation: ${error.message}`);
      } else {
        console.log(`✅ Created expense allocation: ${expense.description} ($${expense.amount})`);
      }
    }
    
  } catch (error) {
    console.error(`❌ Billing expense allocations creation failed: ${error.message}`);
    throw error;
  }
}

async function createClientPaymentTransactions() {
  try {
    console.log('🔍 Creating client payment transactions...');
    const payments = [
      {
        payment_id: '55040e29b-41-a716-4466554711',
        invoice_id: '55040e29b-41-a716-4466554683', // Robert Johnson's invoice
        payment_amount: 3000.00,
        payment_date: new Date().toISOString(),
        payment_method: 'credit_card',
        transaction_reference: 'TXN-2024-001',
        status: 'completed',
        law_firm_id: LAW_FIRM_ID
      },
      {
        payment_id: '55040e29b-41-a716-4466554712',
        invoice_id: '55040e29b-41-a716-4466554682', // Jane Smith's invoice
        payment_amount: 1000.00,
        payment_date: new Date().toISOString(),
        payment_method: 'bank_transfer',
        transaction_reference: 'TXN-2024-002',
        status: 'completed',
        law_firm_id: LAW_FIRM_ID
      }
    ];

    for (const payment of payments) {
      const { data, error } = await supabase
        .from('client_payment_transactions')
        .upsert(payment, { onConflict: 'payment_id' });
      
      if (error) {
        console.error(`❌ Error creating payment transaction: ${error.message}`);
      } else {
        console.log(`✅ Created payment transaction: $${payment.payment_amount} (${payment.payment_method})`);
      }
    }
    
  } catch (error) {
    console.error(`❌ Client payment transactions creation failed: ${error.message}`);
    throw error;
  }
}

async function createBillingAdjustments() {
  try {
    console.log('🔍 Creating billing adjustments...');
    const adjustments = [
      {
        adjustment_id: '55040e29b-41-a716-4466554721',
        invoice_id: '55040e29b-41-a716-4466554682', // Jane Smith's invoice
        adjustment_type: 'Discount',
        adjustment_amount: -250.00,
        adjustment_reason: 'First-time client discount',
        adjustment_date: new Date().toISOString(),
        is_active: true,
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
        invoice_id: '55040e29b-41-a716-4466554683',
        action_type: 'Payment Received',
        action_description: 'Full payment received for DUI case representation',
        action_amount: 3000.00,
        action_date: new Date().toISOString(),
        user_id: '55040e29b-41-a716-4466554401', // Attorney
        is_active: true,
        law_firm_id: LAW_FIRM_ID
      },
      {
        audit_log_id: '55040e29b-41-a716-4466554732',
        invoice_id: '55040e29b-41-a716-4466554682',
        action_type: 'Invoice Sent',
        action_description: 'Divorce case invoice sent to client',
        action_amount: 2500.00,
        action_date: new Date().toISOString(),
        user_id: '55040e29b-41-a716-4466554401', // Attorney
        is_active: true,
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
        console.log(`✅ Created audit log: ${auditLog.action_type} ($${auditLog.action_amount})`);
      }
    }
    
  } catch (error) {
    console.error(`❌ Billing audit logs creation failed: ${error.message}`);
    throw error;
  }
}

async function createLawFirmFinancialOverview() {
  try {
    console.log('🔍 Creating law firm financial overview...');
    const financialOverview = [
      {
        financial_overview_id: '55040e29b-41-a716-4466554741',
        law_firm_id: LAW_FIRM_ID,
        overview_period: 'Monthly',
        overview_date: new Date().toISOString().split('T')[0],
        total_revenue: 4000.00,
        total_expenses: 1500.00,
        net_profit: 2500.00,
        outstanding_receivables: 1250.00,
        total_billing_adjustments: -250.00,
        is_active: true
      }
    ];

    for (const overview of financialOverview) {
      const { data, error } = await supabase
        .from('law_firm_financial_overview')
        .upsert(overview, { onConflict: 'financial_overview_id' });
      
      if (error) {
        console.error(`❌ Error creating financial overview: ${error.message}`);
      } else {
        console.log(`✅ Created financial overview: $${overview.total_revenue} revenue, $${overview.net_profit} profit`);
      }
    }
    
  } catch (error) {
    console.error(`❌ Law firm financial overview creation failed: ${error.message}`);
    throw error;
  }
}

async function verifyCompleteBillingWorkflow() {
  try {
    console.log('🔍 Verifying complete billing workflow...');
    
    // Count all billing records
    const entities = [
      { name: 'Law Firm Fee Structures', table: 'law_firm_fee_structures', condition: `firm_id = '${LAW_FIRM_ID}'` },
      { name: 'Billing Rate Types', table: 'billing_rate_types', condition: `law_firm_id = '${LAW_FIRM_ID}'` },
      { name: 'Billing Services', table: 'billing_services', condition: `law_firm_id = '${LAW_FIRM_ID}'` },
      { name: 'Billing Templates', table: 'billing_templates', condition: `law_firm_id = '${LAW_FIRM_ID}'` },
      { name: 'Billing Template Pricing', table: 'billing_template_pricing', condition: `law_firm_id = '${LAW_FIRM_ID}'` },
      { name: 'Billing Template Service Map', table: 'billing_template_service_map', condition: `law_firm_id = '${LAW_FIRM_ID}'` },
      { name: 'Client Retainers', table: 'billing_retainers', condition: `law_firm_id = '${LAW_FIRM_ID}'` },
      { name: 'Case Billing Summary', table: 'case_billing_summary', condition: `law_firm_id = '${LAW_FIRM_ID}'` },
      { name: 'Billing Invoice Generation', table: 'billing_invoice_generation', condition: `law_firm_id = '${LAW_FIRM_ID}'` },
      { name: 'Billing Time Entries', table: 'billing_time_entries', condition: `law_firm_id = '${LAW_FIRM_ID}'` },
      { name: 'Billing Expense Allocations', table: 'billing_expense_allocations', condition: `law_firm_id = '${LAW_FIRM_ID}'` },
      { name: 'Client Payment Transactions', table: 'client_payment_transactions', condition: `law_firm_id = '${LAW_FIRM_ID}'` },
      { name: 'Billing Adjustments', table: 'billing_adjustments', condition: `law_firm_id = '${LAW_FIRM_ID}'` },
      { name: 'Billing Audit Logs', table: 'billing_audit_logs', condition: `law_firm_id = '${LAW_FIRM_ID}'` },
      { name: 'Law Firm Financial Overview', table: 'law_firm_financial_overview', condition: `law_firm_id = '${LAW_FIRM_ID}'` }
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
    
    console.log('\n🎯 Complete billing workflow verification completed!');
    
  } catch (error) {
    console.error(`❌ Complete billing workflow verification failed: ${error.message}`);
    throw error;
  }
}

// Run the complete billing workflow
if (require.main === module) {
  createCompleteBillingWorkflow()
    .then(result => {
      if (result && result.success === false) {
        console.error('❌ Complete billing workflow failed');
        process.exit(1);
      } else {
        console.log('\n🎉 Complete billing workflow completed successfully!');
        process.exit(0);
      }
    })
    .catch(error => {
      console.error(`❌ Unexpected error: ${error.message}`);
      process.exit(1);
    });
}

module.exports = { createCompleteBillingWorkflow }; 