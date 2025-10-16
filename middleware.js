
import { NextResponse } from 'next/server';

export function middleware(req) {
  const url = req.nextUrl.clone();
  const isPublicEnv = url.pathname.startsWith('/api/public-env');
  const isLogin = url.pathname.startsWith('/login') || url.pathname.startsWith('/api/login') || url.pathname.startsWith('/api/logout');
  const isAsset = url.pathname.startsWith('/_next') || url.pathname.startsWith('/public') || url.pathname.startsWith('/favicon') || url.pathname.startsWith('/logo');
  if (isPublicEnv || isLogin || isAsset) return NextResponse.next();

  const cookie = req.cookies.get('st_auth');
  if (!cookie) {
    url.pathname = '/login';
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
