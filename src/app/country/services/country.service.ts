import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { combineLatest, Observable, of } from 'rxjs';
import { Country } from '../interfaces/country.interface';

@Injectable({providedIn: 'root'})
export class CountryService {

  private basicUrl = 'https://restcountries.com/v3.1'; // /region/americas?fields=cca3,name,borders
  private http = inject(HttpClient);

  private _regions = [
  'Africa',
  'Americas',
  'Asia',
  'Europe',
  'Oceania'
  ];

  get regions(): string[]{
    return [...this._regions];
  }

  getCountriesByREgion( region:string ): Observable<Country[]>{

    if(!region) return  of([]);
    const url = `${this.basicUrl}/region/${ region }?fields=cca3,name,borders`;
    return this.http.get<Country[]>(url);

  }

  getCountryByAlphaCode( alphaCode: string ): Observable<Country>{

    const url = `${this.basicUrl}/alpha/${ alphaCode }?fields=cca3,name,borders`;
    return this.http.get<Country>(url);

  }

  getCountryNamesByCodeArray(countryCodes: string[] ):Observable<Country[]>{

    if( !countryCodes || countryCodes.length ===0 ) return of([]);

    const countriesRequest: Observable<Country>[] = [];

    countryCodes.forEach( code => {
      const request = this.getCountryByAlphaCode(code);
      countriesRequest.push(request);

    } );

    return combineLatest( countriesRequest );

  }


}
