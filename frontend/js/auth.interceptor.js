import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler } from '@angular/common/http';

@Injectable()
export class AuthInterceptor HttpInterceptor {
  
  intercept(req: HttpRequest<any> next HttpHandler) {

    const token = localStorage.getItem('token');

    if (token) {
      const reqClone = req.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`
        }
      });
      return next.handle(reqClone);
    }

    return next.handle(req);
  }
}
