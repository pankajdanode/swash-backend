import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): any {
    //return 'change 54 Hot relod Running Nest Js Docker Container!';
    var name : string = 'Pankaj';
    const message = 'Hello Pankaj, Welcome to Swashinfotech API server. '; 
    let result : string = message.toUpperCase();
    return result;
  }
}
