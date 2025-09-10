import { from,map, pluck } from "rxjs";

export class change{
    constructor(){
        const array1 = from([
            {id:1, name:'Deepi', age:22},
            {id:2, name:'Vidu', age:15},
            {id:3, name:'Vihaan', age:9}
        ])
        array1
        .pipe(pluck('name','age'))
        .subscribe(value=>console.log(value))
    }
}