import { Component, OnInit, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { PiiService } from '../../services/pii.service';
import { Person } from '../../models/person.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {
  searchTerm = signal('');
  selectedPiiTypes = signal<string[]>([]);
  allPersons = signal<Person[]>([]);
  
  availablePiiTypes = computed(() => {
    const typesSet = new Set<string>();
    this.allPersons().forEach(person => {
      Object.keys(person.pii).forEach(type => {
        if (person.pii[type].length > 0) {
          typesSet.add(type);
        }
      });
    });
    return Array.from(typesSet).sort();
  });

  filteredPersons = computed(() => {
    let persons = this.allPersons();
    
    const search = this.searchTerm().toLowerCase();
    if (search) {
      persons = persons.filter(p => p.name.toLowerCase().includes(search));
    }
    
    const selectedTypes = this.selectedPiiTypes();
    if (selectedTypes.length > 0) {
      persons = persons.filter(p => {
        const personPiiTypes = this.piiService.getPiiTypes(p);
        return selectedTypes.every(type => personPiiTypes.includes(type));
      });
    }
    
    return persons;
  });

  stats = computed(() => {
    return this.piiService.calculateStats(this.filteredPersons());
  });

  constructor(public piiService: PiiService) {}

  ngOnInit() {
    this.piiService.loadPersons().subscribe(persons => {
      this.allPersons.set(persons);
    });
  }

  onSearchChange(value: string) {
    this.searchTerm.set(value);
  }

  togglePiiType(type: string) {
    const current = this.selectedPiiTypes();
    if (current.includes(type)) {
      this.selectedPiiTypes.set(current.filter(t => t !== type));
    } else {
      this.selectedPiiTypes.set([...current, type]);
    }
  }

  isPiiTypeSelected(type: string): boolean {
    return this.selectedPiiTypes().includes(type);
  }

  clearFilters() {
    this.searchTerm.set('');
    this.selectedPiiTypes.set([]);
  }

  formatPiiType(type: string): string {
    return type.split('_').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
  }
}
