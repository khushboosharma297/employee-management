import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.39.3'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

interface Employee {
  id: string
  name: string
  email: string
  age: number
  class: string
  subjects: string[]
  attendance: number
  department: string
  position: string
  phone: string
  hire_date: string
  created_at: string
  updated_at: string
}

interface GraphQLQuery {
  query: string
  variables?: Record<string, any>
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders })
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    const supabase = createClient(supabaseUrl, supabaseKey)

    const { query, variables = {} }: GraphQLQuery = await req.json()

    console.log('GraphQL Query:', query)
    console.log('Variables:', variables)

    // Parse the GraphQL query to determine the operation
    const queryStr = query.trim().toLowerCase()

    if (queryStr.includes('query employees') || queryStr.includes('employees(')) {
      // List employees with optional filters
      let queryBuilder = supabase.from('employees').select('*')

      // Apply filters if provided
      if (variables.department) {
        queryBuilder = queryBuilder.eq('department', variables.department)
      }
      if (variables.class) {
        queryBuilder = queryBuilder.eq('class', variables.class)
      }
      if (variables.minAttendance !== undefined) {
        queryBuilder = queryBuilder.gte('attendance', variables.minAttendance)
      }

      // Apply sorting
      queryBuilder = queryBuilder.order('name', { ascending: true })

      const { data, error } = await queryBuilder

      if (error) throw error

      return new Response(
        JSON.stringify({
          data: {
            employees: data
          }
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    } else if (queryStr.includes('query employee') || queryStr.includes('employee(')) {
      // Get single employee by ID
      const { data, error } = await supabase
        .from('employees')
        .select('*')
        .eq('id', variables.id)
        .single()

      if (error) throw error

      return new Response(
        JSON.stringify({
          data: {
            employee: data
          }
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    } else if (queryStr.includes('mutation updateemployee')) {
      // Update employee
      const { id, ...updates } = variables
      const { data, error } = await supabase
        .from('employees')
        .update(updates)
        .eq('id', id)
        .select()
        .single()

      if (error) throw error

      return new Response(
        JSON.stringify({
          data: {
            updateEmployee: data
          }
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    } else if (queryStr.includes('mutation deleteemployee')) {
      // Delete employee
      const { error } = await supabase
        .from('employees')
        .delete()
        .eq('id', variables.id)

      if (error) throw error

      return new Response(
        JSON.stringify({
          data: {
            deleteEmployee: { success: true }
          }
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    throw new Error('Unsupported GraphQL operation')

  } catch (error) {
    console.error('Error:', error)
    return new Response(
      JSON.stringify({
        errors: [{
          message: error instanceof Error ? error.message : 'Unknown error'
        }]
      }),
      { 
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      }
    )
  }
})