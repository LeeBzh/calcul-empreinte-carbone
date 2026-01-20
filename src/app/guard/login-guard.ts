import {CanActivateFn, Router} from '@angular/router';
import {UserService} from '../service/user-service';
import {inject} from '@angular/core';

export const loginGuard: CanActivateFn = (route, state) => {

  const userService = inject(UserService)
  const router = inject(Router)

  if(userService.isLogged()){
    return true;
  }else{
    router.navigate(['/']);
    return false;
  }


};
