// import { NgxSpinnerService } from "ngx-spinner";
import { HttpClient, HttpHeaders, HttpParams } from "@angular/common/http";
import { Apiurl } from "../common/route";
import { Router } from "@angular/router";
import { AuthService } from "../service/auth/auth.service";
import { Injectable } from "@angular/core";
@Injectable({
    providedIn: "root",
})
export class CommonProvider  {

    constructor(
        public http: HttpClient,
        private authService : AuthService
    ) { }

    // GET METHOD
    GetMethod(url: string, param?: any) {
        const httpHeader = new HttpHeaders({
            Authorization: localStorage.getItem("access_token") ?"bearer " + localStorage.getItem("access_token") : '',
        });
        const params = new HttpParams({ fromObject: param });

        return this.http.get(url, {
            headers: httpHeader,
            params: params,
        }).toPromise()
            .then((response: any) => {
                return response
            })
            .catch((error: any) => {
               
                if (error.status === 401 || error.status === 403) {
                    this.authService.clearStorage();
                    this.authService.redirectLogin();
                }
                console.log("error caught in component", error);
                // return Promise.reject(error);
                return error;
            });
    }

    //POST METHOD
    PostMethod(url:any,data:any) {
        // this.spinner.show();
        const httpHeader = new HttpHeaders({
            Authorization: localStorage.getItem("access_token") ?"bearer " + localStorage.getItem("access_token") : '',
        });
        return new Promise(async (resolve, reject) => {
            return this.http
                .post(url, data, { headers : httpHeader })
                .subscribe(
                    (data) => {
                      
                        resolve(data);
                      
                    },
                    (error) => {
                     console.log('error =>',error);
                     
                        if (error.status === 401 || error.status === 403) {
                            this.authService.clearStorage();
                            this.authService.redirectLogin();
                        }
                        reject(error);
                    }
                );
        });
    }

    // DELETE METHOD
    DeleteMethod(url: string, param?: any) {
        const httpHeader = new HttpHeaders({
            Authorization: localStorage.getItem("access_token") ?"bearer " + localStorage.getItem("access_token") : '',
        });
        const params = new HttpParams({ fromObject: param });

        return this.http.delete(url, {
            headers: httpHeader,
            params: params,
        }).toPromise()
            .then((response: any) => {
                return response
            })
            .catch((error: any) => {
               
                if (error.status === 401 || error.status === 403) {
                    this.authService.clearStorage();
                    this.authService.redirectLogin();
                }
                console.log("error caught in component", error);
                // return Promise.reject(error);
                return error;
            });
    }

    

}