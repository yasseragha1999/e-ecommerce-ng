import { Component } from '@angular/core';
import {UserNav} from '../../components/user-nav/user-nav';
import {UserFooter} from '../../components/user-footer/user-footer';
import {Home} from '../../pages/home/home';

@Component({
  selector: 'app-user-layout',
  imports: [
    UserNav,
    UserFooter,
    Home
  ],
  templateUrl: './user-layout.html',
  styleUrl: './user-layout.scss',
})
export class UserLayout {

}
