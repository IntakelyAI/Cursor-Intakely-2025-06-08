const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = 'https://ltahtujfhefliziznlrl.supabase.co';
const serviceRoleKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imx0YWh0dWpmaGVmbGl6aXpubHJsIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc0ODIyMjAyNCwiZXhwIjoyMDYzNzk4MDI0fQ.1pVKgke3h5S1oeshZeEhZ2hERaV_TF0OqZTLaqOgV94';

const supabase = createClient(supabaseUrl, serviceRoleKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
});

async function checkSchema() {
  try {
    console.log('🔍 Checking law_firm_profiles schema...');
    
    // Try to get a single record to see the structure
    const { data, error } = await supabase
      .from('law_firm_profiles')
      .select('*')
      .limit(1);
    
    if (error) {
      console.error('❌ Error accessing law_firm_profiles:', error);
      return;
    }
    
    if (data && data.length > 0) {
      console.log('✅ Schema found:', Object.keys(data[0]));
    } else {
      console.log('📝 Table exists but no data. Checking structure...');
      
      // Try to insert a minimal record to see what columns are required
      const { data: insertData, error: insertError } = await supabase
        .from('law_firm_profiles')
        .insert({
          law_firm_name: 'Test Firm',
          law_firm_type: 'Sole Proprietorship',
          is_active: true
        })
        .select()
        .single();
      
      if (insertError) {
        console.error('❌ Insert error (shows required columns):', insertError);
      } else {
        console.log('✅ Insert successful:', insertData);
      }
    }
    
  } catch (error) {
    console.error('❌ Fatal error:', error);
  }
}

checkSchema(); 