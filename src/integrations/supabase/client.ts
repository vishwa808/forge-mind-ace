// The generic Supabase proxy has been removed for security reasons.
// All Supabase operations should use dedicated, narrow API endpoints
// (e.g., /api/careers/roles) that hard-code the table, allowed columns,
// and row-ownership predicate.
//
// Importing the supabaseApi wrapper is no longer supported.
// If you need to add a new Supabase operation, create a dedicated endpoint
// in server/routes/api/ instead of using a generic proxy.

export {};
