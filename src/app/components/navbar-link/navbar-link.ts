import { Component, Input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

export interface NavbarLinkItem {
  label: string;
  link?: string;
}

@Component({
  selector: 'app-navbar-link',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar-link.html',
  styles: [':host { display: contents; }'],
})
export class NavbarLink {
  @Input() links: NavbarLinkItem[] = [];
}
