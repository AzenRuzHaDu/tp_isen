import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NavbarLink } from '../navbar-link/navbar-link';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive, NavbarLink],
  templateUrl: './navbar.html',
})
export class Navbar {
  navLinks = [
    { label: 'Home', link: '/' },
    { label: 'Episodes', link: '/episodes' },
    { label: 'Favorites' },
  ];
}
