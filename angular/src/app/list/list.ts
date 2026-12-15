import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-list',
  styleUrl: './list.css',
  templateUrl: './list.html',
})
export class List {
  // Pole powiązane z polem tekstowym formularza
  tekst: string = '';

  // Tablica przechowująca dodane elementy
  elementy: string[] = [];

  // Metoda dodająca tekst do listy
  dodaj(): void {
    if (this.tekst.trim() !== '') {
      this.elementy.push(this.tekst.trim());
      this.tekst = ''; // Wyczyszczenie pola po dodaniu
    }
  }

  // Metoda usuwająca element na podstawie jego indeksu w tablicy
  usun(indeks: number): void {
    this.elementy.splice(indeks, 1);
  }
}
