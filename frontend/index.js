alert("hello from js");

const users= [
    {
        "name":"John Doe",
        "image":"static/john.png",
        "gender":"Male"
    },{
        "name":"Jane",
        "image":"static/jane.png",
        "gender":"Female"
    }
]

var currid = 0;

function ToggleUser(){
    if(currid === 0) currid = 1;
    else currid = 0;

    const username = document.getElementById("user-name");
    username.innerText = users[currid].name;
    const userimage = document.getElementById("user-image");
    userimage.src = users[currid].image;
    const usergender = document.getElementById("user-gender");
    usergender.innerText = users[currid].gender;
}

function RandomUser(){
    fetch("https://randomuser.me/api")
    .then(function(res){
        return res.json();
    })
    .then(function(data){
        console.log(data);
        const userGender = document.getElementById("user-gender");
        userGender.innerText = data.results[0].gender;
        const UserName = document.getElementById("user-name");
        UserName.innerText = data.results[0].name.first +" "+data.results[0].name.last;
        const UserImage = document.getElementById("user-image");
        UserImage.src = data.results[0].picture.large;

    })
}