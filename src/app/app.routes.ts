import { Routes } from '@angular/router';
import { Main } from './components/main/main';
import { RoomList } from './components/room-list/room-list';


export const routes: Routes = [
   {
    path: '',
    component: Main
   },
   {
    path: 'rooms/:id',
    component: RoomList
   }
];
