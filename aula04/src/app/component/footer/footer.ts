import { Component } from '@angular/core';
import { DateTime } from 'luxon';

@Component({
  imports: [],
  selector: 'app-footer',
  styleUrl: './footer.css',
  templateUrl: './footer.html',
})
export class Footer {
  localData: string;
  localDate2: DateTime<true> = DateTime.now();
  localDate3: typeof DateTime = DateTime;

  constructor() {
    this.localData = DateTime.now().toFormat('dd/MM/yyyy');
    console.log('localDate2', this.localDate2);
    console.log('localDate3', this.localDate3);
  }
}
