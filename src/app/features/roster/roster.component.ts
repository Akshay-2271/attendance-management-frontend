import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ManagerService } from '../../core/services/manager.service';
import { Staff } from '../../models/staff.model';

@Component({
  selector: 'app-roster',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './roster.component.html',
  styleUrl: './roster.component.css'
})
export class RosterComponent {

  rosterStaffList: Staff[] = [];

  selectedStaff: Staff | null = null;

  showEditForm = false;

  constructor(private managerService: ManagerService) {}

  ngOnInit(): void {

    this.loadStaff();

  }

  loadStaff() {

    this.managerService.getStaff().subscribe({

      next: (data) => {

        this.rosterStaffList = data;

      }

    });

  }

  editStaff(staff: Staff) {

    this.selectedStaff = structuredClone(staff);

    this.showEditForm = true;

  }

  updateStaff() {

    if (!this.selectedStaff) return;

    this.managerService.updateStaff(this.selectedStaff);

    this.showEditForm = false;

    this.selectedStaff = null;

    this.loadStaff();

  }

}