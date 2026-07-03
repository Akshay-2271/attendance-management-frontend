import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { ManagerService } from '../../core/services/manager.service';
import { Staff } from '../../models/staff.model';

@Component({
  selector: 'app-staff',
  standalone: true,
  imports: [],
  templateUrl: './staff.component.html',
  styleUrl: './staff.component.css'
})
export class StaffComponent implements OnInit {

  staff: Staff |null =null;

  constructor(
    private authService: AuthService,
    private managerService: ManagerService,
    private router: Router
  ) {}

  ngOnInit(): void {

    const currentUser = this.authService.getCurrentUser();

    if (currentUser) {

      this.managerService.getStaff().subscribe({
        next: (data) => {
          this.staff = data.find(s => s.id === currentUser.id)!;
        }
      });

    }

  }

  markAttendance() {
    this.router.navigate(['/attendance']);
    console.log("Attendance butoon clicked");
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

}