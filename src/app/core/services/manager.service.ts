import { Injectable } from '@angular/core';
import { STAFF } from '../../mock-data/staff';
import { Staff } from '../../models/staff.model';
import { of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ManagerService {

  constructor() { }

  private staffList: Staff[] =[...STAFF];

  getStaff(){
    return of(this.staffList);
  }

  addStaff(staff: Staff): void{
    this.staffList.push(staff);
  }

  updateStaff(updatedStaff: Staff):void{
    const index = this.staffList.findIndex(s=> s.id===updatedStaff.id);

    if(index!== -1){
      this.staffList[index]= updatedStaff;
    }
  }
}
