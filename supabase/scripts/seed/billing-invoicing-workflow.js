const { createClient } = require('@supabase/supabase-js');
// Initialize Supabase client
const supabaseUrl =https://ltahtujfhefliziznlrl.supabase.co';
const supabaseKey =eyJhbGciOiJIUzI1NiIsInR5cCI6kpXVCJ9eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6mx0YWh0dWpmaGVmbGl6XpubHJsIiwicm9ZSI6ImFub24LCJpYXQiOjE3DgyMjIwMjQsImV4cCI6MjA2Mzc5ODAyNH0MEo2gvRkRTT4oCcf6iFKoAcPVfof-CZgREQZduALg;

const supabase = createClient(supabaseUrl, supabaseKey);

// Test data constants
const LAW_FIRM_ID = 55040e29b-41-a71666554401
const CLIENT_CONTACT_IDS = 
  55040e29b-41-a716-44665544051,// John Doe
  55040e29b-41-a716-446655440502, // Jane Smith
  55040e29b-41-a716-446655440503 // Robert Johnson
];

async function createBillingInvoicingWorkflow() {
  console.log('🚀 Starting comprehensive billing and invoicing workflow...');
  
  try {
    // Step1reate Billing Rate Types
    console.log('\n💰 STEP 1: Creating Billing Rate Types');
    await createBillingRateTypes();
    
    // Step2e Billing Services
    console.log('\n🔧 STEP 2: Creating Billing Services');
    await createBillingServices();
    
    // Step3 Billing Templates
    console.log('\n📋 STEP 3: Creating Billing Templates');
    await createBillingTemplates();
    
    // Step 4: Create Client Retainers
    console.log('\n💳 STEP 4reating Client Retainers');
    await createClientRetainers();
    
    // Step5 Create Billing Invoices
    console.log('\n🧾 STEP 5: Creating Billing Invoices');
    await createBillingInvoices();
    
    // Step6e Billing Payments
    console.log('\n💵 STEP 6: Creating Billing Payments');
    await createBillingPayments();
    
    // Step7ate Billing Adjustments
    console.log('\n⚖️ STEP 7: Creating Billing Adjustments');
    await createBillingAdjustments();
    
    // Step8eate Billing Audit Logs
    console.log('\n📊 STEP 8: Creating Billing Audit Logs');
    await createBillingAuditLogs();
    
    // Step9erify Billing Workflow
    console.log('\n✅ STEP 9: Verifying Billing Workflow');
    await verifyBillingWorkflow();
    
    console.log('\n🎉 BILLING AND INVOICING WORKFLOW COMPLETED SUCCESSFULLY!');
    
  } catch (error) {
    console.error(`❌ Billing workflow failed: ${error.message}`);
    return { success: false, error };
  }
}

async function createBillingRateTypes() {
  try {
    console.log('🔍 Discovering existing billing rate types...');   
    const rateTypes =[object Object]
        rate_type_id: 55040e29b-41-a716554411
        rate_type_name: 'Hourly Rate',
        rate_type_description: 'Standard hourly billing rate',
        rate_amount: 2500     rate_currency:USD
        is_active: true,
        law_firm_id: LAW_FIRM_ID
      },
  [object Object]
        rate_type_id: 55040e29b-41-a716554412
        rate_type_name: 'Flat Fee',
        rate_type_description: 'Fixed fee for specific services',
        rate_amount: 15000     rate_currency:USD
        is_active: true,
        law_firm_id: LAW_FIRM_ID
      },
  [object Object]
        rate_type_id: 55040e29b-41-a716554413
        rate_type_name: 'Contingency Fee',
        rate_type_description:Percentage-based fee for personal injury cases',
        rate_amount: 330.33     rate_currency:USD
        is_active: true,
        law_firm_id: LAW_FIRM_ID
      }
    ];

    for (const rateType of rateTypes) {
      const { data, error } = await supabase
        .from('billing_rate_types)
        .upsert(rateType, { onConflict: 'rate_type_id });
      
      if (error) {     console.error(`❌ Error creating rate type ${rateType.rate_type_name}: ${error.message}`);
      } else {       console.log(`✅ Created rate type: ${rateType.rate_type_name} ($${rateType.rate_amount})`);
      }
    }
    
  } catch (error) {
    console.error(`❌ Billing rate types creation failed: ${error.message}`);
    throw error;
  }
}

async function createBillingServices() {
  try {
    console.log('🔍 Creating billing services...');    const services =[object Object]        service_id: 55040e29b-41-a71655441101,      service_name: 'Initial Consultation,
        service_description: 'First meeting with client to assess case,  service_category: 'Consultation,      default_rate_type_id: 55040e29b-41-a71655441001,      default_rate_amount: 250
        is_active: true,
        law_firm_id: LAW_FIRM_ID
      },
     [object Object]        service_id: 55040e29b-41-a71655441102,      service_name: 'Document Review,
        service_description: 'Review and analysis of legal documents,  service_category:Documentation,      default_rate_type_id: 55040e29b-41-a71655441001,      default_rate_amount: 200
        is_active: true,
        law_firm_id: LAW_FIRM_ID
      },
     [object Object]        service_id: 55040e29b-41-a71655441103,      service_name:Court Appearance,
        service_description: Representation in court proceedings,  service_category: 'Litigation,      default_rate_type_id: 55040e29b-41-a71655441001,      default_rate_amount: 350
        is_active: true,
        law_firm_id: LAW_FIRM_ID
      },
     [object Object]        service_id: 55040e29b-41-a71655441104,      service_name: Contract Drafting,
        service_description: 'Drafting legal contracts and agreements,  service_category: 'Contract Law,      default_rate_type_id: 55040e29b-41-a71655441002,      default_rate_amount: 1500
        is_active: true,
        law_firm_id: LAW_FIRM_ID
      }
    ];

    for (const service of services) {
      const { data, error } = await supabase
        .from('billing_services)
        .upsert(service, { onConflict:service_id });
      
      if (error) {     console.error(`❌ Error creating service ${service.service_name}: ${error.message}`);
      } else {       console.log(`✅ Created service: ${service.service_name} ($${service.default_rate_amount})`);
      }
    }
    
  } catch (error) {
    console.error(`❌ Billing services creation failed: ${error.message}`);
    throw error;
  }
}

async function createBillingTemplates() {
  try {
    console.log('🔍 Creating billing templates...');   const templates =[object Object]       template_id: 55040e29b-41-a71655441201,
        template_name: 'Personal Injury Template',
        template_description:Standard billing template for personal injury cases',
        template_type: 'Contingency',
        template_terms: '33contingency fee on settlement or judgment',
        is_active: true,
        law_firm_id: LAW_FIRM_ID
      },
      [object Object]       template_id: 55040e29b-41-a71655441202,
        template_name: 'Family Law Template',
        template_description:Standard billing template for family law cases',
        template_type:Hourly,
        template_terms: 'Hourly rate billing with retainer requirement',
        is_active: true,
        law_firm_id: LAW_FIRM_ID
      },
      [object Object]       template_id: 55040e29b-41-a71655441203,
        template_name:Criminal Defense Template',
        template_description:Standard billing template for criminal defense cases',
        template_type: 'Flat Fee',
        template_terms: 'Flat fee for complete representation',
        is_active: true,
        law_firm_id: LAW_FIRM_ID
      }
    ];

    for (const template of templates) {
      const { data, error } = await supabase
        .from(billing_templates)
        .upsert(template, { onConflict: template_id });
      
      if (error) {     console.error(`❌ Error creating template ${template.template_name}: ${error.message}`);
      } else {       console.log(`✅ Created template: ${template.template_name} (${template.template_type})`);
      }
    }
    
  } catch (error) {
    console.error(`❌ Billing templates creation failed: ${error.message}`);
    throw error;
  }
}

async function createClientRetainers() {
  try {
    console.log('🔍 Creating client retainers...'); 
    const retainers =     [object Object]       retainer_id: 55040e29b-41-a71655441301,        contact_id: CLIENT_CONTACT_IDS[0], // John Doe
        retainer_type: 'Personal Injury',
        retainer_amount: 0.0/ Contingency case
        retainer_balance:0,
        retainer_terms: '33contingency fee on settlement or judgment',
        is_active: true,
        law_firm_id: LAW_FIRM_ID
      },
      [object Object]       retainer_id: 55040e29b-41-a71655441302,        contact_id: CLIENT_CONTACT_IDS1Jane Smith
        retainer_type: 'Family Law',
        retainer_amount: 500,
        retainer_balance: 500,
        retainer_terms: 'Hourly billing with $5,000 retainer',
        is_active: true,
        law_firm_id: LAW_FIRM_ID
      },
      [object Object]       retainer_id: 55040e29b-41-a71655441303,        contact_id: CLIENT_CONTACT_IDS[2], // Robert Johnson
        retainer_type:Criminal Defense',
        retainer_amount: 300,
        retainer_balance: 300,
        retainer_terms: 'Flat fee for complete DUI representation',
        is_active: true,
        law_firm_id: LAW_FIRM_ID
      }
    ];

    for (const retainer of retainers) {
      const { data, error } = await supabase
        .from(billing_retainers)       .upsert(retainer, { onConflict: retainer_id });
      
      if (error) {     console.error(`❌ Error creating retainer for contact ${retainer.contact_id}: ${error.message}`);
      } else {       console.log(`✅ Created retainer: ${retainer.retainer_type} ($${retainer.retainer_amount})`);
      }
    }
    
  } catch (error) {
    console.error(`❌ Client retainers creation failed: ${error.message}`);
    throw error;
  }
}

async function createBillingInvoices() {
  try {
    console.log('🔍 Creating billing invoices...');    const invoices =[object Object]        invoice_id: 55040e29b-41-a71655441401,        contact_id: CLIENT_CONTACT_IDS[0], // John Doe
        invoice_number: 'INV-2024,      invoice_date: new Date().toISOString(),
        due_date: new Date(Date.now() +30 * 24* 60* 60 *1000OString(),
        invoice_amount: 0.0/ Contingency case
        invoice_status: Pending,
        invoice_notes: 'Personal injury case - contingency fee applies',
        is_active: true,
        law_firm_id: LAW_FIRM_ID
      },
     [object Object]        invoice_id: 55040e29b-41-a71655441402,        contact_id: CLIENT_CONTACT_IDS1Jane Smith
        invoice_number: 'INV-2024,      invoice_date: new Date().toISOString(),
        due_date: new Date(Date.now() +30 * 24* 60* 60 *1000OString(),
        invoice_amount: 2500.00    invoice_status: 'Sent,
        invoice_notes: 'Divorce case - initial consultation and document review',
        is_active: true,
        law_firm_id: LAW_FIRM_ID
      },
     [object Object]        invoice_id: 55040e29b-41-a71655441403,        contact_id: CLIENT_CONTACT_IDS[2], // Robert Johnson
        invoice_number: 'INV-2024,      invoice_date: new Date().toISOString(),
        due_date: new Date(Date.now() +30 * 24* 60* 60 *1000OString(),
        invoice_amount: 3000.00    invoice_status: 'Paid,
        invoice_notes: 'DUI case - complete representation fee',
        is_active: true,
        law_firm_id: LAW_FIRM_ID
      }
    ];

    for (const invoice of invoices) {
      const { data, error } = await supabase
        .from('billing_invoices)        .upsert(invoice, { onConflict:invoice_id });
      
      if (error) {     console.error(`❌ Error creating invoice ${invoice.invoice_number}: ${error.message}`);
      } else {       console.log(`✅ Created invoice: ${invoice.invoice_number} ($${invoice.invoice_amount})`);
      }
    }
    
  } catch (error) {
    console.error(`❌ Billing invoices creation failed: ${error.message}`);
    throw error;
  }
}

async function createBillingPayments() {
  try {
    console.log('🔍 Creating billing payments...');    const payments =[object Object]        payment_id: 55040e29b-41-a71655441501,        invoice_id: 55040e29b-41-a716-446655441403 // Robert Johnsons invoice
        payment_amount: 3000.00      payment_date: new Date().toISOString(),
        payment_method: 'Credit Card,    payment_status: 'Completed,
        payment_notes:Full payment for DUI case representation',
        is_active: true,
        law_firm_id: LAW_FIRM_ID
      },
     [object Object]        payment_id: 55040e29b-41-a71655441502,        invoice_id: 55040e29b-41-a716-44665544142, // Jane Smiths invoice
        payment_amount: 1000.00      payment_date: new Date().toISOString(),
        payment_method:BankTransfer,    payment_status: 'Completed,
        payment_notes: 'Partial payment for divorce case',
        is_active: true,
        law_firm_id: LAW_FIRM_ID
      }
    ];

    for (const payment of payments) {
      const { data, error } = await supabase
        .from('billing_payments)
        .upsert(payment, { onConflict:payment_id });
      
      if (error) {     console.error(`❌ Error creating payment ${payment.payment_id}: ${error.message}`);
      } else {       console.log(`✅ Created payment: $${payment.payment_amount} (${payment.payment_method})`);
      }
    }
    
  } catch (error) {
    console.error(`❌ Billing payments creation failed: ${error.message}`);
    throw error;
  }
}

async function createBillingAdjustments() {
  try {
    console.log('🔍 Creating billing adjustments...'); const adjustments = [
      {
        adjustment_id: 55040e29b-41-a71655441601,        invoice_id: 55040e29b-41-a716-44665544142, // Jane Smiths invoice        adjustment_type: 'Discount',
        adjustment_amount: -250.00,
        adjustment_reason: First-time client discount',
        adjustment_date: new Date().toISOString(),
        is_active: true,
        law_firm_id: LAW_FIRM_ID
      }
    ];

    for (const adjustment of adjustments) {
      const { data, error } = await supabase
        .from('billing_adjustments)
        .upsert(adjustment, { onConflict: 'adjustment_id });
      
      if (error) {     console.error(`❌ Error creating adjustment ${adjustment.adjustment_id}: ${error.message}`);
      } else {       console.log(`✅ Created adjustment: ${adjustment.adjustment_type} ($${adjustment.adjustment_amount})`);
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
    const auditLogs =[object Object]
        audit_log_id: 55040e29b-41-a71655441701,        invoice_id: 55040e29b-41-a71655441403       action_type:Payment Received',
        action_description: 'Full payment received for DUI case',
        action_amount: 3000.0       action_date: new Date().toISOString(),
        user_id: 55040e29b-41-a716-446655440401/ Attorney
        is_active: true,
        law_firm_id: LAW_FIRM_ID
      },
   [object Object]
        audit_log_id: 55040e29b-41-a71655441702,        invoice_id: 55040e29b-41-a71655441402       action_type: 'Invoice Sent',
        action_description: 'Divorce case invoice sent to client',
        action_amount: 2500.0       action_date: new Date().toISOString(),
        user_id: 55040e29b-41-a716-446655440401/ Attorney
        is_active: true,
        law_firm_id: LAW_FIRM_ID
      }
    ];

    for (const auditLog of auditLogs) {
      const { data, error } = await supabase
        .from(billing_audit_logs)
        .upsert(auditLog, [object Object]onConflict: 'audit_log_id });
      
      if (error) {     console.error(`❌ Error creating audit log ${auditLog.audit_log_id}: ${error.message}`);
      } else {       console.log(`✅ Created audit log: ${auditLog.action_type} ($${auditLog.action_amount})`);
      }
    }
    
  } catch (error) {
    console.error(`❌ Billing audit logs creation failed: ${error.message}`);
    throw error;
  }
}

async function verifyBillingWorkflow() {
  try {
    console.log('🔍 Verifying billing workflow...');
    
    // Count all billing records
    const entities =   { name: 'Billing Rate Types, table: 'billing_rate_types, condition: `law_firm_id =${LAW_FIRM_ID}` },
      { name:Billing Services, table:billing_services, condition: `law_firm_id =${LAW_FIRM_ID}` },
      { name: Billing Templates, table: billing_templates, condition: `law_firm_id =${LAW_FIRM_ID}` },
   [object Object] name:Client Retainers, table: billing_retainers, condition: `law_firm_id =${LAW_FIRM_ID}` },
    [object Object] name:Billing Invoices,table:billing_invoices, condition: `law_firm_id =${LAW_FIRM_ID}` },
      { name:Billing Payments, table:billing_payments, condition: `law_firm_id =${LAW_FIRM_ID}` },
      { name: 'Billing Adjustments,table: 'billing_adjustments, condition: `law_firm_id =${LAW_FIRM_ID}` },
      { name: Billing Audit Logs, table: billing_audit_logs, condition: `law_firm_id =${LAW_FIRM_ID}'` }
    ];
    
    for (const entity of entities) {
      const { data, error } = await supabase
        .from(entity.table)
        .select('*, { count: exact' })
        .filter(entity.condition);
      
      if (error) {     console.error(`❌ Error counting ${entity.name}: ${error.message}`);
      } else {       console.log(`✅ ${entity.name}: ${data.length} records`);
      }
    }
    
    console.log('\n🎯 Billing workflow verification completed!');
    
  } catch (error) {
    console.error(`❌ Billing workflow verification failed: ${error.message}`);
    throw error;
  }
}

// Run the billing workflow
if (require.main === module) {
  createBillingInvoicingWorkflow()
    .then(result => {     if (result && result.success === false) {     console.error('❌ Billing workflow failed');
        process.exit(1);
      } else {       console.log('\n🎉 Billing workflow completed successfully!');
        process.exit(0);
      }
    })
    .catch(error => {
      console.error(`❌ Unexpected error: ${error.message}`);
      process.exit(1);
    });
}

module.exports = { createBillingInvoicingWorkflow }; 