let canvas;
let canvasContext;
let ballX = 50;
let ballY = 50;
let ballSpeedX = 10;
let ballSpeedY = 4;

let player1Score = 0 ;
let player2Score = 0 ;

let Paddle1Y = 250;
let Paddle2Y = 250;
const paddleHeight = 100;
const paddleThichness = 10;
const winingScore = 3; 

var showingWinScreen = false;

function calculateMousePos(e){
    var rect = canvas.getBoundingClientRect();
    var root  = document.documentElement;
    var mouseX = e.clientX - rect.left - root.scrollLeft;
    var mouseY = e.clientY - rect.top  - root.scrollTop;
    return{
        x : mouseX,
        y : mouseY,
    }
}

function handleMouseClick(e){
    if(showingWinScreen){
        player1Score =0;
        player2Score =0;
        showingWinScreen = false;
    }   
}
window.onload = function(){
    canvas = document.getElementById('game-canvas')
    canvasContext = canvas.getContext('2d')

    let framesPerSeconds = 30;
    setInterval(function(){
        moveEverthing();
        drawEverthing();
        computerMovement()}, 1000/framesPerSeconds)

        canvas.addEventListener('mousedown',handleMouseClick)
        canvas.addEventListener('mousemove', 
            function(e){
            var mousePos = calculateMousePos(e);
            Paddle1Y =  mousePos.y-(paddleHeight/2);
        });
}

function callBoth(){
    
}


function ballreset(){
    if(player1Score >= winingScore || player2Score >=winingScore){
        
        showingWinScreen =true;
    }
    ballSpeedX = -ballSpeedX
    ballX = canvas.width/2;
    ballY = canvas.height/2;
}

function computerMovement(){
    var Paddle2YCenter = Paddle2Y + (paddleHeight/2)
    if(Paddle2YCenter< ballY-35){
        Paddle2Y += 6
    }else if (Paddle2YCenter > ballY + 35){
        Paddle2Y -= 6
    }
}
    function moveEverthing(){
        if(showingWinScreen){
            return;
        } 
       
        ballX += ballSpeedX;
        ballY += ballSpeedY;
        if(ballX < 0){
            if(ballY > Paddle1Y && ballY < Paddle1Y+paddleHeight){
                ballSpeedX = -ballSpeedX

                var deltaY =  ballY-(Paddle1Y+paddleHeight/2)
                ballSpeedY = deltaY*0.35
            }else{
                player2Score ++; // must be before ballReset()
                ballreset()
            }
            
        }
        if(ballX > canvas.width){
            if(ballY > Paddle2Y && ballY < Paddle2Y+paddleHeight){
                ballSpeedX = -ballSpeedX

                var deltaY =  ballY-(Paddle2Y+paddleHeight/2)
                ballSpeedY = deltaY*0.35  
            }else{
                ballreset()
                player1Score ++
            }
        }
        
        if(ballY > canvas.height){
            ballSpeedY = -ballSpeedY
        }
        if(ballY < 0){
            ballSpeedY = -ballSpeedY
        }


}

function drawNet(){
    for(let i=0 ; i<canvas.height ;i+=40){
        colorRect(canvas.width/2-1,i,2,20,'white')
    }
}
function drawEverthing(){
    
    // this is canvas which blancks out the screnn with black
    colorRect(0,0,canvas.width,canvas.height,'black');


    if(showingWinScreen){
        canvasContext.font = "30px Arial";
        if(player1Score>=winingScore){
            canvasContext.fillStyle = 'white'
            canvasContext.fillText('Left player won!', 300 , 200 )
        }else if(player2Score>=winingScore){
            canvasContext.fillStyle = 'white'
            canvasContext.fillText('Right player won!', 300 ,200 )
        }
        canvasContext.fillStyle = 'white'
        canvasContext.fillText('click to continue',300 ,500 )
        return;
    }

    drawNet()
    
    //this is left player paddle    
    colorRect( 0 , Paddle1Y, paddleThichness, paddleHeight ,'white');
    //this is right player paddle    
    colorRect( canvas.width-paddleThichness, Paddle2Y, paddleThichness , paddleHeight ,'white');
    //this draws the ball
    colorCircle(ballX, ballY , 10 ,'white')
    canvasContext.font = "30px Arial";
    canvasContext.fillText(player1Score, 100 ,100 )
    canvasContext.fillText(player2Score, canvas.width-100 , 100 )
    

}
function colorCircle(centerX , centerY , radius ,drawColor){
    canvasContext.fillStyle = drawColor
    canvasContext.beginPath();
    canvasContext.arc(centerX, centerY , radius , 0 , Math.PI*2, true)
    canvasContext.fill(); 
}
function colorRect(leftX ,topY , width , height ,drawColor){
    canvasContext.fillStyle = drawColor;
    canvasContext.fillRect(leftX,topY,width,height);
}