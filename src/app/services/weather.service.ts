import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class WeatherService {

  private apiKey = 'f153114cb8e14f772f314590f4bcdd13';

  private apiUrl =
    'https://api.openweathermap.org/data/2.5/weather';

  constructor(private http: HttpClient) {}

  getWeather(city: string): Observable<any> {

    return this.http.get(
      `${this.apiUrl}?q=${encodeURIComponent(city)}&appid=${this.apiKey}&units=metric`
    );

  }
}