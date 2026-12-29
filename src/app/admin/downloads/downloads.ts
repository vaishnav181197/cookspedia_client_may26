import { Component } from '@angular/core';
import { Api } from '../../services/api';
import { OnInit } from '@angular/core';

@Component({
  selector: 'app-downloads',
  standalone: false,
  templateUrl: './downloads.html',
  styleUrl: './downloads.css',
})
export class Downloads implements OnInit{

  downloadList:any[]=[]

  constructor(private api:Api){}

  ngOnInit(): void {
    this.api.allDownloadsForAdminApi().subscribe({
      next:(res:any)=>{
        console.log(res)
        this.downloadList=res
      },
      error:(err:any)=>{
        console.log(err)
      }
    })
  }


}
