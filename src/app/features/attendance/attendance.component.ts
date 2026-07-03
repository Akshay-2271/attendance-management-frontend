import { Component } from '@angular/core';
import { WebcamImage, WebcamModule } from 'ngx-webcam';
import { Subject, timestamp } from 'rxjs';
import { AttendanceService } from '../../core/services/attendance.service';
import { AuthService } from '../../core/services/auth.service';
import { Attendance } from '../../models/attendance.model';

@Component({
  selector: 'app-attendance',
  standalone: true,
  imports: [  WebcamModule],
  templateUrl: './attendance.component.html',
  styleUrl: './attendance.component.css'
})
export class AttendanceComponent {

  attendanceList: Attendance[]=[];

  currentUser = this.authService.getCurrentUser();

  isManager = false;
  isStaff = false;
  
  ngOnInit() {
  
    if (this.currentUser?.role === 'manager') {
      this.isManager = true;
      this.loadAttendance();
    }
  
    if (this.currentUser?.role === 'staff') {
      this.isStaff = true;
    }
  
  }
  loadAttendance(){
    this.attendanceService.getAttendance().subscribe({
      next: (data)=>{
        this.attendanceList = data;
      },
      error:(err)=>{
        alert("Attendance data not fetched");
        console.log("Attendance data not fetched");
      }
    })
  }
  
  webcamImage: WebcamImage | null = null;

  trigger: Subject<void> = new Subject<void>();

  successMessage = '';
  errorMessage = '';

  constructor(private attendanceService: AttendanceService,
    private authService: AuthService
  ){}

  triggerSnapShot() : void{
    this.trigger.next();
  }

  handleImage(webcamImage: WebcamImage): void{
    this.webcamImage =webcamImage;
  }

  markAttendance() : void{
    if(!this.webcamImage){
      this.errorMessage= 'Please capture image first';
      return;
    }

    const currentUser = this.authService.getCurrentUser();
    if(!currentUser){
      return;
    }

    const attendance: Attendance={
      id: crypto.randomUUID(),
      staffId: currentUser.id,
      staffName: currentUser.name,
      timestamp: new Date().toISOString(),
      image: this.webcamImage.imageAsDataUrl
    };

    this.attendanceService.markAttendance(attendance).subscribe({
      next:()=>{
        this.successMessage ='Attendance Marked Successfully';
        this.errorMessage='';
      },

      error:(err)=>{
        this.errorMessage= 'Something went wrong, please try again';
        this.successMessage = '';
      }
    });
  }


}
