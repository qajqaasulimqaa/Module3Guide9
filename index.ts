//Creating type, that will be used with array
 type peopleOnList = {
    name: string, 
    dateOfbirth: Date, 
    children: number,
    country: string, 
    knowsHowtoProgram: boolean, 
 }
 
 //Creating an array of 5 objects

 const peopleData : peopleOnList[]= [
    {
        name: 'Quentin Mcllee', 
        dateOfbirth: new Date( 1997, 5, 7), 
        children: 1, 
        country: "Japan", 
        knowsHowtoProgram: false
    }
    , 
    {
        name: 'Theo Pattie',
        dateOfbirth: new Date(1989, 3, 23),
        children: 0,
        country: "Thailand",
        knowsHowtoProgram: false
    }
    , 
    {
        name: 'Templetion Bratch', 
        dateOfbirth: new Date(1970, 9, 8), 
        children: 5, 
        country: "Russia", 
        knowsHowtoProgram: true, 
    }
    , 
    {
        name: 'Loella Gisborne', 
        dateOfbirth: new Date(1989, 2, 2), 
        children: 3, 
        country: 'Afghanistan', 
        knowsHowtoProgram: false, 
    }
    ,
    {
        name: 'Robenia Wipperman', 
        dateOfbirth: new Date(1976, 9, 7), 
        children: 5, 
        country: 'China', 
        knowsHowtoProgram: false, 
    }
 ]
//If statement-checking who is older in Array peopleData
const  whoIsOlder = (peopleData[0].dateOfbirth.getTime() - peopleData[4].dateOfbirth.getTime()); 
if (whoIsOlder > 0) { 
    console.log(peopleData[0].name, "is younger than",  peopleData[4].name )
 }
 else {
    console.log(peopleData[0].name, "is older than", peopleData[4].name); 
 }
 // Checking who has more kids 
 const whoHasMoreKids =(peopleData[1].children - peopleData[2].children);
 if(whoHasMoreKids > 0) {
    console.log(peopleData[1].name, " has more kids than", peopleData[2].name);
 }
    else if (whoHasMoreKids < 0) {
        console.log(peopleData[1].name, " has less kids than", peopleData[2].name); 
    }
    else {
        console.log(peopleData[1].name, " has the same number of kids as ", peopleData[2].name);
    }

//If statement- checking if objects in array know how to code

if(peopleData[0].knowsHowtoProgram = true && peopleData[3].knowsHowtoProgram==true)
    {
    console.log("Yay!"); 
}
else{
    console.log("LMGTFY"); 
}
//Checking nationalities and greeting them accordingly

if(peopleData[3].country =="Iceland")
    {
    console.log("Hææ!");
}
else if(peopleData[3].country=="Spain"){
    console.log("Hola!")
}
else if(peopleData[3].country=="Korea"){
    console.log("여보세요!");
}
else{
    console.log("Hello!");
}

//Same thing, but using  the  switch method
const country = peopleData[1].country;
switch (country){
 case("Iceland"):
 console.log("Hæ!"); 
 break
}
switch (country){
    case("Spain"):
    console.log("Hoola!"); 
    break
}
switch (country){
    case("Korea"):
    console.log("여보세요!"); 
    break
    default:
        console.log("Hello!"); 
}
let message = peopleData[3].name.length > 5 ? 'This persons name has more then 5 letters' : "This person name has less then 5 letters"; 
 console.log(message);




 

