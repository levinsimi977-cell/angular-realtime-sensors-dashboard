import { Component, input, output, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Sensor } from '../../../../core/services/sensor';

@Component({
  selector: 'app-sensor-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './sensor-card.component.html',
  styleUrl: './sensor-card.component.css',
  // חובה לארכיטקטורת ביצועים גבוהה: בדיקת שינויים רק כשהאינפוט משתנה!
  changeDetection: ChangeDetectionStrategy.OnPush 
})
export class SensorCardComponent {
  // Signal Input - חובה באנגולר מודרנית
  sensor = input.required<Sensor>();
  
  // הגדרת אירוע שיוצא החוצה לרכיב האב
  cardClick = output<string>(); 

  onCardClick(): void {
    this.cardClick.emit(this.sensor().id);
  }
}
