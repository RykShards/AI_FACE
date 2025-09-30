// let canvas = document.querySelector("#canvas");
// let context = canvas.getContext("2d");
// let video = document.querySelector("#video");

// // Access the camera
// if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
//     navigator.mediaDevices.getUserMedia({ video: true })
//         .then((stream) => {
//             video.srcObject = stream;
//             video.play();
//         })
//         .catch((err) => {
//             console.error("Error accessing camera:", err);
//         });
// }

// // Optional: take a snapshot when a button is clicked
// let snapButton = document.querySelector("#snap");
// snapButton.addEventListener("click", () => {
//     context.drawImage(video, 0, 0, canvas.width, canvas.height);
// });



// let canvas = document.querySelector("#canvas");
// let context = canvas.getContext("2d");
// let video = document.getElementById("#video");

// if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia){
//     navigator.mediaDevices.getUserMedia({video:true}).then((stream) =>{
//         video.srcObject = stream;
//         video.play();
//     });
    
// }

const video = document.getElementById('video');

navigator.mediaDevices.getUserMedia({ video: true})
  .then(stream => {
    video.srcObject = stream;
  });

