import { Component, signal, inject } from '@angular/core';
import {RouterLink, Router} from '@angular/router';
import { CommonModule } from '@angular/common';

import { ProfileCard } from '../cards/profile/profile';
import { AppIcon, AppIcons, Icon } from '../icon/icon';

export interface NavbarItem {
  icon: AppIcon
  link: string
  label: string
  active: boolean
}

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, CommonModule, ProfileCard, Icon],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {
  private router = inject(Router);

  menu = signal<Array<NavbarItem>>([
    {
      icon: AppIcons.user,
      link: '/',
      label: 'About Me',
      active: true
    },
    {
      icon: AppIcons.laptopCode,
      link: '/portifolio',
      label: 'Portifolio',
      active: false
    }
  ])

  navgate(link: string) {
    this.menu.update(menu => menu.map(item => {
      item.active = item.link == link

      return item
    }))

    this.router.navigate([link])
  }
}
