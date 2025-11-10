import { Component, computed, Input, signal } from '@angular/core';
import { RouterLink } from "@angular/router";

import { AppIcon, Icon } from '../../icon/icon';

export type AppButtonType = 'primary' | 'secondary'

@Component({
  selector: 'app-button',
  imports: [Icon, RouterLink],
  templateUrl: './button.html',
  styleUrl: './button.scss',
})
export class Button {
  @Input({ required: true }) text: string = ''
  @Input({ required: true }) link: string = '/'
  @Input({ required:true }) type: AppButtonType = 'primary'
  @Input() icon?: AppIcon
}
