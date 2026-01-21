import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { ResultsService } from '../services/results-service';

@Component({
  selector: 'app-questions',
  imports: [RouterModule],
  templateUrl: './questions.html',
  styleUrl: './questions.scss',
})
export class Questions {
/**
 *
 */
quizNumber: number = 1;
currentIndex: number = 0;
correctAnswer: string = "";
question: string = "";
opt1: string = "";
opt2: string = "";
opt3: string = "";
opt4: string = "";
row: number = 0;
column: number = 0;
Quests: string[] = [
  "What is the purpose of Angular’s standalone components?",
  "Which command generates a new Angular project using the CLI?",
  "What is Angular’s Change Detection Strategy used for?",
  "Which Angular feature is best suited for dependency injection?",
  "In Angular SSR (Server-Side Rendering), what is the main benefit?"
];

answers: string[][] = [ 
  [ 
  "To remove the need for NgModules",
 "To simplify component declaration and bootstrap",
  "To improve lazy loading and modularity",
   "All of the above" 
], 
[
   "ng new project-name", 
  "ng generate project project-name", 
  "ng create project-name", 
  "npm init angular project-name" 
], 
[ 
  "To define how Angular detects and updates the DOM when data changes",
   "To configure routing between components", 
   "To manage dependency injection", 
   "To optimize server-side rendering (SSR)" 
  ],
   [ 
    "Services",
    "Directives",
    "Pipes", "Guards" 
  ], 
  [ 
  "Faster initial page load and better SEO", 
  "Easier debugging of components", 
  "Automatic code splitting", 
  "Simplified state management" 
] 
];
constructor(public router:Router, public totalService: ResultsService) {
}
ngOnInit():void{
 this.question = this.Quests[this.currentIndex];
 this.opt1 = this.answers[this.row][this.column];
 this.opt2 = this.answers[this.row][this.column + 1];
 this.opt3 = this.answers[this.row][this.column + 2];
 this.opt4 = this.answers[this.row][this.column + 3];
}
nextQuest(selVal: string){
  
  
if(this.quizNumber <= 4){
   this.totalService.totalScore(selVal,this.row);
  
  this.row += 1;
  this.currentIndex += 1;

  this.quizNumber += 1;
  this.question = selVal;
 this.opt1 = this.answers[this.row][this.column];
 this.opt2 = this.answers[this.row][this.column + 1];
 this.opt3 = this.answers[this.row][this.column + 2];
 this.opt4 = this.answers[this.row][this.column + 3];
}
else{
  this.totalService.totalScore(selVal,this.row);
  this.router.navigate(["/results"]);
}


}
}
