import { Component, OnInit } from '@angular/core';
import { Imovies } from '../../models/movie';
import { MovieService } from '../../service/movie.service';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-movie-dashboard',
  templateUrl: './movie-dashboard.component.html',
  styleUrls: ['./movie-dashboard.component.scss']
})
export class MovieDashboardComponent implements OnInit {

  movieArr : Array<Imovies> = []

  constructor(
    private _service : MovieService,
    private _snackbar : SnackbarService
  ) { }

  ngOnInit(): void {
    this.fetch()
    this.onAdd()
    this.onUpdate()
    this.onRemoveM()
  }
  // trackById(index : number,m : Imovies){
  //   return m.id
  // }

  onRemoveM (){
    this._service.removeMoviesobs$.subscribe(res => {
      let get = this.movieArr.findIndex(u => u.id === res)
      this.movieArr.splice(get,1)
      this._snackbar.opensnackbar(`Card is removed successfully!!!`)
    })
  }

  fetch(){
    this._service.fetchAllData().subscribe({
      next : data => {
        this.movieArr = data
        this._snackbar.opensnackbar(`Data is fetched successfully!!!`)
      },
      error : err => {
        console.log(err)
      }
    })
  }


  onAdd(){
    this._service.newMoviesobs$.subscribe({
      next : data => {
        this.movieArr.unshift(data)
        this._snackbar.opensnackbar(`Card is added successfully!!!`)
      },
      error : err => {
        console.log(err)
      }
    })
  }

  onUpdate(){
    this._service.updateMoviesobs$.subscribe(res => {
      let get = this.movieArr.findIndex(r => r.id === res.id)
      this.movieArr[get] = res
      this._snackbar.opensnackbar(`Card is updated successfully!!!`)
    })
  }

}
