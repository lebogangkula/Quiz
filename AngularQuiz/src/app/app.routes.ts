import { Routes } from '@angular/router';
import { StartTest } from './start-test/start-test';
import { Questions } from './questions/questions';
import { Results } from './results/results';

export const routes: Routes = [
    
    {
        path: "start",
        component: StartTest
    },
    {
        path: "questions",
        component: Questions
    },
    {
        path: "results",
        component: Results
    },
    {
        path: "",
        component: StartTest,
        pathMatch:"full"
    },
    {
        path: "**",
        component: StartTest,
        pathMatch:"full"
    }
   
];
