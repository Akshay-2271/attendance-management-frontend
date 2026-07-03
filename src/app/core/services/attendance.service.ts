import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';

import { Attendance } from '../../models/attendance.model';
import { ATTENDANCE } from '../../mock-data/attendance';

@Injectable({
  providedIn: 'root'
})
export class AttendanceService {

  private attendanceList: Attendance[] = [...ATTENDANCE];

  constructor() {}

  // Get all attendance records (Manager)
  getAttendance(): Observable<Attendance[]> {
    return of(this.attendanceList).pipe(delay(300));
  }

  // Get attendance of a particular staff
  getAttendanceByStaff(staffId: string): Observable<Attendance[]> {

    const records = this.attendanceList.filter(
      attendance => attendance.staffId === staffId
    );

    return of(records).pipe(delay(300));
  }

  // Mark attendance
  markAttendance(attendance: Attendance): Observable<Attendance> {

    // Check if attendance is already marked today
    const alreadyMarked = this.attendanceList.some(record =>
      record.staffId === attendance.staffId &&
      new Date(record.timestamp).toDateString() ===
      new Date(attendance.timestamp).toDateString()
    );

    if (alreadyMarked) {
      return throwError(() => new Error('Attendance already marked for today.'));
    }

    this.attendanceList.unshift(attendance);

    return of(attendance).pipe(delay(300));
  }

}