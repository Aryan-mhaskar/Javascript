let mydate=new Date();
console.log(mydate.toDateString());
console.log(mydate.toISOString());
console.log(mydate.toLocaleString());
console.log(mydate.toJSON());

let mycreateddate=new Date(2023,0,10,12,30,0);
console.log(mycreateddate.toDateString());

let mycreateddate1=new Date("2023-01-23");
console.log(mycreateddate1.toDateString());
console.log(mycreateddate1.getTime());

console.log(Math.floor(Date.now()/1000));

console.log(mydate.toLocaleString('default',{
    weekday:'long',
    year:'numeric',
    month:'long',
}));
