import { Component } from '@angular/core';
import { of } from 'rxjs';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  
  ngOnInit(){
    const observable$= of(1,2,3,4,5);

    const subscription = observable$.subscribe({
      next:value =>{
        console.log("Received:",value);
      },
      error:err =>{
        console.log("Error:",err);
      },
      complete:() =>{
        console.log("Completed!");
      }
    })
  }
}
