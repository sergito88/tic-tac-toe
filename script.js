function Gameboard(){

    let board=[];
    for(let index=0;index<9;index++){
        board.push(Cell())
    }
    const getBoard= () =>board

    const dropToken= (index,player) =>{

        if(board[index].getValue() !==""){
             return
        }
               board[index].addToken(player)

    } 
    const printBoard=()=>{
       board.map((cell,index)=>
        {
            console.log(index,cell.getValue())
        } )
       
    }
    const resetBoard=()=>{
            board.map((cell)=>{
              cell.resetValue()
                
            })
        }
    return{getBoard,dropToken,printBoard,resetBoard}
}


function Cell () {
 let value=""

const addToken=(player)=>{

    value=player;
}
const getValue=()=>value

const resetValue=()=>value=""

return{
    addToken,
    getValue,
    resetValue
}
}


function gameController(playerOne,playerTwo){
    
     const player1=[]
     const player2=[]
    const board=Gameboard()
    let gameOver=false
    const switchGameOver=()=> gameOver= !gameOver

    const players=[{
        name:playerOne,
        token:"X"
    },{
        name:playerTwo,
        token:"O"
    }]

    let activePlayer=players[0]
    const winner=document.querySelector(".winner") 
    
    const switchPlayerTurn=()=>{
   
        activePlayer=activePlayer===players[0] ? players[1] :players[0]
       
    }


     const getActivePlayer=()=> activePlayer;


     const printNewRound=()=>{
        if(gameOver==true) return
        board.printBoard()
       
     }

     const playRound=(index)=>{
        if(gameOver==true) return
       board.dropToken(index,getActivePlayer().token)
        
       
       if(activePlayer==players[0]){
        player1.push(index)
        
       }
       else{
        player2.push(index)
       }
       checkWinner()
       switchPlayerTurn()
       if(gameOver==true) return
       printNewRound()
     }
 


     const checkWinner =()=>{
       
        const winningCombos= [
                                                    [0,1,2],
                                                    [3,4,5],
                                                    [6,7,8],
                                                    [0,3,6],
                                                    [1,4,7],
                                                    [2,5,8],
                                                    [0,4,8],
                                                    [2,4,6] 
     ]
     
     for (let combo of winningCombos) {
        if (combo.every(num => player1.includes(num))) {
            winner.textContent=`Winner is ${activePlayer.name} `
           switchPlayerTurn()
           gameOver=true
         
        }
        if (combo.every(num => player2.includes(num))) {
               winner.textContent=`Winner is ${activePlayer.name} `
               switchPlayerTurn()
             gameOver=true
        }
    }

      if (player1.length + player2.length === 9) {
       winner.textContent="It's a draw"      
  }

};

const resetGame = () => {
  board.resetBoard();
  player1.length = 0;
  player2.length = 0;
  winner.textContent=""
  gameOver=false
};


 return{playRound,getActivePlayer,checkWinner,resetGame,
      getBoard: board.getBoard,switchGameOver}
}



function screenController(name1,name2){
 
    const game = gameController(name1,name2)
    const playerTurnDiv = document.querySelector('.turn');
    const boardDiv = document.querySelector('.board');

    const updateScreen=()=>{

    boardDiv.textContent="" 
  
  const board = game.getBoard();
  const activePlayer = game.getActivePlayer();
  playerTurnDiv.textContent = `${activePlayer.name}'s turn...`


board.forEach((cell,index)=>{

    const cellButton = document.createElement("button");
     cellButton.classList.add("cell");
    cellButton.textContent = cell.getValue();
        
            cellButton.addEventListener("click",()=>{
                if(cellButton.textContent !="") return
                game.playRound(index)
                updateScreen()
        })

        boardDiv.appendChild(cellButton);
})
 
    }

return {updateScreen, resetGame:game.resetGame}
}


const gettingEvents=(function(){


const firstPlayer=document.getElementById("first-player-name")
 const secondPlayer=document.getElementById("second-player-name")
  const userNameButton=document.getElementById("user-input-btn")


 let screenControllerInstance;
    userNameButton.addEventListener("click",()=>{
        let name1=firstPlayer.value.trim()
        let name2=secondPlayer.value.trim()
        if(name1 =="" || name2=="") {
            h2.textContent="Fill in name"
            return}
        screenControllerInstance=screenController(name1,name2)
        screenControllerInstance.updateScreen()
        
        firstPlayer.disabled=true;
        secondPlayer.disabled=true
        userNameButton.disabled=true

         const restartButton=document.querySelector("#restart-button")
    
    restartButton.addEventListener("click",()=>{
        screenControllerInstance.resetGame()
        screenControllerInstance.updateScreen()
    })
        
    })
})()
