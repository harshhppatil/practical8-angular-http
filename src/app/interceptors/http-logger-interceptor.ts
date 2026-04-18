// Intercepts every outgoing HTTP request.
// Adds a custom header and logs method, URL, and response time.
// In production this is where Authorization: Bearer <token> goes.
import { Injectable }                        from '@angular/core';
import { HttpInterceptor, HttpRequest,
         HttpHandler, HttpEvent }             from '@angular/common/http';
import { Observable }                         from 'rxjs';
import { tap, finalize }                      from 'rxjs/operators';

@Injectable()
export class HttpLoggerInterceptor implements HttpInterceptor {

  intercept(req: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    const started = Date.now();

    // Clone the request — HttpRequest is immutable
    const modifiedReq = req.clone({
      setHeaders: {
        'X-App-Name':    'AWT-Practical8',
        'X-Request-Time': new Date().toISOString(),
      },
    });

    console.log(`[HTTP] --> ${req.method} ${req.url}`);

    return next.handle(modifiedReq).pipe(
      tap(() => {}),
      finalize(() => {
        const elapsed = Date.now() - started;
        console.log(`[HTTP] <-- ${req.method} ${req.url} (${elapsed}ms)`);
      }),
    );
  }
}

