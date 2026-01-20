import {Component, input} from '@angular/core';
import {Router, RouterLink, RouterLinkActive} from '@angular/router';
import {UserService} from '../service/user-service';

@Component({
  selector: 'app-nav',
  imports: [
    RouterLink,
    RouterLinkActive
  ],
  templateUrl: './nav.html',
  styleUrl: './nav.css',
})
export class Nav {
  public username = input<string>("")

  constructor(private userService : UserService, private router: Router) {
  }

  logout() {
    this.userService.logout()
    this.router.navigate([''])
  }
}
