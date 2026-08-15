import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { WeatherService } from './services/weather.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    FormsModule,
    CommonModule
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  city = '';
  weather: any = null;
  errorMessage = '';
  loading = false;

  constructor(private weatherService: WeatherService) {}

  searchWeather(): void {

    if (!this.city.trim()) {
      this.errorMessage = 'Please enter a city name.';
      this.weather = null;
      return;
    }

    this.loading = true;
    this.errorMessage = '';
    this.weather = null;

    console.log('Searching city:', this.city);

    this.weatherService.getWeather(this.city.trim())
      .subscribe({

        next: (data: any) => {

          console.log('Weather API response:', data);

          this.weather = data;
          this.loading = false;

        },

        error: (error: any) => {

          console.error('Weather API error:', error);

          this.loading = false;
          this.weather = null;

          if (error.status === 401) {
            this.errorMessage =
              'Invalid OpenWeather API key.';
          }
          else if (error.status === 404) {
            this.errorMessage =
              'City not found. Please check the city name.';
          }
          else {
            this.errorMessage =
              'Unable to get weather data. Please try again.';
          }

        }

      });
  }
}