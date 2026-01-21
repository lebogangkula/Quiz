import {  Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-start-test',
  imports: [RouterModule],
  templateUrl: './start-test.html',
  styleUrl: './start-test.scss',
})
export class StartTest {

  /**
   *
   */
  constructor(public router: Router) {
    
  }
  ngOnInit():void{

  }
  startAssignment(){
 this.router.navigate(["/questions"]);
  }
}
