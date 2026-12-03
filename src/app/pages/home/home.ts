
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Conference } from '../../models/conference';
import { ConferenceService } from '../../services/conference';
import { OrganizerList } from '../../components/organizer-list/organizer-list';
import { ListConference } from '../list-conference/list-conference';

@Component({
  selector: 'app-home',
  imports: [
    CommonModule,
    FormsModule,
    OrganizerList,
    ListConference
  ],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit {

  title: string = '';
  listConferences: Conference[] = [];
  searchTitle: string = '';

  constructor(
    private conferenceService: ConferenceService
  ) {}

  ngOnInit(): void {

    this.title = 'Home 4DAS 9';

    this.listConferences =
      this.conferenceService.getConferences();

    console.log('Home initialisé');

    // Afficher chaque conférence séparément
    this.listConferences.forEach((conference) => {
      console.log('Conférence :', conference);
    });
  }

  participate(conference: Conference): void {

    this.conferenceService.participate(conference);

    console.log(
      'Participation mise à jour :',
      conference.title,
      conference.nbr_Participation
    );
  }
}
