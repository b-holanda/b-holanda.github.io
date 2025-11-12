import { Component, Input } from '@angular/core';
import { FontAwesomeModule, IconDefinition } from '@fortawesome/angular-fontawesome';
import {
  faGithub,
  faLinkedin
} from '@fortawesome/free-brands-svg-icons';
import {
  faUser,
  faLaptopCode,
  faArrowCircleRight,
  faFileAlt,
  faEnvelopeOpenText,
  faMapPin
} from '@fortawesome/free-solid-svg-icons'

export const AppIcons = (() => {
  const icons = {
    Github: faGithub,
    Linkedin: faLinkedin,
    user: faUser,
    laptopCode: faLaptopCode,
    arrayCircleRifht: faArrowCircleRight,
    file: faFileAlt,
    mail: faEnvelopeOpenText,
    location: faMapPin
  }

  Object.freeze(icons)

  return icons
})()

export type AppIcon = IconDefinition
export type AppIconSize = 'sm' | 'xl' | '1x'

@Component({
  selector: 'app-icon',
  imports: [FontAwesomeModule],
  templateUrl: './icon.html',
  styleUrl: './icon.scss',
})
export class Icon {
  @Input({ required: true }) name: AppIcon = AppIcons.Github
  @Input() size: AppIconSize = 'sm'
}
