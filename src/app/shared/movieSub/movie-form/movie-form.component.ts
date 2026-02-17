import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { MovieService } from '../../service/movie.service';
import { Imovies } from '../../models/movie';

@Component({
  selector: 'app-movie-form',
  templateUrl: './movie-form.component.html',
  styleUrls: ['./movie-form.component.scss']
})
export class MovieFormComponent implements OnInit {

  movieForm !: FormGroup
  isInEditMode : boolean = false
  editId !: string

  ratingg = [1,2,3,4,5,6,7,8]

  constructor(
    private _service :MovieService
  ) { }

  ngOnInit(): void {
    this.createMoviForm()
    this.patch()
  }

   createMoviForm(){
    this.movieForm = new FormGroup({
      title : new FormControl(null,[Validators.required],[]),
      overview : new FormControl(null,[Validators.required]),
      year : new FormControl(null,[Validators.required]),
      image : new FormControl(null,[Validators.required]),
      rating : new FormControl(null,[Validators.required])
    })
  }

  get f(){
    return this.movieForm.controls
  }


  onSubmit(){
    if(this.movieForm.valid){
      let obj = this.movieForm.value

      this._service.createMovies(obj).subscribe({
        next : data => {
          this.movieForm.reset()
          console.log(data);
          
          this._service.setNewMovie({...obj,id : data.name})
        },
        error : err => {
          console.log(err)
        }
      })
    }
  }


  patch(){
    this._service.editMoviesobs$.subscribe(res => {
      if(res){
        this.movieForm.patchValue(res)
        this.isInEditMode = true
        this.editId = res.id
      }
    })
  }


  onUpdate(){
    if(this.movieForm.valid){
      let obj : Imovies = {
        ...this.movieForm.value,
        id : this.editId

      }
      console.log(obj);

      this._service.updateMovie(obj).subscribe({
        next : data => {
          this.isInEditMode = false
          this.movieForm.reset()
          this._service.setUpdateMovie(obj)
        }
      })
      
    }
  }


}
