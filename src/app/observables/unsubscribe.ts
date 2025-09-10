import { Observable } from "rxjs";

export class example{
    observable=new Observable((subscriber)=>{
        const intervalId = setInterval(()=> subscriber.next('hi'),1000)
        return ()=>clearInterval(intervalId)
    });
    constructor(){
        //By default, the first argument to subscribe is the next callback.
        const subscription=this.observable.subscribe(console.log);
        //stop after 5 hi
        setTimeout(() => subscription.unsubscribe(), 5000);
    }
}

