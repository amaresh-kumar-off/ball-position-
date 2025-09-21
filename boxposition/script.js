var box=document.querySelector('#box')
var btn=document.querySelector('#btn')

btn.addEventListener('click',function(){
 
    var a=Math.random()*90
    var b=Math.random()*90
    var c=Math.random()*360

  var r=Math.floor(Math.random()*255)
  var g=Math.floor(Math.random()*255)
  var d=Math.floor(Math.random()*255)
    box.style.backgroundColor=`rgb(${r},${g},${d})`

    box.style.left= a+'%'
     box.style.top= b+'%'
     box.style.transform=`rotate(${c}deg)`
     console.log(a);
     

  


})


// ===================================================================



// let arr=[{
//     teamname:'mi',
//     fullname:'mumbai indian',
//     primarycolor:'#004ba0',
//     secondarycolor:'#fad02c',

// },{
//         teamname:'csk',
//     fullname:'chennai super king',
//     primarycolor:'#95a000ff',
//     secondarycolor:'#f2ff00ff',
// },{

//     teamname:'dc',
//     fullname:'delhi capitals',
//     primarycolor:'#4e67b9ff',
//     secondarycolor:'#e02f67ff',   
// }

// ]



// var star=document.querySelector('h2')
// var btn=document.querySelector('#btn')
// var record=document.querySelector('h4')
// var team=document.querySelector('h3')

// btn.addEventListener('click',function(){
//     var a=Math.floor(Math.random()*arr.length)
//       var arr=arr[a]
//       star.innerHTML=arr[a]
//       team.innerHTML=arr[a]
      


// })


// var arr=['mi','rcb','pkbs','srh']

// var sum=Math.floor(Math.random()*arr.length)
// console.log(arr[sum]);


// btn.addEventListener('click',function(){

//     star.innerHTML=arr[sum]
// })






