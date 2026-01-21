import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ResultsService {

    
    count:number = 0;
    finalresults: number = 0;
   totalScore(correctAnswers: string,currentRow: number) : void
   {
    
    if (currentRow == 0 && correctAnswers == "All of the above") {
      this.count+=1;
      
    } else if (currentRow == 1 && correctAnswers == "ng new project-name") {
      this.count+=1;
    }
    else if (currentRow == 2 && correctAnswers == "To define how Angular detects and updates the DOM when data changes") {
      this.count+=1;
    }
    else if (currentRow == 3 && correctAnswers == "Services") {
      this.count+=1; 
    }
    else if (currentRow == 4 && correctAnswers == "Faster initial page load and better SEO") {
      this.count+=1;
    }
  }
    

   
   countNumber(): number{

    return this.count;
   }
   resetCount(): Number{
    this.count = 0;
    return 0;
   }
}
