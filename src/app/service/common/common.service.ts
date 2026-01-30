import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CommonService {

  constructor() { }

  public setConfig(obj:boolean) {
    this.configData.next(obj);
  }

  public configData = new BehaviorSubject(false);
  getConfig = this.configData.asObservable();
}
