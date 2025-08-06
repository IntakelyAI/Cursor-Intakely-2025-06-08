# Document Hierarchy and UUID Requirements

## Overview

This document explains the proper document structure in the Intakely Legal CRM system, including UUID requirements and the relationship between different document tables.

## Document Hierarchy Structure

```
document_templates (reusable templates)
    ↓
documents (specific documents created from templates)
    ↓
document_versions (version history of documents)
    ↓
document_signatures (signatures on documents)
```

## UUID Requirements

### **Every Document Record Needs a Real UUID**

**❌ WRONG - Using placeholder strings:**
```sql
SELECT update_document_storage(
  'contract-uuid',  -- This will cause ERROR: invalid input syntax for type uuid
  provider_uuid,
  storage_path,
  storage_file_id,
  storage_url
);
```

**✅ CORRECT - Using real UUIDs:**
```sql
SELECT update_document_storage(
  '550e8400-e29b-41d4-a716-446655440005',  -- Real UUID
  provider_uuid,
  storage_path,
  storage_file_id,
  storage_url
);
```

## Document Type vs Document Templates

### **Document Type (VARCHAR Field)**
- **Purpose**: Categorization of documents
- **Values**: 'Contract', 'Agreement', 'Letter', 'Memo', 'Custom', etc.
- **Location**: `documents.document_type` field
- **No UUID needed**: Just a string value

### **Document Templates (Separate Table)**
- **Purpose**: Reusable templates for creating documents
- **Table**: `document_templates`
- **UUID Required**: `template_id` (primary key)
- **Relationship**: `documents.template_id` → `document_templates.template_id`

## Complete Document Lifecycle Example

### **Step 1: Create Template**
```sql
INSERT INTO document_templates (
  template_id,  -- UUID generated automatically
  template_name,
  template_type,  -- 'Contract', 'Agreement', etc.
  template_content,
  law_firm_id
) VALUES (
  gen_random_uuid(),  -- Real UUID
  'Standard Retainer Agreement',
  'Contract',
  'Template content here...',
  'law-firm-uuid-here'
);
```

### **Step 2: Create Document from Template**
```sql
INSERT INTO documents (
  document_id,  -- UUID generated automatically
  document_name,
  document_type,  -- References template_type
  template_id,   -- Links to document_templates
  law_firm_id
) VALUES (
  gen_random_uuid(),  -- Real UUID
  'Retainer Agreement for John Doe',
  'Contract',
  'template-uuid-here',
  'law-firm-uuid-here'
);
```

### **Step 3: Store Document in External Provider**
```sql
SELECT update_document_storage(
  'actual-document-uuid-here',  -- Real UUID from documents table
  (SELECT provider_id FROM providers WHERE provider_name = 'Google Drive'),
  '/clients/client-123/documents/contract.pdf',
  'google-drive-file-id-123',
  'https://drive.google.com/file/d/google-drive-file-id-123/view'
);
```

## Document Type Values

The `document_type` field accepts these predefined values:

```sql
'Contract'           -- Legal contracts and agreements
'Agreement'          -- General agreements
'Letter'             -- Correspondence letters
'Memo'               -- Internal memoranda
'Custom'             -- Custom document types
'Retainer'           -- Retainer agreements
'Engagement Letter'  -- Engagement letters
'Evidence'           -- Evidence documents
'Court Filing'       -- Court filings
'Pleading'           -- Legal pleadings
'Client Form'        -- Client forms
'Transcript'          -- Transcripts
'Invoice'            -- Invoices
'Internal Memo'      -- Internal memoranda
'Legal Brief'        -- Legal briefs
'AI Generated'       -- AI-generated documents
'Other'              -- Other document types
```

## Storage Provider Integration

### **Storage Provider Fields Added to All Document Tables**
```sql
storage_provider_id uuid REFERENCES providers(provider_id)
storage_path text                    -- Path within storage provider
storage_file_id text                 -- Provider's file identifier
storage_bucket text                  -- Storage bucket/container name
storage_region text                  -- Storage region (for cloud providers)
storage_url text                     -- Direct access URL to file
storage_metadata jsonb               -- Provider-specific metadata
```

### **Supported Storage Providers**
1. **Google Drive** - File storage, document sharing, collaboration
2. **Dropbox** - File sync, team collaboration, version history
3. **Microsoft OneDrive** - Real-time collaboration, version control
4. **Amazon S3** - Scalable storage, high availability
5. **Supabase Storage** - Integrated storage, real-time subscriptions
6. **Box** - Enterprise storage, compliance tools
7. **iCloud Drive** - Seamless sync, family sharing
8. **Local Storage** - Offline access, full control

## Query Examples

### **Get All Documents for a Client**
```sql
SELECT 
  d.document_name,
  d.document_type,
  d.document_status,
  p.provider_name as storage_provider,
  d.storage_path,
  d.storage_url
FROM documents d
LEFT JOIN providers p ON d.storage_provider_id = p.provider_id
JOIN document_client_link dcl ON d.document_id = dcl.document_id
WHERE dcl.contact_id = 'client-uuid-here'
AND d.is_deleted = false;
```

### **Get Document Storage Information**
```sql
SELECT * FROM get_document_storage_info('document-uuid-here');
```

### **Get All Documents Stored in Google Drive**
```sql
SELECT 
  d.document_name,
  d.document_type,
  d.storage_path,
  d.storage_url
FROM documents d
JOIN providers p ON d.storage_provider_id = p.provider_id
WHERE p.provider_name = 'Google Drive'
AND d.is_deleted = false;
```

## Key Points to Remember

### **1. UUID Requirements**
- ✅ **Every document record needs a real UUID**
- ✅ **Use `gen_random_uuid()` or real UUIDs**
- ❌ **Never use placeholder strings like 'contract-uuid'**

### **2. Document Type vs Templates**
- **Document Type**: VARCHAR field for categorization
- **Document Templates**: Separate table with reusable templates
- **Relationship**: Documents reference templates via `template_id`

### **3. Storage Provider Integration**
- **Multi-provider support**: Use multiple storage providers simultaneously
- **Provider metadata**: Comprehensive metadata for each provider
- **Security**: Row Level Security (RLS) policies
- **Compliance**: Audit logging for all storage operations

### **4. Document Lifecycle**
1. **Create Template** → `document_templates`
2. **Create Document** → `documents` (references template)
3. **Store in Provider** → Update storage fields
4. **Version Control** → `document_versions`
5. **Add Signatures** → `document_signatures`
6. **Link to Client** → `document_client_link`

## Common Mistakes to Avoid

### **❌ Wrong - Using placeholder UUIDs**
```sql
SELECT update_document_storage(
  'contract-uuid',  -- ERROR: invalid input syntax for type uuid
  provider_uuid,
  storage_path,
  storage_file_id,
  storage_url
);
```

### **✅ Correct - Using real UUIDs**
```sql
SELECT update_document_storage(
  '550e8400-e29b-41d4-a716-446655440005',  -- Real UUID
  provider_uuid,
  storage_path,
  storage_file_id,
  storage_url
);
```

### **❌ Wrong - Confusing document_type with templates**
```sql
-- Don't create separate tables for each document type
CREATE TABLE contracts (...);  -- Wrong approach
CREATE TABLE agreements (...); -- Wrong approach
```

### **✅ Correct - Using document_type field**
```sql
-- Use the document_type field for categorization
INSERT INTO documents (
  document_id,
  document_name,
  document_type,  -- 'Contract', 'Agreement', etc.
  template_id,    -- References document_templates
  law_firm_id
) VALUES (
  gen_random_uuid(),
  'Retainer Agreement for John Doe',
  'Contract',     -- Document type as string
  'template-uuid-here',
  'law-firm-uuid-here'
);
```

## Conclusion

The document hierarchy in Intakely Legal CRM is designed to be flexible, scalable, and compliant with legal document management requirements. Key points:

1. **Every document needs a real UUID** - never use placeholder strings
2. **Document types are categories** - use the `document_type` field
3. **Templates are reusable** - store in `document_templates` table
4. **Storage providers are flexible** - support multiple providers simultaneously
5. **Version control is built-in** - track document changes over time
6. **Security is paramount** - RLS policies and audit logging

This structure allows law firms to manage documents efficiently while maintaining compliance and security standards. 