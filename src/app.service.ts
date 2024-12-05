import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): any {
    //return 'change 54 Hot relod Running Nest Js Docker Container!';
    var name : string = 'Pankaj';
    const nodeEnv = process.env.NODE_ENV || 'not set';
    const message = `<h1>Swashinfotech API server.</h1> <h3>NODE_ENV = <b>${nodeEnv} </b></h3> ` ; 
    let result : string = message; //message.toUpperCase();
    return result;
  }
}
