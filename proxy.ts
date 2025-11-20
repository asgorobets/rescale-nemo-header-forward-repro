import { createNEMO, GlobalMiddlewareConfig, MiddlewareConfig } from '@rescale/nemo';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const addHeaderMiddleware = (request: NextRequest) => {
  const newHeaders = new Headers(request.headers);
  newHeaders.set('x-nemo-header', 'hello world');
  console.log('inside global middleware')
  return NextResponse.next({
    request: {
      headers: newHeaders,
    },
  });
};

const middlewares: MiddlewareConfig = {
      '/': [
        async (_request) => {
          console.log('There is NEMO');
        },
      ],
    };

const globalMiddlewares: GlobalMiddlewareConfig = {
      before: [addHeaderMiddleware]
    }


export const proxy = createNEMO(middlewares, globalMiddlewares);

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
