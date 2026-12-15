import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatListModule } from '@angular/material/list';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Weather, WeatherData } from '../weather';

@Component({
  selector: 'app-locations',
  imports: [RouterLink, MatListModule, MatButtonModule, MatIconModule],
  templateUrl: './locations.html',
  styleUrl: './locations.css',
})
export class Locations implements OnInit {
  private weatherService = inject(Weather);
  locations: WeatherData[] = [];

  ngOnInit(): void {
    this.locations = this.weatherService.getLocations();
  }
}
