import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class DataServiceService {

  constructor(private http_: HttpClient) { }

  private SERVER_IP = 'https://testapiserver.com';
  private API_KEY = '9f02f499-cd68-4ede-a3e8-fbb00c3bcde8';
  private JWT = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5MjA3MzQ5OGJjMDdlMmM4MTViY2UxNyIsImlhdCI6MTc2MzczNDM0NiwiZXhwIjoxNzY2MzI2MzQ2fQ.vSwylCGny4UUfcY1kQ3brGuTeY0KaqZNXgwyHQVb0Y0';
  private USER_ID = '692073498bc07e2c815bce17';

  private getHeaders(): HttpHeaders {
    return new HttpHeaders({
      'Authorization': 'Bearer ' + this.JWT, 
      'lang': 'el',
      'ApiKey': this.API_KEY
    });
  }

  public async getTags(): Promise<any> {
    const url = `${this.SERVER_IP}/api/v1/tag`; 
    return firstValueFrom(this.http_.get(url, { headers: this.getHeaders() }));
  }

  public async getTasks(): Promise<any> {
    const url = `${this.SERVER_IP}/api/v1/task?userId=${this.USER_ID}`; 
    return firstValueFrom(this.http_.get(url, { headers: this.getHeaders() }));
  }

  public async deleteTask(taskId: string): Promise<any> {
    const url = `${this.SERVER_IP}/api/v1/task/${taskId}`; 
    return firstValueFrom(this.http_.delete(url, { headers: this.getHeaders() }));
  }

  public async moveTask(taskId: string, newStatus: string): Promise<any> {
    const url = `${this.SERVER_IP}/api/v1/task/${taskId}`; 
    const body = { status: newStatus };
    return firstValueFrom(this.http_.patch(url, body, { headers: this.getHeaders() }));
  }


}
