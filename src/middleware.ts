import { createServerClient, type CookieOptions } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';
import { APP_HOSTS, APP_URL, SUPABASE_KEY, SUPABASE_URL } from '@/lib/env';

export async function middleware(req: NextRequest) {
  const host = (req.headers.get('host') ?? '').split(':')[0].toLowerCase();
  const isApp = APP_HOSTS.includes(host) || host.endsWith('.vercel.app');
  const { pathname, search } = req.nextUrl;

  // Domínio customizado: só a raiz é servida, via /d/[host]. O resto volta para o app.
  if (!isApp) {
    if (pathname === '/') {
      const url = req.nextUrl.clone();
      url.pathname = `/d/${host}`;
      return NextResponse.rewrite(url);
    }
    return NextResponse.redirect(`${APP_URL}${pathname}${search}`);
  }

  let res = NextResponse.next({ request: req });
  const supabase = createServerClient(SUPABASE_URL, SUPABASE_KEY, {
    cookies: {
      getAll: () => req.cookies.getAll(),
      setAll(list: { name: string; value: string; options: CookieOptions }[]) {
        list.forEach(({ name, value }) => req.cookies.set(name, value));
        res = NextResponse.next({ request: req });
        list.forEach(({ name, value, options }) => res.cookies.set(name, value, options));
      },
    },
  });
  await supabase.auth.getUser(); // renova a sessão
  return res;
}

export const config = { matcher: ['/((?!_next/static|_next/image|.*\\..*).*)'] };
