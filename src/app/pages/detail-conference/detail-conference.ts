
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { Conference } from '../../models/conference';
import { ConferenceService } from '../../services/conference';

@Component({
  selector: 'app-detail-conference',
  imports: [RouterLink],
  templateUrl: './detail-conference.html',
  styleUrl: './detail-conference.css'
})
export class DetailConference implements OnInit {

  conference: Conference | undefined;

  constructor(
    private route: ActivatedRoute,
    private conferenceService: ConferenceService
  ) {}

  ngOnInit(): void {
    const id = Number(
      this.route.snapshot.paramMap.get('id')
    );

    this.conference =
      this.conferenceService.getConferenceById(id);
  }

  participate(): void {
    if (this.conference) {
      this.conferenceService.participate(this.conference);
    }
  }
}
