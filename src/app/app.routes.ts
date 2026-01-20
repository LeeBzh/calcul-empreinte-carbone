import { Routes } from '@angular/router';
import {CarbonFootprint} from './carbon-footprint/carbon-footprint';
import {Home} from './home/home';
import {Profile} from './profile/profile';
import {loginGuard} from './guard/login-guard';

export const routes: Routes = [
  {path: '', component : Home },
  {path: 'summary', component : CarbonFootprint, canActivate : [loginGuard]},
  {path: 'profile/:username', component : Profile, canActivate : [loginGuard]},
  {path: '**', component : Home},
];
