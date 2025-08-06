const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '../../.env.local' });

// Service role client to bypass RLS
const supabaseUrl = 'https://ltahtujfhefliziznlrl.supabase.co';
const serviceRoleKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imx0YWh0dWpmaGVmbGl6aXpubHJsIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc0ODIyMjAyNCwiZXhwIjoyMDYzNzk4MDI0fQ.1pVKgke3h5S1oeshZeEhZ2hERaV_TF0OqZTLaqOgV94';

const supabase = createClient(supabaseUrl, serviceRoleKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
});

console.log('🚀 Starting Billing Workflow with Service Role Authentication...');
console.log('⚠️  Please update the supabaseUrl and serviceRoleKey variables with your actual values');

async function createBillingWorkflow() {
  try {
    console.log('\n📋 Step 1: Creating Law Firm Profile...');
    
    // Create a law firm first
    const { data: lawFirm, error: lawFirmError } = await supabase
      .from('law_firm_profiles')
      .insert({
        law_firm_name: 'Smith & Associates Legal Services',
        law_firm_type: 'Partnership',
        primary_practice_area: 'Corporate Law',
        law_firm_description: 'Full-service legal practice specializing in corporate law, litigation, and intellectual property',
        law_firm_website: 'https://www.smithassociates.com',
        law_firm_phone: '+1-555-0123',
        law_firm_email: 'info@smithassociates.com',
        law_firm_founded_year: 2010,
        law_firm_size: 'Medium',
        law_firm_status: 'Active',
        is_active: true
      })
      .select()
      .single();

    if (lawFirmError) {
      console.error('❌ Error creating law firm:', lawFirmError);
      return;
    }

    console.log('✅ Law firm created:', lawFirm.law_firm_id);

    console.log('\n📋 Step 2: Creating Contact...');
    
    // Create a contact
    const { data: contact, error: contactError } = await supabase
      .from('contact_basic_info')
      .insert({
        first_name: 'John',
        last_name: 'Doe',
        email: 'john.doe@example.com',
        phone: '+1-555-0124',
        contact_type: 'Client',
        is_active: true,
        law_firm_id: lawFirm.law_firm_id
      })
      .select()
      .single();

    if (contactError) {
      console.error('❌ Error creating contact:', contactError);
      return;
    }

    console.log('✅ Contact created:', contact.contact_id);

    console.log('\n📋 Step 3: Creating Billing Rate Types...');
    
    const rateTypes = [
      {
        rate_type_name: 'Partner Hourly',
        rate_type_description: 'Partner-level legal services',
        rate_amount: 350.00,
        rate_currency: 'USD',
        is_active: true,
        law_firm_id: lawFirm.law_firm_id
      },
      {
        rate_type_name: 'Associate Hourly',
        rate_type_description: 'Associate-level legal services',
        rate_amount: 250.00,
        rate_currency: 'USD',
        is_active: true,
        law_firm_id: lawFirm.law_firm_id
      },
      {
        rate_type_name: 'Paralegal Hourly',
        rate_type_description: 'Paralegal services',
        rate_amount: 125.00,
        rate_currency: 'USD',
        is_active: true,
        law_firm_id: lawFirm.law_firm_id
      },
      {
        rate_type_name: 'Flat Fee',
        rate_type_description: 'Fixed fee services',
        rate_amount: 0.00,
        rate_currency: 'USD',
        is_active: true,
        law_firm_id: lawFirm.law_firm_id
      }
    ];

    const { data: rateTypesData, error: rateTypesError } = await supabase
      .from('billing_rate_types')
      .insert(rateTypes)
      .select();

    if (rateTypesError) {
      console.error('❌ Error creating rate types:', rateTypesError);
      return;
    }

    console.log('✅ Rate types created:', rateTypesData.length);

    console.log('\n📋 Step 4: Creating Billing Services...');
    
    const services = [
      {
        service_name: 'Legal Consultation',
        service_description: 'Initial legal consultation and case review',
        service_category: 'Consultation',
        default_rate_type_id: rateTypesData[0].rate_type_id,
        default_rate_amount: 350.00,
        is_active: true,
        law_firm_id: lawFirm.law_firm_id
      },
      {
        service_name: 'Document Review',
        service_description: 'Review and analysis of legal documents',
        service_category: 'Documentation',
        default_rate_type_id: rateTypesData[1].rate_type_id,
        default_rate_amount: 250.00,
        is_active: true,
        law_firm_id: lawFirm.law_firm_id
      },
      {
        service_name: 'Contract Drafting',
        service_description: 'Drafting and reviewing legal contracts',
        service_category: 'Contract Law',
        default_rate_type_id: rateTypesData[1].rate_type_id,
        default_rate_amount: 250.00,
        is_active: true,
        law_firm_id: lawFirm.law_firm_id
      },
      {
        service_name: 'Court Filing',
        service_description: 'Preparation and filing of court documents',
        service_category: 'Litigation',
        default_rate_type_id: rateTypesData[2].rate_type_id,
        default_rate_amount: 125.00,
        is_active: true,
        law_firm_id: lawFirm.law_firm_id
      }
    ];

    const { data: servicesData, error: servicesError } = await supabase
      .from('billing_services')
      .insert(services)
      .select();

    if (servicesError) {
      console.error('❌ Error creating services:', servicesError);
      return;
    }

    console.log('✅ Services created:', servicesData.length);

    console.log('\n📋 Step 5: Creating Billing Templates...');
    
    const templates = [
      {
        template_name: 'Standard Hourly Template',
        template_description: 'Standard hourly billing template for general legal services',
        template_type: 'Hourly',
        template_terms: 'Billed at hourly rates based on attorney level and service type',
        is_active: true,
        law_firm_id: lawFirm.law_firm_id
      },
      {
        template_name: 'Flat Fee Template',
        template_description: 'Fixed fee billing template for specific services',
        template_type: 'Flat Fee',
        template_terms: 'Fixed fee for complete service delivery',
        is_active: true,
        law_firm_id: lawFirm.law_firm_id
      },
      {
        template_name: 'Contingency Template',
        template_description: 'Contingency fee template for litigation cases',
        template_type: 'Contingency',
        template_terms: 'Contingency fee based on case outcome',
        is_active: true,
        law_firm_id: lawFirm.law_firm_id
      }
    ];

    const { data: templatesData, error: templatesError } = await supabase
      .from('billing_templates')
      .insert(templates)
      .select();

    if (templatesError) {
      console.error('❌ Error creating templates:', templatesError);
      return;
    }

    console.log('✅ Templates created:', templatesData.length);

    console.log('\n📋 Step 6: Creating Template Pricing...');
    
    const templatePricing = [
      {
        template_id: templatesData[0].template_id,
        service_id: servicesData[0].service_id,
        pricing_type: 'Hourly',
        hourly_rate: 350.00,
        is_active: true,
        law_firm_id: lawFirm.law_firm_id
      },
      {
        template_id: templatesData[0].template_id,
        service_id: servicesData[1].service_id,
        pricing_type: 'Hourly',
        hourly_rate: 250.00,
        is_active: true,
        law_firm_id: lawFirm.law_firm_id
      },
      {
        template_id: templatesData[1].template_id,
        service_id: servicesData[2].service_id,
        pricing_type: 'Flat Fee',
        flat_fee: 2500.00,
        is_active: true,
        law_firm_id: lawFirm.law_firm_id
      },
      {
        template_id: templatesData[2].template_id,
        service_id: servicesData[3].service_id,
        pricing_type: 'Contingency',
        contingency_percentage: 33.33,
        is_active: true,
        law_firm_id: lawFirm.law_firm_id
      }
    ];

    const { data: pricingData, error: pricingError } = await supabase
      .from('billing_template_pricing')
      .insert(templatePricing)
      .select();

    if (pricingError) {
      console.error('❌ Error creating template pricing:', pricingError);
      return;
    }

    console.log('✅ Template pricing created:', pricingData.length);

    console.log('\n📋 Step 7: Creating Template Service Mappings...');
    
    const serviceMappings = [
      {
        template_id: templatesData[0].template_id,
        service_id: servicesData[0].service_id,
        is_included: true,
        is_active: true,
        law_firm_id: lawFirm.law_firm_id
      },
      {
        template_id: templatesData[0].template_id,
        service_id: servicesData[1].service_id,
        is_included: true,
        is_active: true,
        law_firm_id: lawFirm.law_firm_id
      },
      {
        template_id: templatesData[1].template_id,
        service_id: servicesData[2].service_id,
        is_included: true,
        is_active: true,
        law_firm_id: lawFirm.law_firm_id
      },
      {
        template_id: templatesData[2].template_id,
        service_id: servicesData[3].service_id,
        is_included: true,
        is_active: true,
        law_firm_id: lawFirm.law_firm_id
      }
    ];

    const { data: mappingsData, error: mappingsError } = await supabase
      .from('billing_template_service_map')
      .insert(serviceMappings)
      .select();

    if (mappingsError) {
      console.error('❌ Error creating service mappings:', mappingsError);
      return;
    }

    console.log('✅ Service mappings created:', mappingsData.length);

    console.log('\n📋 Step 8: Creating Billing Retainers...');
    
    const retainers = [
      {
        contact_id: contact.contact_id,
        retainer_type: 'Hourly',
        retainer_amount: 10000.00,
        retainer_balance: 10000.00,
        retainer_terms: 'Hourly billing against retainer balance',
        is_active: true,
        law_firm_id: lawFirm.law_firm_id
      },
      {
        contact_id: contact.contact_id,
        retainer_type: 'Flat Fee',
        retainer_amount: 5000.00,
        retainer_balance: 5000.00,
        retainer_terms: 'Fixed fee retainer for specific services',
        is_active: true,
        law_firm_id: lawFirm.law_firm_id
      }
    ];

    const { data: retainersData, error: retainersError } = await supabase
      .from('billing_retainers')
      .insert(retainers)
      .select();

    if (retainersError) {
      console.error('❌ Error creating retainers:', retainersError);
      return;
    }

    console.log('✅ Retainers created:', retainersData.length);

    console.log('\n📋 Step 9: Creating Billing Adjustments...');
    
    const adjustments = [
      {
        adjustment_type: 'Discount',
        adjustment_amount: -500.00,
        adjustment_reason: 'Volume discount for multiple services',
        adjustment_date: new Date().toISOString(),
        is_active: true,
        law_firm_id: lawFirm.law_firm_id
      },
      {
        adjustment_type: 'Late Fee',
        adjustment_amount: 100.00,
        adjustment_reason: 'Late payment fee',
        adjustment_date: new Date().toISOString(),
        is_active: true,
        law_firm_id: lawFirm.law_firm_id
      }
    ];

    const { data: adjustmentsData, error: adjustmentsError } = await supabase
      .from('billing_adjustments')
      .insert(adjustments)
      .select();

    if (adjustmentsError) {
      console.error('❌ Error creating adjustments:', adjustmentsError);
      return;
    }

    console.log('✅ Adjustments created:', adjustmentsData.length);

    console.log('\n📋 Step 10: Creating Billing Audit Logs...');
    
    const auditLogs = [
      {
        retainer_id: retainersData[0].retainer_id,
        contact_id: contact.contact_id,
        action_type: 'Retainer Created',
        action_description: 'Initial retainer deposit of $10,000',
        action_amount: 10000.00,
        action_date: new Date().toISOString(),
        is_active: true,
        law_firm_id: lawFirm.law_firm_id
      },
      {
        retainer_id: retainersData[0].retainer_id,
        contact_id: contact.contact_id,
        action_type: 'Service Billed',
        action_description: 'Legal consultation - 2 hours',
        action_amount: -700.00,
        action_date: new Date().toISOString(),
        is_active: true,
        law_firm_id: lawFirm.law_firm_id
      },
      {
        retainer_id: retainersData[1].retainer_id,
        contact_id: contact.contact_id,
        action_type: 'Retainer Created',
        action_description: 'Flat fee retainer for contract services',
        action_amount: 5000.00,
        action_date: new Date().toISOString(),
        is_active: true,
        law_firm_id: lawFirm.law_firm_id
      }
    ];

    const { data: auditLogsData, error: auditLogsError } = await supabase
      .from('billing_audit_logs')
      .insert(auditLogs)
      .select();

    if (auditLogsError) {
      console.error('❌ Error creating audit logs:', auditLogsError);
      return;
    }

    console.log('✅ Audit logs created:', auditLogsData.length);

    console.log('\n🎉 Billing Workflow Completed Successfully!');
    console.log('\n📊 Summary:');
    console.log(`   • Law Firm: ${lawFirm.law_firm_name}`);
    console.log(`   • Contact: ${contact.first_name} ${contact.last_name}`);
    console.log(`   • Rate Types: ${rateTypesData.length}`);
    console.log(`   • Services: ${servicesData.length}`);
    console.log(`   • Templates: ${templatesData.length}`);
    console.log(`   • Template Pricing: ${pricingData.length}`);
    console.log(`   • Service Mappings: ${mappingsData.length}`);
    console.log(`   • Retainers: ${retainersData.length}`);
    console.log(`   • Adjustments: ${adjustmentsData.length}`);
    console.log(`   • Audit Logs: ${auditLogsData.length}`);

  } catch (error) {
    console.error('❌ Fatal error in billing workflow:', error);
  }
}

// Run the billing workflow
createBillingWorkflow(); 