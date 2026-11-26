import {inject, Service} from '@angular/core';
import {HttpClient} from "@angular/common/http";

@Service()
export class Ejemplo {
  private http= inject(HttpClient);

  constructor(private http:HttpClient) { }

  consultarFamilias(){
    this.http.get("http://localhost:8080/familias").subscribe({
      next:data => {
        console.log(data);
      },
      error:error => {
        console.log(error);
      },
      complete: () => {
        console.log("Petición aceptada");
      }
    })
  }
}
