import { Component,OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ToolsSercice } from '../../servises/tools-sercice';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-room-list',
  imports: [RouterModule],
  templateUrl: './room-list.html',
  styleUrl: './room-list.css',
})
export class RoomList implements OnInit {
  public hotelRooms: any[] = [];

  constructor(
    private route: ActivatedRoute,
    public toolsService: ToolsSercice
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.toolsService.getHotelRooms(id).subscribe((data: any) => {
        this.hotelRooms = data.rooms;
      });
    }
  }
}
