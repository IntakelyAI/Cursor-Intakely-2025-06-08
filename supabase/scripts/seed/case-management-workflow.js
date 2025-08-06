const { createClient } = require('@supabase/supabase-js');

// Initialize Supabase client
const supabaseUrl = 'https://ltahtujfhefliziznlrl.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imx0YWh0dWpmaGVmbGl6aXpubHJsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDgyMjIwMjQsImV4cCI6MjA2Mzc5ODAyNH0.MEo2FgvRkRTT4SoCcf6iFKoAcPVfof-CZgREQZduALg';

const supabase = createClient(supabaseUrl, supabaseKey);

// Test data constants
const LAW_FIRM_ID = '55040e29b-41-a716-4466554401';
const CLIENT_CONTACT_IDS = [
  '55040e29b-41-a716-4466554401', // John Doe
  '55040e29b-41-a716-4466554402', // Jane Smith
  '55040e29b-41-a716-4466554403'  // Robert Johnson
];

async function createCaseManagementWorkflow() {
  console.log('🚀 Starting comprehensive case management workflow...');
  
  try {
    // Step 1: Create Case Matters
    console.log('\n📋 STEP 1: Creating Case Matters');
    await createCaseMatters();
    
    // Step 2: Create Case Documents
    console.log('\n📄 STEP 2: Creating Case Documents');
    await createCaseDocuments();
    
    // Step 3: Create Case Evidence
    console.log('\n🔍 STEP 3: Creating Case Evidence');
    await createCaseEvidence();
    
    // Step 4: Create Case Notes
    console.log('\n📝 STEP 4: Creating Case Notes');
    await createCaseNotes();
    
    // Step 5: Create Case Tasks
    console.log('\n✅ STEP 5: Creating Case Tasks');
    await createCaseTasks();
    
    // Step 6: Create Case Deadlines
    console.log('\n⏰ STEP 6: Creating Case Deadlines');
    await createCaseDeadlines();
    
    // Step 7: Create Case Communications
    console.log('\n💬 STEP 7: Creating Case Communications');
    await createCaseCommunications();
    
    // Step 8: Verify Case Management Workflow
    console.log('\n✅ STEP 8: Verifying Case Management Workflow');
    await verifyCaseManagementWorkflow();
    
    console.log('\n🎉 CASE MANAGEMENT WORKFLOW COMPLETED SUCCESSFULLY!');
    
  } catch (error) {
    console.error(`❌ Case management workflow failed: ${error.message}`);
    return { success: false, error };
  }
}

async function createCaseMatters() {
  try {
    console.log('🔍 Creating case matters...');
    const matters = [
      {
        matter_id: '55040e29b-41-a716-4466554491',
        contact_id: CLIENT_CONTACT_IDS[0], // John Doe
        matter_title: 'Personal Injury - Car Accident',
        matter_description: 'Client injured in rear-end collision on I-95',
        matter_type: 'Personal Injury',
        matter_status: 'Active',
        matter_priority: 'High',
        matter_value: 50000.00,
        matter_opened_date: new Date().toISOString(),
        matter_closed_date: null,
        is_active: true,
        law_firm_id: LAW_FIRM_ID
      },
      {
        matter_id: '55040e29b-41-a716-4466554492',
        contact_id: CLIENT_CONTACT_IDS[1], // Jane Smith
        matter_title: 'Divorce Proceedings',
        matter_description: 'Contested divorce with child custody issues',
        matter_type: 'Family Law',
        matter_status: 'Active',
        matter_priority: 'Medium',
        matter_value: 25000.00,
        matter_opened_date: new Date().toISOString(),
        matter_closed_date: null,
        is_active: true,
        law_firm_id: LAW_FIRM_ID
      },
      {
        matter_id: '55040e29b-41-a716-4466554493',
        contact_id: CLIENT_CONTACT_IDS[2], // Robert Johnson
        matter_title: 'DUI Defense',
        matter_description: 'First-time DUI charge with BAC 0.12',
        matter_type: 'Criminal Defense',
        matter_status: 'Active',
        matter_priority: 'High',
        matter_value: 15000.00,
        matter_opened_date: new Date().toISOString(),
        matter_closed_date: null,
        is_active: true,
        law_firm_id: LAW_FIRM_ID
      }
    ];

    for (const matter of matters) {
      const { data, error } = await supabase
        .from('case_matters')
        .upsert(matter, { onConflict: 'matter_id' });
      
      if (error) {
        console.error(`❌ Error creating matter ${matter.matter_title}: ${error.message}`);
      } else {
        console.log(`✅ Created matter: ${matter.matter_title} (${matter.matter_type})`);
      }
    }
    
  } catch (error) {
    console.error(`❌ Case matters creation failed: ${error.message}`);
    throw error;
  }
}

async function createCaseDocuments() {
  try {
    console.log('🔍 Creating case documents...');
    const documents = [
      {
        document_id: '55040e29b-41-a716-4466554501',
        matter_id: '55040e29b-41-a716-4466554491', // Personal Injury
        document_title: 'Police Report - Car Accident',
        document_type: 'Evidence',
        document_category: 'Police Report',
        document_status: 'Filed',
        document_file_path: '/documents/police_report_001.pdf',
        document_upload_date: new Date().toISOString(),
        document_notes: 'Official police report from accident scene',
        is_active: true,
        law_firm_id: LAW_FIRM_ID
      },
      {
        document_id: '55040e29b-41-a716-4466554502',
        matter_id: '55040e29b-41-a716-4466554491', // Personal Injury
        document_title: 'Medical Records - Emergency Room',
        document_type: 'Evidence',
        document_category: 'Medical Records',
        document_status: 'Filed',
        document_file_path: '/documents/medical_records_001.pdf',
        document_upload_date: new Date().toISOString(),
        document_notes: 'Emergency room treatment records',
        is_active: true,
        law_firm_id: LAW_FIRM_ID
      },
      {
        document_id: '55040e29b-41-a716-4466554503',
        matter_id: '55040e29b-41-a716-4466554492', // Divorce
        document_title: 'Marriage Certificate',
        document_type: 'Evidence',
        document_category: 'Legal Document',
        document_status: 'Filed',
        document_file_path: '/documents/marriage_certificate_001.pdf',
        document_upload_date: new Date().toISOString(),
        document_notes: 'Original marriage certificate',
        is_active: true,
        law_firm_id: LAW_FIRM_ID
      },
      {
        document_id: '55040e29b-41-a716-4466554504',
        matter_id: '55040e29b-41-a716-4466554492', // Divorce
        document_title: 'Divorce Petition',
        document_type: 'Pleading',
        document_category: 'Court Filing',
        document_status: 'Filed',
        document_file_path: '/documents/divorce_petition_001.pdf',
        document_upload_date: new Date().toISOString(),
        document_notes: 'Initial divorce petition filed with court',
        is_active: true,
        law_firm_id: LAW_FIRM_ID
      },
      {
        document_id: '55040e29b-41-a716-4466554505',
        matter_id: '55040e29b-41-a716-4466554493', // DUI
        document_title: 'Arrest Report - DUI',
        document_type: 'Evidence',
        document_category: 'Police Report',
        document_status: 'Filed',
        document_file_path: '/documents/arrest_report_001.pdf',
        document_upload_date: new Date().toISOString(),
        document_notes: 'Arrest report from DUI incident',
        is_active: true,
        law_firm_id: LAW_FIRM_ID
      },
      {
        document_id: '55040e29b-41-a716-4466554506',
        matter_id: '55040e29b-41-a716-4466554493', // DUI
        document_title: 'Breathalyzer Results',
        document_type: 'Evidence',
        document_category: 'Test Results',
        document_status: 'Filed',
        document_file_path: '/documents/breathalyzer_001.pdf',
        document_upload_date: new Date().toISOString(),
        document_notes: 'Breathalyzer test results showing BAC 0.12',
        is_active: true,
        law_firm_id: LAW_FIRM_ID
      }
    ];

    for (const document of documents) {
      const { data, error } = await supabase
        .from('documents')
        .upsert(document, { onConflict: 'document_id' });
      
      if (error) {
        console.error(`❌ Error creating document ${document.document_title}: ${error.message}`);
      } else {
        console.log(`✅ Created document: ${document.document_title} (${document.document_category})`);
      }
    }
    
  } catch (error) {
    console.error(`❌ Case documents creation failed: ${error.message}`);
    throw error;
  }
}

async function createCaseEvidence() {
  try {
    console.log('🔍 Creating case evidence...');
    const evidence = [
      {
        evidence_id: '55040e29b-41-a716-4466554511',
        matter_id: '55040e29b-41-a716-4466554491', // Personal Injury
        evidence_title: 'Photographs - Accident Scene',
        evidence_type: 'Physical Evidence',
        evidence_category: 'Photographs',
        evidence_status: 'Collected',
        evidence_description: 'Photographs of vehicle damage and accident scene',
        evidence_collection_date: new Date().toISOString(),
        evidence_chain_of_custody: 'Maintained',
        is_active: true,
        law_firm_id: LAW_FIRM_ID
      },
      {
        evidence_id: '55040e29b-41-a716-4466554512',
        matter_id: '55040e29b-41-a716-4466554491', // Personal Injury
        evidence_title: 'Witness Statements',
        evidence_type: 'Testimonial Evidence',
        evidence_category: 'Witness Statements',
        evidence_status: 'Collected',
        evidence_description: 'Statements from witnesses at accident scene',
        evidence_collection_date: new Date().toISOString(),
        evidence_chain_of_custody: 'Maintained',
        is_active: true,
        law_firm_id: LAW_FIRM_ID
      },
      {
        evidence_id: '55040e29b-41-a716-4466554513',
        matter_id: '55040e29b-41-a716-4466554493', // DUI
        evidence_title: 'Dash Cam Video',
        evidence_type: 'Physical Evidence',
        evidence_category: 'Video Evidence',
        evidence_status: 'Collected',
        evidence_description: 'Dash cam video from police vehicle',
        evidence_collection_date: new Date().toISOString(),
        evidence_chain_of_custody: 'Maintained',
        is_active: true,
        law_firm_id: LAW_FIRM_ID
      }
    ];

    for (const evidenceItem of evidence) {
      const { data, error } = await supabase
        .from('case_evidence')
        .upsert(evidenceItem, { onConflict: 'evidence_id' });
      
      if (error) {
        console.error(`❌ Error creating evidence ${evidenceItem.evidence_title}: ${error.message}`);
      } else {
        console.log(`✅ Created evidence: ${evidenceItem.evidence_title} (${evidenceItem.evidence_category})`);
      }
    }
    
  } catch (error) {
    console.error(`❌ Case evidence creation failed: ${error.message}`);
    throw error;
  }
}

async function createCaseNotes() {
  try {
    console.log('🔍 Creating case notes...');
    const notes = [
      {
        note_id: '55040e29b-41-a716-4466554521',
        matter_id: '55040e29b-41-a716-4466554491', // Personal Injury
        note_title: 'Initial Client Interview',
        note_type: 'Meeting',
        note_content: 'Client reports severe back pain and whiplash from accident. Medical treatment ongoing.',
        note_date: new Date().toISOString(),
        note_author: '55040e29b-41-a716-4466554401', // Attorney
        is_active: true,
        law_firm_id: LAW_FIRM_ID
      },
      {
        note_id: '55040e29b-41-a716-4466554522',
        matter_id: '55040e29b-41-a716-4466554492', // Divorce
        note_title: 'Child Custody Discussion',
        note_type: 'Legal',
        note_content: 'Discussed child custody arrangements with client. Client seeking primary custody.',
        note_date: new Date().toISOString(),
        note_author: '55040e29b-41-a716-4466554401', // Attorney
        is_active: true,
        law_firm_id: LAW_FIRM_ID
      },
      {
        note_id: '55040e29b-41-a716-4466554523',
        matter_id: '55040e29b-41-a716-4466554493', // DUI
        note_title: 'Court Appearance Notes',
        note_type: 'Court',
        note_content: 'Initial appearance completed. Next hearing scheduled for 30 days.',
        note_date: new Date().toISOString(),
        note_author: '55040e29b-41-a716-4466554401', // Attorney
        is_active: true,
        law_firm_id: LAW_FIRM_ID
      }
    ];

    for (const note of notes) {
      const { data, error } = await supabase
        .from('case_notes')
        .upsert(note, { onConflict: 'note_id' });
      
      if (error) {
        console.error(`❌ Error creating note ${note.note_title}: ${error.message}`);
      } else {
        console.log(`✅ Created note: ${note.note_title} (${note.note_type})`);
      }
    }
    
  } catch (error) {
    console.error(`❌ Case notes creation failed: ${error.message}`);
    throw error;
  }
}

async function createCaseTasks() {
  try {
    console.log('🔍 Creating case tasks...');
    const tasks = [
      {
        task_id: '55040e29b-41-a716-4466554531',
        matter_id: '55040e29b-41-a716-4466554491', // Personal Injury
        task_title: 'Obtain Medical Records',
        task_description: 'Request complete medical records from treating physicians',
        task_type: 'Documentation',
        task_status: 'In Progress',
        task_priority: 'High',
        task_due_date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
        task_assigned_to: '55040e29b-41-a716-4466554401', // Attorney
        is_active: true,
        law_firm_id: LAW_FIRM_ID
      },
      {
        task_id: '55040e29b-41-a716-4466554532',
        matter_id: '55040e29b-41-a716-4466554492', // Divorce
        task_title: 'Draft Settlement Agreement',
        task_description: 'Prepare settlement agreement for property division',
        task_type: 'Legal Writing',
        task_status: 'Pending',
        task_priority: 'Medium',
        task_due_date: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
        task_assigned_to: '55040e29b-41-a716-4466554401', // Attorney
        is_active: true,
        law_firm_id: LAW_FIRM_ID
      },
      {
        task_id: '55040e29b-41-a716-4466554533',
        matter_id: '55040e29b-41-a716-4466554493', // DUI
        task_title: 'Review Police Report',
        task_description: 'Analyze police report for potential defenses',
        task_type: 'Case Analysis',
        task_status: 'Completed',
        task_priority: 'High',
        task_due_date: new Date().toISOString(),
        task_assigned_to: '55040e29b-41-a716-4466554401', // Attorney
        is_active: true,
        law_firm_id: LAW_FIRM_ID
      }
    ];

    for (const task of tasks) {
      const { data, error } = await supabase
        .from('case_tasks')
        .upsert(task, { onConflict: 'task_id' });
      
      if (error) {
        console.error(`❌ Error creating task ${task.task_title}: ${error.message}`);
      } else {
        console.log(`✅ Created task: ${task.task_title} (${task.task_status})`);
      }
    }
    
  } catch (error) {
    console.error(`❌ Case tasks creation failed: ${error.message}`);
    throw error;
  }
}

async function createCaseDeadlines() {
  try {
    console.log('🔍 Creating case deadlines...');
    const deadlines = [
      {
        deadline_id: '55040e29b-41-a716-4466554541',
        matter_id: '55040e29b-41-a716-4466554491', // Personal Injury
        deadline_title: 'Statute of Limitations',
        deadline_type: 'Legal Deadline',
        deadline_date: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString(),
        deadline_description: 'Two-year statute of limitations for personal injury claim',
        deadline_status: 'Active',
        is_active: true,
        law_firm_id: LAW_FIRM_ID
      },
      {
        deadline_id: '55040e29b-41-a716-4466554542',
        matter_id: '55040e29b-41-a716-4466554493', // DUI
        deadline_title: 'Preliminary Hearing',
        deadline_type: 'Court Deadline',
        deadline_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        deadline_description: 'Preliminary hearing in DUI case',
        deadline_status: 'Active',
        is_active: true,
        law_firm_id: LAW_FIRM_ID
      }
    ];

    for (const deadline of deadlines) {
      const { data, error } = await supabase
        .from('case_deadlines')
        .upsert(deadline, { onConflict: 'deadline_id' });
      
      if (error) {
        console.error(`❌ Error creating deadline ${deadline.deadline_title}: ${error.message}`);
      } else {
        console.log(`✅ Created deadline: ${deadline.deadline_title} (${deadline.deadline_type})`);
      }
    }
    
  } catch (error) {
    console.error(`❌ Case deadlines creation failed: ${error.message}`);
    throw error;
  }
}

async function createCaseCommunications() {
  try {
    console.log('🔍 Creating case communications...');
    const communications = [
      {
        communication_id: '55040e29b-41-a716-4466554551',
        matter_id: '55040e29b-41-a716-4466554491', // Personal Injury
        communication_type: 'Email',
        communication_subject: 'Medical Records Request',
        communication_content: 'Sent request for medical records to treating physician',
        communication_date: new Date().toISOString(),
        communication_direction: 'Outbound',
        communication_status: 'Sent',
        is_active: true,
        law_firm_id: LAW_FIRM_ID
      },
      {
        communication_id: '55040e29b-41-a716-4466554552',
        matter_id: '55040e29b-41-a716-4466554492', // Divorce
        communication_type: 'Phone Call',
        communication_subject: 'Settlement Discussion',
        communication_content: 'Discussed potential settlement terms with opposing counsel',
        communication_date: new Date().toISOString(),
        communication_direction: 'Outbound',
        communication_status: 'Completed',
        is_active: true,
        law_firm_id: LAW_FIRM_ID
      }
    ];

    for (const communication of communications) {
      const { data, error } = await supabase
        .from('case_communications')
        .upsert(communication, { onConflict: 'communication_id' });
      
      if (error) {
        console.error(`❌ Error creating communication ${communication.communication_subject}: ${error.message}`);
      } else {
        console.log(`✅ Created communication: ${communication.communication_subject} (${communication.communication_type})`);
      }
    }
    
  } catch (error) {
    console.error(`❌ Case communications creation failed: ${error.message}`);
    throw error;
  }
}

async function verifyCaseManagementWorkflow() {
  try {
    console.log('🔍 Verifying case management workflow...');
    
    // Count all case management records
    const entities = [
      { name: 'Case Matters', table: 'case_matters', condition: `law_firm_id = '${LAW_FIRM_ID}'` },
      { name: 'Case Documents', table: 'documents', condition: `law_firm_id = '${LAW_FIRM_ID}'` },
      { name: 'Case Evidence', table: 'case_evidence', condition: `law_firm_id = '${LAW_FIRM_ID}'` },
      { name: 'Case Notes', table: 'case_notes', condition: `law_firm_id = '${LAW_FIRM_ID}'` },
      { name: 'Case Tasks', table: 'case_tasks', condition: `law_firm_id = '${LAW_FIRM_ID}'` },
      { name: 'Case Deadlines', table: 'case_deadlines', condition: `law_firm_id = '${LAW_FIRM_ID}'` },
      { name: 'Case Communications', table: 'case_communications', condition: `law_firm_id = '${LAW_FIRM_ID}'` }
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
    
    console.log('\n🎯 Case management workflow verification completed!');
    
  } catch (error) {
    console.error(`❌ Case management workflow verification failed: ${error.message}`);
    throw error;
  }
}

// Run the case management workflow
if (require.main === module) {
  createCaseManagementWorkflow()
    .then(result => {
      if (result && result.success === false) {
        console.error('❌ Case management workflow failed');
        process.exit(1);
      } else {
        console.log('\n🎉 Case management workflow completed successfully!');
        process.exit(0);
      }
    })
    .catch(error => {
      console.error(`❌ Unexpected error: ${error.message}`);
      process.exit(1);
    });
}

module.exports = { createCaseManagementWorkflow }; 