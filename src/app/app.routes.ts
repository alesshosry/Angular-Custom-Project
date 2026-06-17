import { Routes } from '@angular/router';
import { SimpleOneComponent } from './app/simple-one/simple-one.component';
import { SimpleTwoComponent } from './app/simple-two/simple-two.component';

export const routes: Routes = [
    { path: '', redirectTo: 'one', pathMatch: 'full' },
    { path: 'one', component: SimpleOneComponent },
    { path: 'two', component: SimpleTwoComponent },
];