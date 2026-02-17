import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable, Subject } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Imovies, Ires } from '../models/movie';

@Injectable({
  providedIn: 'root'
})
export class MovieService {

  BASE_URL : string = environment.BASE_URL
  MOVIES_URL : string = `${this.BASE_URL}/movies.json`


  constructor(
    private _httpClient : HttpClient
  ) { }

  private newMovieSub$ : Subject<Imovies> = new Subject<Imovies>()
  newMoviesobs$ : Observable<Imovies> = this.newMovieSub$.asObservable()
  setNewMovie(m : Imovies){
    return this.newMovieSub$.next(m)
  }

  private editMovieSub$ : Subject<Imovies> = new Subject<Imovies>()
  editMoviesobs$ : Observable<Imovies> = this.editMovieSub$.asObservable()
  setNEditMovie(m : Imovies){
    return this.editMovieSub$.next(m)
  }

    private updateMovieSub$ : Subject<Imovies> = new Subject<Imovies>()
  updateMoviesobs$ : Observable<Imovies> = this.updateMovieSub$.asObservable()
  setUpdateMovie(m : Imovies){
    return this.updateMovieSub$.next(m)
  }

    private removeMovieSub$ : Subject<string> = new Subject<string>()
  removeMoviesobs$ : Observable<string> = this.removeMovieSub$.asObservable()
  setREmoveMovie(m : string){
    return this.removeMovieSub$.next(m)
  }

  fetchAllData() : Observable<Imovies[]>{
    return this._httpClient.get<any>(this.MOVIES_URL).pipe(
      map(obj => {
        let arr = []
        for(const key in obj){
          arr.unshift({...obj[key],id:key})
        }
        return arr
      })
    )
  }


  createMovies(mo : Imovies) : Observable<Ires>{
    return this._httpClient.post<any>(this.MOVIES_URL,mo)
  }

  removeMovies(id : string) : Observable<any>{
    let RE_URL = `${this.BASE_URL}/movies/${id}.json`
    return this._httpClient.delete(RE_URL)
  }

  updateMovie(up : Imovies) : Observable<Imovies>{
    let UP_URL = `${this.BASE_URL}/movies/${up.id}.json`
    return this._httpClient.patch<Imovies>(UP_URL,up)
  }

}
