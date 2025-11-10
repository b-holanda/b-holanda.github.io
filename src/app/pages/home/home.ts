import { Component } from '@angular/core';

import { Button } from "../../components/form/button/button";
import { AppIcon, AppIcons } from '../../components/icon/icon';
import { Radar, RadarConfiguration } from '../../components/charts/radar/radar';

@Component({
  selector: 'app-home',
  imports: [Button, Radar],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  resumeIcon: AppIcon = AppIcons.file
  contactIcon: AppIcon = AppIcons.arrayCircleRifht

  expertiseChart: RadarConfiguration = {
    title: 'Areas of Expertise',
    data: [ 60, 95, 30, 40 ],
    labels: ['AI', 'Web', 'Mobile', 'Cloud'],
    backgroundColor: 'rgba(0, 255, 136, 0.6)',
    borderColor: 'rgba(1, 192, 119, 0.6)'
  }

  languagesChart: RadarConfiguration = {
    title: 'Programming Languages Proficiency',
    data: [ 95, 75, 95, 70, 40, 95, 50 ],
    labels: ['Typescript', 'Python', 'PHP', 'Java', 'C#', 'Javascript', 'C'],
    backgroundColor: 'rgba(252, 89, 25, 0.64)',
    borderColor: 'rgba(202, 72, 21, 0.64)'
  }

  talklanguagesChart: RadarConfiguration = {
    title: 'Languages Proficiency (CEFR)',
    data: [ 95, 70, 40 ],
    labels: ['Brazilian portuguese (Native)', 'English (B2)', 'Spanish (A1)'],
    backgroundColor: 'rgba(25, 104, 252, 0.64)',
    borderColor: 'rgba(18, 72, 172, 0.64)'
  }

  frameworksChart: RadarConfiguration = {
    title: 'Frameworks Proficiency',
    data: [ 95, 80, 80, 60, 50, 95, 80, 60, 95 ],
    labels: ['Express.js', 'Nest.js', 'Angular', 'Django', 'Flask', 'Laravel', 'Spring', 'React', 'Vue.js' ],
    backgroundColor: 'rgba(0, 255, 136, 0.6)',
    borderColor: 'rgba(1, 192, 119, 0.6)'
  }

  aiChart: RadarConfiguration = {
    title: 'Ai tecniques Proficiency',
    data: [ 40, 60, 20 ],
    labels: ['Classification', 'Regression', 'Clustering' ],
    backgroundColor: 'rgba(252, 89, 25, 0.64)',
    borderColor: 'rgba(202, 72, 21, 0.64)'
  }

  aiGenerativeChart: RadarConfiguration = {
    title: 'Generative Ai Models and Hubs Proficiency',
    data: [ 60, 95, 20, 40, 60 ],
    labels: ['GPT', 'Gemini', 'Deepseek', 'Bedrock', 'Sagemaker' ],
    backgroundColor: 'rgba(25, 104, 252, 0.64)',
    borderColor: 'rgba(18, 72, 172, 0.64)'
  }
}
