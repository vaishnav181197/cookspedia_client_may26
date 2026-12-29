import { Component } from '@angular/core';
import { Router } from '@angular/router';


@Component({
  selector: 'app-sidebar',
  standalone: false,
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
})
export class Sidebar {

  constructor(private router:Router){}

  handleLogout(){
    alert("Logging Out!")
    sessionStorage.clear()
    this.router.navigateByUrl('/signin')
  }


}
