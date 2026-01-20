import { Component } from '@angular/core';
import {Router} from '@angular/router';
import {UserService} from '../service/user-service';

@Component({
  selector: 'app-home',
  imports: [
  ],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

  constructor(private router: Router, private userService: UserService) {
  }

  goToSummary() {
        this.router.navigate(['/summary']);
  }

  login(): void {
    this.userService.login('Lucie')
    this.goToSummary()
  }
}
