import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { ResultsService } from '../services/results-service';

@Component({
  selector: 'app-results',
  imports: [RouterModule],
  templateUrl: './results.html',
  styleUrl: './results.scss',
})
export class Results {

  totalScore: number = 0;
  resultStatus: string = "" 
  col:string="";
   constructor(public router: Router, public totalService: ResultsService ) {
    
  }
  ngOnInit():void{
this.totalScore = this.totalService.countNumber();
if (this.totalScore > 2) {
  this.resultStatus = "Passed!";
  this.col = "Green";
}else{
  this.resultStatus = "Failed!";
  this.col = "Red";
}


  }
  startAssignment(){
    this.totalService.resetCount();
 this.router.navigate(["/"]);
  }
}
