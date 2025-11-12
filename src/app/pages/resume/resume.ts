import { Component } from '@angular/core';

import { AppIcon, AppIcons, Icon } from '../../components/icon/icon';
import { PublicationExperienceItem, WorkExperience, WorkExperienceItem } from '../../components/work-experience/work-experience';

@Component({
  selector: 'app-resume',
  imports: [Icon, WorkExperience],
  templateUrl: './resume.html',
  styleUrl: './resume.scss',
})
export class Resume {
  email: AppIcon = AppIcons.mail;
  github: AppIcon = AppIcons.Github;
  linkedin: AppIcon = AppIcons.Linkedin;
  locale: AppIcon = AppIcons.location;

  workExperiences: Array<WorkExperienceItem> = [
    {
      company: 'Gauge',
      position: 'Senior Software Engineer',
      period: {
        start: 'Jan 2022'
      },
      description: `
      Designed microservice‑based systems and multi‑front applications using Angular, NestJS, and GCP Cloud Run.
      Led modernization of enterprise‑scale e‑commerce for Movida, microfrontends to improve scalability and Implemented Pub/Sub‑driven architecture,
      improving asynchronous communication across distributed components.
      Mentored developers in clean code, best practices, and system security reviews.
      Led a squad of specialists in Adobe Experience Manager (AEM) to develop features for Apex Brazil and Viasat (U.S.) customers
      and other responsibilities including meeting interviews with Adobe support (For solve issues) and Viasat stakeholders (For improving features).`,
      tools: ['Angular', 'NestJS', 'GCP', 'Microservices', 'Microfrontends', 'Pub/Sub', 'N8N', 'Azure', 'Adobe Experience Manager (AEM)']
    },
    {
      company: 'Universidade Católica Dom Bosco (UCDB)',
      position: 'Professor',
      period: {
        start: 'Mar 2023',
        end: 'Jul 2024'
      },
      description: `
      I taught undergraduate courses covering DDD, design patterns, SOLID principles, and Clean Code.
      Guided students through full software lifecycle projects. `,
      tools: ['Typescirpt', 'Express.js', 'Scrum']
    },
    {
      company: 'TecProjet Engenharia',
      position: 'Embedded Systems Engineer (Volunteer)',
      period: {
        start: 'Jul 2021',
        end: 'Jul 2022'
      },
      description: `
      Developed the firmware for a bionic prosthetic hand, programming in C/C++ under FreeRTOS.
      Collaborated with hardware engineers to integrate signal processing and real‑time control systems. `,
      tools: ['C/C++', 'ESP32', 'FreeRTOS']
    },
    {
      company: 'GEOI2',
      position: 'Full‑Stack Developer',
      period: {
        start: 'May 2021',
        end: 'Jan 2022'
      },
      description: `
      Migrated legacy management systems for public institutions using Spring Boot and Angular.
      Automated deployment pipelines with GitLab CI, improving workflow efficiency. `,
      tools: ['Angular', 'Spring Boot', 'GitLab CI']
    },
    {
      company: 'Before',
      position: 'Full‑Stack Developer',
      period: {
        start: 'Sep 2019',
        end: 'May 2021'
      },
      description: `
      Developed ERP systems using PHP (Laravel) and Vue.js, optimizing database interactions and user experience.
      Led technical support tasks and assisted internal teams in API integration. `,
      tools: ['PHP', 'Laravel', 'Vue']
    }
  ]

  publications: Array<PublicationExperienceItem> = [
    {
      title: 'Accounting for Carbon Credits Applied to Solar Energy',
      publisher: 'Sustentare & Wipis',
      year: '2023',
      description: `
      This study addresses the integration of carbon credit accounting into solar energy as a strategy to promote energy sustainability and mitigate climate change.
      The research problem lies in the need to find effective solutions to reduce carbon emissions from energy generation.
      The main objective of this work is to analyze how the application of carbon credits to solar energy can contribute to this reduction in emissions.
      `,
      link: 'https://www.even3.com.br/anais/sustentare-wipis-2023-311985/751312/'
    },
    {
      title: 'Study on energy measurements in medium voltage distribution networks',
      publisher: 'cobicet',
      year: '2023',
      description: `
      Medium-voltage electrical energy measurement is an important process for ensuring the quality and efficiency of electrical energy distribution.
      To perform these measurements, it is necessary to consider several factors, such as the choice of appropriate equipment,
      planning and measurement procedures, safety precautions, and minimizing interference. Through literature reviews,
      it was concluded that with proper care, it is possible to obtain accurate and reliable measurements.
      `,
      link: 'https://www.even3.com.br/anais/cobicet2023/634152-estudo-sobre-medicoes-de-energia-em-redes-de-distribuicao-de-media-tensao/'
    },
    {
      title: 'Smart Grid prototype for electrical network management based on Smart Meters',
      publisher: 'Non published',
      year: '2016',
      description: `
      This paper describes a system to manage and
      supervise Smart Meters on a Smart Grid. It first shows a brief
      introduction on Smart Grids and the electrical system in Brazil
      and their institutions, and then describes the prototype
      implemented, composed of software, hardware and
      communication infrastructure`,
      link: 'https://1drv.ms/b/c/9d5d4dad64ab459b/EZL_3vfQUk5OqYDLZOVTsTwB2DIfPfBxr4bXxz7M8sF1AQ?e=LKaNlR'
    },
  ]
}
