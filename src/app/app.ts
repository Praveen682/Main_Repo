import { Component, signal } from '@angular/core';
import { DataService } from './data-service';
// import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  public dataservice;
  constructor(dataservice:DataService){
    this.dataservice = dataservice;
  }
}
