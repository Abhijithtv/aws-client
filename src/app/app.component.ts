import { Component } from '@angular/core';
import { NavigationExtras, Router } from '@angular/router';
import { routes } from 'src/misc/routes';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'aws-client';

  constructor(private router: Router){

  }

  goto(action: string){
    this.router.navigate([action], { state: { exampleData: 123, date: Date.now() } });
  }
}
