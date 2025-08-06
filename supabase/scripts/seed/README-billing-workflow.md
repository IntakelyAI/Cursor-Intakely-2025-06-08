# Billing Workflow Script

This script creates a comprehensive billing workflow for the legal CRM system, bypassing RLS policies using the service role key.

## Prerequisites

1. **Supabase Project**: You need a Supabase project with the billing tables created
2. **Service Role Key**: Get your service role key from your Supabase project settings
3. **Environment Variables**: Set up your environment variables

## Setup

### 1. Environment Variables

Create a `.env.local` file in the root directory with:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

### 2. Update the Script

In `billing-workflow-service-role.js`, replace the hardcoded values:

```javascript
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
```

## Running the Script

```bash
cd supabase/scripts/seed
node billing-workflow-service-role.js
```

## What the Script Does

The script creates a complete billing workflow with:

1. **Law Firm Profile**: Creates a sample law firm
2. **Contact**: Creates a sample client contact
3. **Billing Rate Types**: Partner, Associate, Paralegal, and Flat Fee rates
4. **Billing Services**: Legal consultation, document review, contract drafting, court filing
5. **Billing Templates**: Hourly, Flat Fee, and Contingency templates
6. **Template Pricing**: Links services to templates with pricing
7. **Service Mappings**: Maps services to templates
8. **Retainers**: Creates hourly and flat fee retainers
9. **Adjustments**: Creates discounts and late fees
10. **Audit Logs**: Tracks billing activities

## Billing Tables in Schema

The following billing tables are defined in the database schema:

- `billing_rate_types` - Different rate types (hourly, flat fee, etc.)
- `billing_services` - Legal services offered
- `billing_templates` - Billing templates for different fee structures
- `billing_template_pricing` - Pricing for services within templates
- `billing_template_service_map` - Mapping services to templates
- `billing_retainers` - Client retainers and balances
- `billing_adjustments` - Billing adjustments (discounts, fees)
- `billing_audit_logs` - Audit trail for billing activities

## Service Role Authentication

The script uses the service role key to bypass Row Level Security (RLS) policies, allowing it to:

- Insert data into protected tables
- Create relationships between entities
- Maintain data integrity across the billing system

## Troubleshooting

### Common Issues

1. **Environment Variables Not Found**: Make sure your `.env.local` file is in the correct location
2. **Service Role Key Invalid**: Verify your service role key in Supabase dashboard
3. **RLS Policy Violations**: The service role should bypass RLS, but ensure policies are configured correctly
4. **Foreign Key Constraints**: Make sure referenced tables exist and have proper relationships

### Testing Individual Components

You can test individual parts of the workflow by commenting out sections in the script and running it step by step.

## Schema Updates

The billing table definitions have been added to the database schema file at:
`.cursor/rules/13-current-database-schema-definitions.mdc`

This includes all the billing tables with proper relationships, indexes, and triggers. 