import { Component } from '@angular/core';

import { SocialList, SocialListItem } from '../../social-list/social-list';
import { AppIcons } from '../../icon/icon';

@Component({
  selector: 'app-profile-card',
  imports: [SocialList],
  templateUrl: './profile.html',
  styleUrl: './profile.scss',
})
export class ProfileCard {
  social: Array<SocialListItem> = [
    {
      icon: AppIcons.Github,
      link: 'https://github.com/b-holanda'
    },
    {
      icon: AppIcons.Linkedin,
      link: 'https://www.linkedin.com/in/bruno-r-holanda/'
    }
  ]
}
