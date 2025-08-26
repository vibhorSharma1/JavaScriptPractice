 const buttons=document.querySelectorAll('.button')
 const body=document.querySelector('body')
 buttons.forEach(function(button) {
    button.addEventListener('click', function(e) {
        switch (e.currentTarget.id) {
            case "red":
                body.style.backgroundColor = "red";
                break;
            case "yellow":
                body.style.backgroundColor = "yellow";
                break;
            case "gray":
                body.style.backgroundColor = "gray";
                break;
            case "blue":
                body.style.backgroundColor = "blue";
                break;
            default:
                body.style.backgroundColor = "white"; // Default color
        }
    });
});

// const buttons = document.querySelectorAll('.button');
// const body = document.querySelector('body');

// buttons.forEach(function(button) {
//     button.addEventListener('click', function(e) {
//         body.style.backgroundColor = e.currentTarget.id;
//     });
// });

