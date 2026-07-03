import { Routes } from '@angular/router';
import { AuthComponent } from './features/auth/auth.component';
import { ManagerComponent } from './features/manager/manager.component';
import { StaffComponent } from './features/staff/staff.component';
import { RosterComponent } from './features/roster/roster.component';
import { AttendanceComponent } from './features/attendance/attendance.component';
import {authGuard} from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';

export const routes: Routes = [
    {
        path:'',
        redirectTo:'login',
        pathMatch:'full'
    },
    {
        path:'login',
        component:AuthComponent
    },
    {
        path:'manager',
        component: ManagerComponent,
        canActivate:[authGuard, roleGuard],
        data: { role: 'manager' }
    },
    {
        path:'staff',
        component:StaffComponent,
        canActivate:[authGuard, roleGuard],
        data: { role: 'staff' }
    },
    {
        path:'roster',
        component:RosterComponent,
        canActivate:[authGuard, roleGuard],
        data: { role: 'manager' }
    },
    {
        path:'attendance',
        component:AttendanceComponent,
        canActivate:[authGuard]
    },

    {
        path: '**',
        redirectTo: 'login'
    }
];
