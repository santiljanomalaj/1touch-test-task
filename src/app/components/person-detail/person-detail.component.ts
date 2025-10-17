import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { PiiService } from '../../services/pii.service';
import { Person } from '../../models/person.model';

@Component({
  selector: 'app-person-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './person-detail.component.html',
  styleUrl: './person-detail.component.scss'
})
export class PersonDetailComponent implements OnInit {
  person = signal<Person | undefined>(undefined);

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    public piiService: PiiService
  ) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      const id = Number(params['id']);
      const foundPerson = this.piiService.getPersonById(id);
      
      if (foundPerson) {
        this.person.set(foundPerson);
      } else {
        if (this.piiService.persons().length === 0) {
          this.piiService.loadPersons().subscribe(() => {
            const loadedPerson = this.piiService.getPersonById(id);
            if (loadedPerson) {
              this.person.set(loadedPerson);
            } else {
              this.router.navigate(['/']);
            }
          });
        } else {
          this.router.navigate(['/']);
        }
      }
    });
  }

  getPiiEntries(): Array<{ type: string; values: string[] }> {
    const p = this.person();
    if (!p) return [];
    
    return Object.entries(p.pii)
      .filter(([_, values]) => values.length > 0)
      .map(([type, values]) => ({ type, values }));
  }

  formatPiiType(type: string): string {
    return type.split('_').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
  }

  getDataSourcesArray(): Array<{ category: string; items: string[] }> {
    const p = this.person();
    if (!p) return [];
    
    return [
      { category: 'Documents', items: p.dataSources.documents },
      { category: 'Databases', items: p.dataSources.databases },
      { category: 'Emails', items: p.dataSources.emails },
      { category: 'Chats', items: p.dataSources.chats }
    ].filter(ds => ds.items.length > 0);
  }
}
