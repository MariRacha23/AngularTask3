import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class ToolsSercice {
  constructor(public http: HttpClient) {}

  getAllHotels(){
    return this.http.get("https://hotelbooking.stepprojects.ge/api/Hotels/GetAll")
  }

  getHotelRooms(id: any){
    return this.http.get(`https://hotelbooking.stepprojects.ge/api/Hotels/GetHotel/${id}`)
  }
}
