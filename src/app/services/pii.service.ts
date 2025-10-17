import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { Person, PersonStats } from '../models/person.model';

@Injectable({
  providedIn: 'root'
})
export class PiiService {
  private personsSignal = signal<Person[]>([]);
  persons = this.personsSignal.asReadonly();

  constructor(private http: HttpClient) {}

  loadPersons(): Observable<Person[]> {
    return this.http.get<Person[]>('/piis.json').pipe(
      tap(persons => this.personsSignal.set(persons))
    );
  }

  getPersonById(id: number): Person | undefined {
    return this.personsSignal().find(p => p.id === id);
  }

  getPiiTypes(person: Person): string[] {
    return Object.keys(person.pii).filter(key => person.pii[key].length > 0);
  }

  getDataSourcesCount(person: Person): number {
    return person.dataSources.documents.length +
           person.dataSources.databases.length +
           person.dataSources.emails.length +
           person.dataSources.chats.length;
  }

  calculateStats(persons: Person[]): PersonStats {
    const totalPersons = persons.length;
    const totalPiiItems = persons.reduce((sum, p) => {
      return sum + Object.values(p.pii).reduce((piiSum, items) => piiSum + items.length, 0);
    }, 0);
    const totalDataSources = persons.reduce((sum, p) => sum + this.getDataSourcesCount(p), 0);
    const avgDataSourcesPerPerson = totalPersons > 0 ? totalDataSources / totalPersons : 0;

    return {
      totalPersons,
      totalPiiItems,
      avgDataSourcesPerPerson
    };
  }
}
