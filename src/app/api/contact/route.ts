import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const formData = await request.formData()
    
    // Add our secret access key to the form data securely on the server
    const accessKey = process.env.WEB3FORMS_ACCESS_KEY
    if (!accessKey) {
      console.error('Missing WEB3FORMS_ACCESS_KEY environment variable')
      return NextResponse.json({ error: 'Server configuration error' }, { status: 500 })
    }
    
    formData.append('access_key', accessKey)
    
    // Forward the request to Web3Forms
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      body: formData,
    })
    
    const data = await response.json()
    
    if (response.ok) {
      return NextResponse.json({ success: true, data })
    } else {
      return NextResponse.json({ error: 'Failed to send message', details: data }, { status: response.status })
    }
    
  } catch (error) {
    console.error('Contact form API error:', error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}
