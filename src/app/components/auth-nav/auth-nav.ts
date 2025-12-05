import {Component, OnInit} from '@angular/core';
import { MenuItem } from 'primeng/api';
import { BadgeModule } from 'primeng/badge';
import { AvatarModule } from 'primeng/avatar';
import { InputTextModule } from 'primeng/inputtext';
import { CommonModule } from '@angular/common';
import { Ripple } from 'primeng/ripple';
import {Menubar} from 'primeng/menubar';


@Component({
  selector: 'app-auth-nav',
  imports: [Menubar, BadgeModule, AvatarModule, InputTextModule, Ripple, CommonModule],
  templateUrl: './auth-nav.html',
  styleUrl: './auth-nav.scss',
})
export class AuthNav implements OnInit {
  items: MenuItem[] | undefined;

  ngOnInit() {
    this.items = [
      {
        label: 'Login',
        icon: 'pi pi-home',
      }, {
        label: 'Register',
        icon: 'pi pi-home',
      },
    ];
  }
}
