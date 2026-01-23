import { Component } from '@angular/core';
import {Router} from '@angular/router';
import {UserService} from '../service/user-service';
import {FormControl, FormGroup, FormsModule, Validators} from '@angular/forms';

@Component({
  selector: 'app-home',
  imports: [
    FormsModule
  ],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

  // public form: FormGroup;
  public username : string = '';
  public password : string = '';
  public usernameError: string = '';
  public passwordError: string = '';
  public submitted: boolean = false;

  constructor(private router: Router, private userService: UserService) {

    // this.form = new FormGroup(
    //   {
        // username: new FormControl(null, [Validators.pattern(/^[a-z0-9]{3,}$/i), Validators.required]),
        // password: new FormControl(null, [Validators.pattern(/^[a-z0-9]{6,}$/i), Validators.required]),
      // })
  }

  goToSummary() {
        this.router.navigate(['/summary']);
  }

  login(): void {
    this.userService.login('Lucie')
    this.goToSummary()
  }

  checkUsername(): void {
    if (this.username?.trim().length == 0) {
      console.log('Username is required');
    }
    else if (this.username!.trim().length < 3) {
      console.log('Username must be at least 3 characters long');
    }
  }

  checkPassword(): void {
    if (this.password?.trim().length == 0) {
      console.log('Password is required');
    }
    else if (this.password!.trim().length < 6) {
      console.log('Password must be at least 6 characters long');
    }
  }

  onSubmit(): void {
    this.submitted = true;
    this.usernameError = '';
    this.passwordError = '';

    if (!this.username || this.username.trim().length === 0) {
      this.usernameError = 'Le nom d\'utilisateur est requis';
    } else if (this.username.trim().length < 3) {
      this.usernameError = 'Le nom d\'utilisateur doit contenir au moins 3 caractères';
    }

    if (!this.password || this.password.trim().length === 0) {
      this.passwordError = 'Le mot de passe est requis';
    } else if (this.password.trim().length < 6) {
      this.passwordError = 'Le mot de passe doit contenir au moins 6 caractères';
    }

    if (this.usernameError || this.passwordError) {
      return;
    }

    this.userService.login(this.username);
    this.router.navigate(['/summary']);
  }
}
