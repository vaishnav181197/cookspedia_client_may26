import { Component } from '@angular/core';
import { Api } from '../../services/api';
import { OnInit } from '@angular/core';


@Component({
  selector: 'app-feedback',
  standalone: false,
  templateUrl: './feedback.html',
  styleUrl: './feedback.css',
})
export class Feedback implements OnInit {

  testimonyList:any[]=[]

  constructor(private api:Api){}

  ngOnInit(): void {
    this.getData()
  }


  getData(){
    this.api.allTestimoniesApi().subscribe({
      next:(res:any)=>{
        console.log(res)
        this.testimonyList=res
      },
      error:(err:any)=>{
        console.log(err)
      }
    })
  }

  handleApprove(id:any){
    this.api.approveTestimonyApi(id).subscribe({
      next:(res:any)=>{
        this.getData()
      },
      error:(err:any)=>{
        alert("Approval Failed!")
        if(err.error){
          alert(err.error)
        }
      }
    })
  }

  handleDelete(id:any){
    this.api.deleteTestimonyApi(id).subscribe({
      next:(res:any)=>{
        this.getData()
      },
      error:(err:any)=>{
        alert("Delete Failed!")
        if(err.error){
          alert(err.error)
        }
      }
    })
  }

}
