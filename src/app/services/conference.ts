
import { Injectable } from '@angular/core';
import { Conference } from '../models/conference';
import { Organizer } from '../models/organizers';

@Injectable({
  providedIn: 'root'
})
export class ConferenceService {

  private organizers: Organizer[] = [
    {
      id: 1,
      name: 'Fériel Souissi',
      email: 'feriel@example.com',
      picture: 'https://i.pravatar.cc/300?img=47',
      university: 'ESPRIT - Étudiante'
    },
    {
      id: 2,
      name: 'Étudiant 2',
      email: 'etudiant2@example.com',
      picture: 'https://i.pravatar.cc/300?img=12',
      university: 'ESPRIT - Étudiant'
    },
    {
      id: 3,
      name: 'Étudiant 3',
      email: 'etudiant3@example.com',
      picture: 'https://i.pravatar.cc/300?img=44',
      university: 'ESPRIT - Étudiant'
    }
  ];

  private conferences: Conference[] = [
    {
      id: 1,
      title: 'Angular Conference',
      description: 'Angular Conference Developer',
      address: 'ESPRIT-Tunisia',
      nbr_Max: 50,
      nbr_Participation: 48,
      date: '10-12-2026',
      picture: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600',
      organizers: [this.organizers[0], this.organizers[1]]
    },
    {
      id: 2,
      title: 'Angular React',
      description: 'Conférence Angular et React',
      address: 'ESPRIT-Tunisia',
      nbr_Max: 50,
      nbr_Participation: 50,
      date: '10-11-2026',
      picture: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600',
      organizers: [this.organizers[2]]
    },
    {
      id: 3,
      title: 'Cloud Computing',
      description: 'Conférence Cloud et DevOps',
      address: 'ESPRIT-Tunisia',
      nbr_Max: 100,
      nbr_Participation: 20,
      date: '15-12-2026',
      picture: 'https://images.unsplash.com/photo-1559223607-a43c990c692c?w=600',
      organizers: []
    }
  ];

  constructor() {}

  getConferences(): Conference[] {
    return this.conferences;
  }

  getConferenceById(id: number): Conference | undefined {
    return this.conferences.find(
      conference => conference.id === id
    );
  }

  getOrganizers(): Organizer[] {
    return this.organizers;
  }

  participate(conference: Conference): void {
    if (conference.nbr_Participation < conference.nbr_Max) {
      conference.nbr_Participation++;
    }
  }
}
