import { Component } from '@angular/core';
import { ToolsSercice } from '../../servises/tools-sercice';
import { Router } from '@angular/router';

@Component({
  selector: 'app-main',
  imports: [],
  templateUrl: './main.html',
  styleUrl: './main.css',
})
export class Main {
  public allHotels: any;

  constructor(
    public toolsService: ToolsSercice,
    private router: Router,
  ) {
    this.allHotelsData();
  }

  allHotelsData() {
    this.toolsService.getAllHotels().subscribe((data: any) => (this.allHotels = data));
  }

  goToRooms(id: any) {
    this.router.navigate(['/rooms', id]);
  }
}
