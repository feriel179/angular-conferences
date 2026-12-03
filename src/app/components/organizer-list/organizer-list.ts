
import { Component, OnInit } from '@angular/core';
import { Organizer } from '../../models/organizers';
import { ConferenceService } from '../../services/conference';

@Component({
  selector: 'app-organizer-list',
  imports: [],
  templateUrl: './organizer-list.html',
  styleUrl: './organizer-list.css'
})
export class OrganizerList implements OnInit {

  organizers: Organizer[] = [];

  constructor(private conferenceService: ConferenceService) {}

  ngOnInit(): void {
    this.organizers =
      this.conferenceService.getOrganizers();
  }
}
