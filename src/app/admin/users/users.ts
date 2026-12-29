import { Component } from '@angular/core';
import { Api } from '../../services/api';
import { OnInit } from '@angular/core';

@Component({
  selector: 'app-users',
  standalone: false,
  templateUrl: './users.html',
  styleUrl: './users.css',
})
export class Users implements OnInit {

  userList:any[]=[]

  constructor(private api:Api){}

  ngOnInit(): void {
    this.api.allUsersApi().subscribe({
      next:(res:any)=>{
        console.log(res)
        this.userList=res
      },
      error:(err:any)=>{
        console.log(err)
      }
    })
  }


}
