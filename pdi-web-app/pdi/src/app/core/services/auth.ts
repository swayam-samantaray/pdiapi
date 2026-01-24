import { Injectable } from "@angular/core";

@Injectable({ providedIn: 'root' })
export class AuthService {

  login(payload: any) {
    // API call will be added later
    console.log('Login payload:', payload);
  }

}
