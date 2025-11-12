import { Component, Input } from '@angular/core';

export interface WorkExperienceItem {
  company: string
  position: string
  period: {
    start: string
    end?: string
  }
  description: string
  tools?: string[]
}

export interface PublicationExperienceItem {
  title: string
  publisher: string
  year: string
  description: string
  link?: string
}

@Component({
  selector: 'app-work-experience',
  imports: [],
  templateUrl: './work-experience.html',
  styleUrl: './work-experience.scss',
})
export class WorkExperience {
  @Input() experience?: WorkExperienceItem

  @Input() publication?: PublicationExperienceItem
}
