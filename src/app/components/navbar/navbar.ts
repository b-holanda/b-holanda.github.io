import { Component, signal, inject } from '@angular/core';
import {RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

import { ProfileCard } from '../cards/profile/profile';
import { AppIcon, AppIcons, Icon } from '../icon/icon';

export interface NavbarItem {
  icon: AppIcon
  link: string
  label: string
}

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, CommonModule, ProfileCard, Icon, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {
  menu = signal<Array<NavbarItem>>([
    {
      icon: AppIcons.user,
      link: '',
      label: 'About Me'
    },
    {
      icon: AppIcons.file,
      link: '/resume',
      label: 'Resume'
    }
  ])
}
