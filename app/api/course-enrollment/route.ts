// app/api/course-enrollment/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { firstName, lastName, email, phone, course, paymentMethod, specialRequirements } = body

    // Validate required fields
    if (!firstName || !lastName || !email || !phone || !course || !paymentMethod) {
      return NextResponse.json(
        { error: 'All required fields must be filled out' },
        { status: 400 }
      )
    }

    const supabase = createClient()

    // Insert enrollment into database
    const { error } = await supabase
      .from('course_enrollments')
      .insert([
        {
          first_name: firstName,
          last_name: lastName,
          email: email,
          phone: phone,
          course_slug: course,
          payment_method: paymentMethod,
          special_requirements: specialRequirements,
          status: 'pending',
        },
      ])

    if (error) {
      console.error('Error saving enrollment:', error)
      return NextResponse.json(
        { error: 'Failed to save enrollment. Please try again.' },
        { status: 500 }
      )
    }

    // Here you could also:
    // 1. Send confirmation email to the user
    // 2. Send notification email to admin
    // 3. Integrate with payment processor
    // 4. Add to email marketing list

    return NextResponse.json(
      { message: 'Enrollment submitted successfully' },
      { status: 200 }
    )

  } catch (error) {
    console.error('Course enrollment error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}