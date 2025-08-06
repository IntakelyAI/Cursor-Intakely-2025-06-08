# Storage Provider Integration for Document Management

## Overview

The Intakely Legal CRM system now supports integration with external storage providers for document management. This allows law firms to store documents in their preferred cloud storage solutions while maintaining full control and compliance.

## Supported Storage Providers

### 1. Google Drive
- **Provider Type**: `storage`
- **Domain**: `drive.google.com`
- **API Endpoint**: `https://www.googleapis.com/drive/v3`
- **Features**: File storage, document sharing, collaboration, version control, search
- **Max File Size**: 5TB
- **Security**: Encryption at rest, encryption in transit, access controls

### 2. Dropbox
- **Provider Type**: `storage`
- **Domain**: `dropbox.com`
- **API Endpoint**: `https://api.dropboxapi.com/2`
- **Features**: File sync, document sharing, team collaboration, version history, advanced search
- **Max File Size**: 2GB
- **Security**: Encryption at rest, encryption in transit, two-factor authentication

### 3. Microsoft OneDrive
- **Provider Type**: `storage`
- **Domain**: `onedrive.live.com`
- **API Endpoint**: `https://graph.microsoft.com/v1.0`
- **Features**: File storage, document sharing, real-time collaboration, version control, advanced search
- **Max File Size**: 100GB
- **Security**: Encryption at rest, encryption in transit, conditional access

### 4. Amazon S3
- **Provider Type**: `storage`
- **Domain**: `s3.amazonaws.com`
- **API Endpoint**: `https://s3.amazonaws.com`
- **Features**: Scalable storage, high availability, data lifecycle management, versioning, encryption
- **Max File Size**: 5TB
- **Security**: Encryption at rest, encryption in transit, bucket policies, IAM controls

### 5. Supabase Storage
- **Provider Type**: `storage`
- **Domain**: `supabase.co`
- **API Endpoint**: `https://api.supabase.co/storage/v1`
- **Features**: Integrated storage, real-time subscriptions, row level security, file transformations, CDN delivery
- **Max File Size**: 50MB
- **Security**: RLS policies, encryption at rest, encryption in transit, access controls

### 6. Box
- **Provider Type**: `storage`
- **Domain**: `box.com`
- **API Endpoint**: `https://api.box.com/2.0`
- **Features**: Enterprise storage, advanced security, compliance tools, workflow automation, content management
- **Max File Size**: 15GB
- **Security**: Encryption at rest, encryption in transit, compliance certifications, audit trails

### 7. iCloud Drive
- **Provider Type**: `storage`
- **Domain**: `icloud.com`
- **API Endpoint**: `https://api.icloud.com`
- **Features**: Seamless sync, family sharing, device backup, photo library, document storage
- **Max File Size**: 50GB
- **Security**: End-to-end encryption, two-factor authentication, privacy protection

### 8. Local Storage
- **Provider Type**: `storage`
- **Domain**: `localhost`
- **API Endpoint**: `file://`
- **Features**: Offline access, no internet required, full control, custom backup, direct access
- **Max File Size**: Unlimited
- **Security**: Local encryption, access controls, backup management

## Database Schema Changes

### New Fields Added to Document Tables

All document-related tables now include the following storage provider fields:

```sql
-- Storage provider reference
storage_provider_id uuid REFERENCES providers(provider_id) ON DELETE SET NULL

-- Storage-specific fields
storage_path text,                    -- Path within storage provider
storage_file_id text,                 -- Unique file identifier from provider
storage_bucket text,                  -- Storage bucket/container name
storage_region text,                  -- Storage region (for cloud providers)
storage_url text,                     -- Direct access URL to file
storage_metadata jsonb                -- Additional provider metadata
```

### Affected Tables

1. **documents** - Main document storage
2. **document_templates** - Template files
3. **document_versions** - Versioned files
4. **document_signatures** - Signature files
5. **document_client_link** - Client-linked files
6. **document_categories** - Category files
7. **document_metadata** - Metadata files
8. **document_access_logs** - Access log files

## Key Features

### 1. Multi-Provider Support
- Law firms can use multiple storage providers simultaneously
- Different document types can be stored in different providers
- Seamless switching between providers

### 2. Provider Metadata
Each provider includes comprehensive metadata:
```json
{
  "website": "https://provider.com/",
  "docs": "https://developer.provider.com/",
  "features": ["file storage", "document sharing", "collaboration"],
  "storage_types": ["documents", "images", "videos", "audio"],
  "max_file_size": "5TB",
  "security": ["encryption at rest", "encryption in transit", "access controls"]
}
```

### 3. Storage Path Management
- Organized folder structure: `/clients/{client_id}/documents/`
- Version control support: `/versions/{version_id}/`
- Category-based organization: `/categories/{category_id}/`

### 4. Security & Compliance
- Row Level Security (RLS) policies
- Provider-specific access controls
- Audit logging for all storage operations
- Compliance with legal document retention requirements

## Database Views and Functions

### 1. Document Storage Info View
```sql
CREATE VIEW document_storage_info AS
SELECT 
  d.document_id,
  d.document_name,
  d.storage_provider_id,
  p.provider_name as storage_provider_name,
  p.provider_type as storage_provider_type,
  d.storage_path,
  d.storage_file_id,
  d.storage_bucket,
  d.storage_region,
  d.storage_url,
  d.storage_metadata,
  d.law_firm_id,
  d.created_at,
  d.updated_at
FROM documents d
LEFT JOIN providers p ON d.storage_provider_id = p.provider_id
WHERE d.is_deleted = false;
```

### 2. Storage Information Function
```sql
CREATE FUNCTION get_document_storage_info(document_uuid uuid)
RETURNS TABLE(
  document_id uuid,
  document_name varchar,
  storage_provider_name varchar,
  storage_provider_type varchar,
  storage_path text,
  storage_url text,
  storage_metadata jsonb
)
```

### 3. Storage Update Function
```sql
CREATE FUNCTION update_document_storage(
  document_uuid uuid,
  provider_uuid uuid,
  storage_path text,
  storage_file_id text,
  storage_url text DEFAULT NULL
)
RETURNS boolean
```

## Usage Examples

### 1. Storing a Document in Google Drive
```sql
-- Update document with Google Drive storage info
SELECT update_document_storage(
  'document-uuid-here',
  (SELECT provider_id FROM providers WHERE provider_name = 'Google Drive'),
  '/clients/client-123/documents/contract.pdf',
  'google-drive-file-id-123',
  'https://drive.google.com/file/d/google-drive-file-id-123/view'
);
```

### 2. Retrieving Storage Information
```sql
-- Get storage info for a document
SELECT * FROM get_document_storage_info('document-uuid-here');

-- Get all documents stored in Google Drive
SELECT * FROM document_storage_info 
WHERE storage_provider_name = 'Google Drive';
```

### 3. Provider-Specific Queries
```sql
-- Find all documents stored in cloud providers
SELECT * FROM document_storage_info 
WHERE storage_provider_type = 'storage' 
AND storage_provider_name != 'Local Storage';

-- Find documents with specific storage metadata
SELECT * FROM documents 
WHERE storage_metadata->>'permissions' = 'shared';
```

## Integration Benefits

### 1. Law Firm Flexibility
- Choose preferred storage providers
- Maintain existing workflows
- Leverage provider-specific features

### 2. Compliance & Security
- Provider-specific security features
- Audit trail maintenance
- Legal document retention compliance

### 3. Cost Optimization
- Use existing storage subscriptions
- Avoid duplicate storage costs
- Leverage provider-specific pricing

### 4. Scalability
- Handle large document volumes
- Support multiple storage tiers
- Provider-specific scaling features

## Migration Considerations

### 1. Existing Documents
- Documents without storage provider references continue to work
- Gradual migration to external storage
- Backward compatibility maintained

### 2. Provider Configuration
- Law firms configure preferred providers
- Provider credentials managed securely
- API rate limits and quotas considered

### 3. Data Migration
- Bulk migration tools available
- Incremental migration support
- Validation and verification processes

## Security Considerations

### 1. Access Control
- Provider-specific authentication
- Role-based access control
- Multi-factor authentication support

### 2. Data Protection
- Encryption at rest and in transit
- Secure credential management
- Regular security audits

### 3. Compliance
- Legal document retention policies
- Audit trail maintenance
- Provider compliance certifications

## Future Enhancements

### 1. Additional Providers
- SharePoint integration
- Box for Business
- Egnyte enterprise storage
- Custom storage providers

### 2. Advanced Features
- Automatic backup to multiple providers
- Cross-provider document synchronization
- Advanced search across providers
- AI-powered document organization

### 3. Performance Optimization
- Provider-specific caching
- CDN integration
- Bandwidth optimization
- Parallel upload/download

## Conclusion

The storage provider integration provides law firms with the flexibility to use their preferred cloud storage solutions while maintaining full control over document management, security, and compliance. The system supports multiple providers simultaneously, allowing for optimal cost management and feature utilization. 