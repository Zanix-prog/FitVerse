export const ENV_VARIABLES: EnvVariable[] = [
  {
    name: "OPENAI_API_KEY",
    description: "OpenAI API key for generating AI workout plans, meal plans, and coaching feedback",
    required: false,
    instructions: "Go to [OpenAI Platform](https://platform.openai.com/api-keys) → Create new secret key → Copy the key. Alternative: Use GEMINI_API_KEY instead"
  },
  {
    name: "NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY",
    description: "Stripe publishable key for processing Pro subscription payments",
    required: false,
    instructions: "Go to [Stripe Dashboard](https://dashboard.stripe.com/apikeys) → Copy 'Publishable key' (starts with pk_)"
  },
  {
    name: "STRIPE_SECRET_KEY",
    description: "Stripe secret key for server-side payment processing",
    required: false,
    instructions: "Go to [Stripe Dashboard](https://dashboard.stripe.com/apikeys) → Copy 'Secret key' (starts with sk_). NEVER expose this on client-side"
  }
];

// SUPABASE/DATABASE VARIABLES (uncomment and add to ENV_VARIABLES array when adding database features)
// {
//   name: "DATABASE_URL",
//   description: "Supabase PostgreSQL database connection string for migrations and server-side operations",
//   required: true,
//   instructions: "Go to [Supabase Dashboard](https://supabase.com/dashboard) → Your Project → Settings → Database → Connection string (URI format).\n Copy the full postgresql:// connection string.\n Make sure to replace [YOUR-PASSWORD] with actual password"
// },
// {
//   name: "NEXT_PUBLIC_SUPABASE_URL",
//   description: "Supabase project URL for client-side authentication and API calls",
//   required: true,
//   instructions: "Go to [Supabase Dashboard](https://supabase.com/dashboard) → Your Project → Settings → Data API → Copy the 'Project URL -> URL' field (format: https://[project-id].supabase.co)"
// },
// {
//   name: "NEXT_PUBLIC_SUPABASE_ANON_KEY",
//   description: "Supabase anonymous/publishable key for client-side authentication",
//   required: true,
//   instructions: "Go to [Supabase Dashboard](https://supabase.com/dashboard) → Your Project → Settings → API Keys → Copy 'Legacy API keys → anon public' key"
// }

export interface EnvVariable {
  name: string
  description: string
  instructions: string
  required: boolean
}

export function checkMissingEnvVars(): string[] {
  return ENV_VARIABLES.filter(envVar => envVar.required && !process.env[envVar.name]).map(envVar => envVar.name)
}