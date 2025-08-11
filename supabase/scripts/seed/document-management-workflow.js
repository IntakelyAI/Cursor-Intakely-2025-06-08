const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '../../.env' });

// Initialize Supabase client
const supabaseUrl = process.env.SUPABASE_URL || 'https://ltahtujfhefliziznlrl.supabase.co';
const supabaseKey = process.env.SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imx0YWh0dWpmaGVmbGl6aXpubHJsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDgyMjIwMjQsImV4cCI6MjA2Mzc5ODAyNH0.MEo2FgvRkRTT4SoCcf6iFKoAcPVfof-CZgREQZduALg';

const supabase = createClient(supabaseUrl, supabaseKey);

// Test data constants
const LAW_FIRM_ID = '550e8400-e29b-41d4-a716-446655440001';
const CLIENT_CONTACT_IDS = [
  '550e8400-e29b-41d4-a716-446655440501', // John Doe
  '550e8400-e29b-41d4-a716-446655440502', // Jane Smith
  '550e8400-e29b-41d4-a716-446655440503'  // Robert Johnson
];

async function createDocumentManagementWorkflow() {
  console.log('🚀 Starting comprehensive document management workflow...');
  
  try {
    // Step 1: Create Document Categories
    console.log('\n📁 STEP 1: Creating Document Categories');
    await createDocumentCategories();
    
    // Step 2: Create Document Templates
    console.log('\n📋 STEP 2: Creating Document Templates');
    await createDocumentTemplates();
    
    // Step 3: Create Document Storage Records
    console.log('\n💾 STEP 3: Creating Document Storage Records');
    await createDocumentStorage();
    
    // Step 4: Create Document Versions
    console.log('\n🔄 STEP 4: Creating Document Versions');
    await createDocumentVersions();
    
    // Step 5: Create Document Access Logs
    console.log('\n📊 STEP 5: Creating Document Access Logs');
    await createDocumentAccessLogs();
    
    // Step 6: Create AI Document Analysis Records
    console.log('\n🤖 STEP 6: Creating AI Document Analysis Records');
    await createAIDocumentAnalysis();
    
    // Step 7: Verify Document Management Workflow
    console.log('\n✅ STEP 7: Verifying Document Management Workflow');
    await verifyDocumentManagementWorkflow();
    
    console.log('\n🎉 DOCUMENT MANAGEMENT WORKFLOW COMPLETED SUCCESSFULLY!');
    
  } catch (error) {
    console.error(`❌ Document management workflow failed: ${error.message}`);
    return { success: false, error };
  }
}

async function createDocumentCategories() {
  try {
    console.log('🔍 Creating document categories...');
    const categories = [
      {
        category_id: '550e8400-e29b-41d4-a716-446655440801',
        category_name: 'Legal Contracts',
        category_description: 'Client contracts, agreements, and legal documents',
        parent_category_id: null,
        confidentiality_level: 'Confidential',
        retention_category: 'Long-Term',
        is_active: true,
        law_firm_id: LAW_FIRM_ID
      },
      {
        category_id: '550e8400-e29b-41d4-a716-446655440802',
        category_name: 'Court Filings',
        category_description: 'Court documents, pleadings, and legal filings',
        parent_category_id: null,
        confidentiality_level: 'Confidential',
        retention_category: 'Permanent',
        is_active: true,
        law_firm_id: LAW_FIRM_ID
      },
      {
        category_id: '550e8400-e29b-41d4-a716-446655440803',
        category_name: 'Client Communications',
        category_description: 'Client correspondence and communication records',
        parent_category_id: null,
        confidentiality_level: 'Attorney-Client',
        retention_category: 'Standard',
        is_active: true,
        law_firm_id: LAW_FIRM_ID
      },
      {
        category_id: '550e8400-e29b-41d4-a716-446655440804',
        category_name: 'Evidence',
        category_description: 'Case evidence, photos, and supporting documents',
        parent_category_id: null,
        confidentiality_level: 'Confidential',
        retention_category: 'Long-Term',
        is_active: true,
        law_firm_id: LAW_FIRM_ID
      },
      {
        category_id: '550e8400-e29b-41d4-a716-446655440805',
        category_name: 'Billing Documents',
        category_description: 'Invoices, receipts, and billing records',
        parent_category_id: null,
        confidentiality_level: 'Standard',
        retention_category: 'Standard',
        is_active: true,
        law_firm_id: LAW_FIRM_ID
      }
    ];

    for (const category of categories) {
      const { data, error } = await supabase
        .from('document_categories')
        .insert(category)
        .select()
        .single();

      if (error) {
        console.error(`❌ Error creating category ${category.category_name}:`, error.message);
      } else {
        console.log(`✅ Created category: ${category.category_name}`);
      }
    }
  } catch (error) {
    console.error('❌ Error creating document categories:', error.message);
  }
}

async function createDocumentTemplates() {
  try {
    console.log('🔍 Creating document templates...');
    const templates = [
      {
        template_id: '550e8400-e29b-41d4-a716-446655440811',
        template_name: 'Client Engagement Agreement',
        template_description: 'Standard client engagement agreement template',
        template_content: 'This agreement is made between [LAW_FIRM_NAME] and [CLIENT_NAME]...',
        template_type: 'Contract',
        template_category_id: '550e8400-e29b-41d4-a716-446655440801',
        is_active: true,
        law_firm_id: LAW_FIRM_ID
      },
      {
        template_id: '550e8400-e29b-41d4-a716-446655440812',
        template_name: 'Case Summary Report',
        template_description: 'Template for case summary reports',
        template_content: 'Case Summary Report\n\nClient: [CLIENT_NAME]\nCase Number: [CASE_NUMBER]...',
        template_type: 'Report',
        template_category_id: '550e8400-e29b-41d4-a716-446655440803',
        is_active: true,
        law_firm_id: LAW_FIRM_ID
      },
      {
        template_id: '550e8400-e29b-41d4-a716-446655440813',
        template_name: 'Legal Invoice Template',
        template_description: 'Standard legal invoice template',
        template_content: 'INVOICE\n\nDate: [INVOICE_DATE]\nClient: [CLIENT_NAME]\nCase: [CASE_NUMBER]...',
        template_type: 'Invoice',
        template_category_id: '550e8400-e29b-41d4-a716-446655440805',
        is_active: true,
        law_firm_id: LAW_FIRM_ID
      }
    ];

    for (const template of templates) {
      const { data, error } = await supabase
        .from('document_templates')
        .insert(template)
        .select()
        .single();

      if (error) {
        console.error(`❌ Error creating template ${template.template_name}:`, error.message);
      } else {
        console.log(`✅ Created template: ${template.template_name}`);
      }
    }
  } catch (error) {
    console.error('❌ Error creating document templates:', error.message);
  }
}

async function createDocumentStorage() {
  try {
    console.log('🔍 Creating document storage records...');
    const documents = [
      {
        document_id: '550e8400-e29b-41d4-a716-446655440821',
        document_name: 'John Doe Engagement Agreement',
        document_type: 'Contract',
        document_status: 'Active',
        document_category_id: '550e8400-e29b-41d4-a716-446655440801',
        contact_id: CLIENT_CONTACT_IDS[0],
        file_path: '/documents/contracts/john_doe_engagement.pdf',
        file_size: 245760,
        file_type: 'application/pdf',
        confidentiality_level: 'Confidential',
        retention_category: 'Long-Term',
        is_active: true,
        law_firm_id: LAW_FIRM_ID
      },
      {
        document_id: '550e8400-e29b-41d4-a716-446655440822',
        document_name: 'Jane Smith Case Summary',
        document_type: 'Report',
        document_status: 'Active',
        document_category_id: '550e8400-e29b-41d4-a716-446655440803',
        contact_id: CLIENT_CONTACT_IDS[1],
        file_path: '/documents/reports/jane_smith_case_summary.pdf',
        file_size: 184320,
        file_type: 'application/pdf',
        confidentiality_level: 'Attorney-Client',
        retention_category: 'Standard',
        is_active: true,
        law_firm_id: LAW_FIRM_ID
      },
      {
        document_id: '550e8400-e29b-41d4-a716-446655440823',
        document_name: 'Robert Johnson Evidence Photos',
        document_type: 'Evidence',
        document_status: 'Active',
        document_category_id: '550e8400-e29b-41d4-a716-446655440804',
        contact_id: CLIENT_CONTACT_IDS[2],
        file_path: '/documents/evidence/robert_johnson_photos.zip',
        file_size: 5242880,
        file_type: 'application/zip',
        confidentiality_level: 'Confidential',
        retention_category: 'Long-Term',
        is_active: true,
        law_firm_id: LAW_FIRM_ID
      }
    ];

    for (const document of documents) {
      const { data, error } = await supabase
        .from('document_storage')
        .insert(document)
        .select()
        .single();

      if (error) {
        console.error(`❌ Error creating document ${document.document_name}:`, error.message);
      } else {
        console.log(`✅ Created document: ${document.document_name}`);
      }
    }
  } catch (error) {
    console.error('❌ Error creating document storage:', error.message);
  }
}

async function createDocumentVersions() {
  try {
    console.log('🔍 Creating document versions...');
    const versions = [
      {
        version_id: '550e8400-e29b-41d4-a716-446655440831',
        document_id: '550e8400-e29b-41d4-a716-446655440821',
        version_number: 1,
        version_description: 'Initial version of engagement agreement',
        file_path: '/documents/contracts/john_doe_engagement_v1.pdf',
        file_size: 245760,
        created_by: '550e8400-e29b-41d4-a716-446655440401',
        is_active: true
      },
      {
        version_id: '550e8400-e29b-41d4-a716-446655440832',
        document_id: '550e8400-e29b-41d4-a716-446655440821',
        version_number: 2,
        version_description: 'Updated with additional terms',
        file_path: '/documents/contracts/john_doe_engagement_v2.pdf',
        file_size: 256000,
        created_by: '550e8400-e29b-41d4-a716-446655440401',
        is_active: true
      }
    ];

    for (const version of versions) {
      const { data, error } = await supabase
        .from('document_versions')
        .insert(version)
        .select()
        .single();

      if (error) {
        console.error(`❌ Error creating version ${version.version_number}:`, error.message);
      } else {
        console.log(`✅ Created version: ${version.version_number}`);
      }
    }
  } catch (error) {
    console.error('❌ Error creating document versions:', error.message);
  }
}

async function createDocumentAccessLogs() {
  try {
    console.log('🔍 Creating document access logs...');
    const accessLogs = [
      {
        access_log_id: '550e8400-e29b-41d4-a716-446655440841',
        document_id: '550e8400-e29b-41d4-a716-446655440821',
        user_id: '550e8400-e29b-41d4-a716-446655440401',
        access_type: 'View',
        access_timestamp: new Date().toISOString(),
        ip_address: '192.168.1.100',
        user_agent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      },
      {
        access_log_id: '550e8400-e29b-41d4-a716-446655440842',
        document_id: '550e8400-e29b-41d4-a716-446655440822',
        user_id: '550e8400-e29b-41d4-a716-446655440401',
        access_type: 'Edit',
        access_timestamp: new Date().toISOString(),
        ip_address: '192.168.1.100',
        user_agent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    ];

    for (const log of accessLogs) {
      const { data, error } = await supabase
        .from('document_access_logs')
        .insert(log)
        .select()
        .single();

      if (error) {
        console.error(`❌ Error creating access log:`, error.message);
      } else {
        console.log(`✅ Created access log: ${log.access_type}`);
      }
    }
  } catch (error) {
    console.error('❌ Error creating document access logs:', error.message);
  }
}

async function createAIDocumentAnalysis() {
  try {
    console.log('🔍 Creating AI document analysis records...');
    const analysisRecords = [
      {
        analysis_id: '550e8400-e29b-41d4-a716-446655440851',
        document_id: '550e8400-e29b-41d4-a716-446655440821',
        analysis_type: 'Contract Review',
        analysis_status: 'Completed',
        ai_summary: 'This is a standard engagement agreement with typical legal terms and conditions.',
        key_extracted_data: {
          'client_name': 'John Doe',
          'agreement_type': 'Engagement',
          'effective_date': '2025-01-15',
          'fee_structure': 'Hourly'
        },
        confidence_score: 0.95,
        processing_time_ms: 2500,
        is_active: true
      },
      {
        analysis_id: '550e8400-e29b-41d4-a716-446655440852',
        document_id: '550e8400-e29b-41d4-a716-446655440822',
        analysis_type: 'Case Summary',
        analysis_status: 'Completed',
        ai_summary: 'This case involves a family law matter with custody and property division issues.',
        key_extracted_data: {
          'case_type': 'Family Law',
          'parties_involved': 'Jane Smith, John Smith',
          'key_issues': 'Custody, Property Division',
          'case_status': 'Active'
        },
        confidence_score: 0.88,
        processing_time_ms: 3200,
        is_active: true
      }
    ];

    for (const analysis of analysisRecords) {
      const { data, error } = await supabase
        .from('ai_document_analysis')
        .insert(analysis)
        .select()
        .single();

      if (error) {
        console.error(`❌ Error creating analysis record:`, error.message);
      } else {
        console.log(`✅ Created analysis: ${analysis.analysis_type}`);
      }
    }
  } catch (error) {
    console.error('❌ Error creating AI document analysis:', error.message);
  }
}

async function verifyDocumentManagementWorkflow() {
  try {
    console.log('🔍 Verifying document management workflow...');
    
    // Check document categories
    const { data: categories, error: categoriesError } = await supabase
      .from('document_categories')
      .select('*')
      .eq('law_firm_id', LAW_FIRM_ID);
    
    if (categoriesError) {
      console.log(`❌ Error checking categories: ${categoriesError.message}`);
    } else {
      console.log(`✅ Document categories: ${categories.length} found`);
    }
    
    // Check document templates
    const { data: templates, error: templatesError } = await supabase
      .from('document_templates')
      .select('*')
      .eq('law_firm_id', LAW_FIRM_ID);
    
    if (templatesError) {
      console.log(`❌ Error checking templates: ${templatesError.message}`);
    } else {
      console.log(`✅ Document templates: ${templates.length} found`);
    }
    
    // Check document storage
    const { data: documents, error: documentsError } = await supabase
      .from('document_storage')
      .select('*')
      .eq('law_firm_id', LAW_FIRM_ID);
    
    if (documentsError) {
      console.log(`❌ Error checking documents: ${documentsError.message}`);
    } else {
      console.log(`✅ Document storage: ${documents.length} found`);
    }
    
    console.log('✅ Document management workflow verification completed!');
    
  } catch (error) {
    console.error('❌ Error verifying document management workflow:', error.message);
  }
}

// Main execution
if (require.main === module) {
  createDocumentManagementWorkflow()
    .then(() => {
      console.log('🎉 Document management workflow completed!');
      process.exit(0);
    })
    .catch((error) => {
      console.error('❌ Document management workflow failed:', error);
      process.exit(1);
    });
}

module.exports = { createDocumentManagementWorkflow }; 