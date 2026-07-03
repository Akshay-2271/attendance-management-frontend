import {Staff} from '../models/staff.model';

export const  STAFF : Staff[]=[
    {
        id: '2',
        name: 'Akshay Kumar',
        email: 'staff@demo.com',
        designation: 'Software Developer',
        shifts: [
            {
              day: 'Monday',
              startTime: '09:00',
              endTime: '18:00'
            },
            {
              day: 'Tuesday',
              startTime: '09:00',
              endTime: '18:00'
            },
            {
              day: 'Wednesday',
              startTime: '10:00',
              endTime: '19:00'
            }
        ]
    },

    {
        id: '3',
        name: 'Aditya Kumar Singh',
        email: 'adityataff@demo.com',
        designation: 'Software Tester',
        shifts: [
            {
              day: 'Monday',
              startTime: '10:00',
              endTime: '19:00'
            },
            {
              day: 'Tuesday',
              startTime: '08:00',
              endTime: '16:00'
            },
            {
              day: 'Wednesday',
              startTime: '11:00',
              endTime: '20:00'
            },
            {
              day: 'Thrusday',
              startTime: '13:00',
              endTime: '23:00'
            }
        ]
    }
    
]