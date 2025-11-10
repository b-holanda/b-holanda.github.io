import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AppIcon, Icon } from '../icon/icon';

export interface SocialListItem {
  icon: AppIcon
  link: string
}

@Component({
  selector: 'app-social-list',
  imports: [CommonModule, Icon],
  templateUrl: './social-list.html',
  styleUrl: './social-list.scss',
})
export class SocialList {
  @Input({ required: true }) items: Array<SocialListItem> = []
}
