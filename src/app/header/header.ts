import {Component} from '@angular/core';
import {UserService} from '../service/user-service';
import {Nav} from '../nav/nav';

@Component({
  selector: 'app-header',
  imports: [
    Nav
  ],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header  {
  public username : string;

  constructor(private userService: UserService) {
    this.username = this.userService.getUsername();
  }

}
