
const gameBoard=(function  createGameBoard (){

 const gameBoard=[]

const player1=CreatePlayer ("Player1","X")
const player2=CreatePlayer ("Player2","0")
let currentPlayer=player1
const {name,symbol,placeholder,free} =createCells(currentPlayer)
 for(let i=0;i<9;i++){
    let cell = createCells(currentPlayer)


     
     gameBoard.push(cell)
      cell.placeholder=i+1
      cell.free=true
   
 }
     console.log(gameBoard)
     return{placeholder,currentPlayer,free,player1,player2}
     


})();



 function CreatePlayer(name,pattern){

    name=name
    pattern=pattern
    return{name,pattern}
    
    
};


function createCells(player){          
     owner=player.name
     symbol=player.pattern
 
     
 return {owner,symbol}
}



function gameLogic(){
  let move;
  const player1Moves=[]
   const player2Moves=[]
  for(let i=0;i<9;i++){

    if(gameBoard.currentPlayer==gameBoard.player1){

         move=prompt(" {Player1}Add a Number from 1-9") 
             if(player1Moves.includes(move)|| player2Moves.includes(move)){
                alert("choose a free number")
                
             }
            player1Moves.push(move)
           
           gameBoard.currentPlayer=gameBoard.player2
            console.log(gameBoard.currentPlayer)
    }
    else{

         if(player1Moves.includes(move)|| player2Moves.includes(move)){
                alert("choose a free number")
                 
             }
           move=prompt("{Player 2}Add a Number from 1-9") 
            player2Moves.push(move)
           gameBoard.currentPlayer=gameBoard.player1
         
    } 
  
    
    
     }
     console.log(player1Moves)
      console.log(player2Moves)
     
}


