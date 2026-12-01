import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { auth } from './lib/auth'
import { headers } from 'next/headers'
import toast from 'react-hot-toast'

// This function can be marked `async` if using `await` inside
export async function proxy(request: NextRequest) {

  const session = await auth.api.getSession({
    headers: await headers() // you need to pass the headers object.
  })
  console.log("Session in proxy:", session);

  const user = session?.user;
  if (!user) {
    // toast.error("এই পেজটি দেখতে আপনাকে লগইন করতে হবে। অনুগ্রহ করে লগইন করুন।");
    return NextResponse.redirect(new URL('/sign-in', request.url))
  }

  // return NextResponse.redirect(new URL('/', request.url))
}

export const config = {
  matcher: ['/profile', '/product/:path'],
}