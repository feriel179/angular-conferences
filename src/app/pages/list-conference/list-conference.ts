
import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Conference } from '../../models/conference';
import { ConferenceService } from '../../services/conference';

@Component({
  selector: 'app-list-conference',
  imports: [RouterLink],
  templateUrl: './list-conference.html',
  styleUrl: './list-conference.css'
})
export class ListConference implements OnInit {

  listConferences: Conference[] = [];

  constructor(
    private conferenceService: ConferenceService
  ) {}

  ngOnInit(): void {
    this.listConferences =
      this.conferenceService.getConferences();
  }
}
