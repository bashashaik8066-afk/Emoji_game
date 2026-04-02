import React, { useState } from 'react'
import './App.css'

const Emojis =['🙏','😍','🧑‍⚕️','🙌','😘','😷','😤','😦','⭐','😭','😂','😛','😋','🤪']

function App() {
  const [cards,setCards] = useState(Emojis)
  const [gameStatus,setGameStatus] = useState('playing')
  const [lives,setLives] = useState(3)
  const [score,setScore] = useState(0)
  const [clickedEmoji,setClickedEmoji] = useState([]);
  const [topScore, setTopScore] = useState(0);

  const Shuffle = (array) => [...array].sort(() => Math.random() - 0.5);

  const handleCardClick = (emoji) => {
    if(gameStatus !== 'playing') return;

    if (clickedEmoji.includes(emoji)){
      const newlives = lives - 1;
      setLives(newlives);

      if(newlives === 0){
        setGameStatus('lost');
      }
      else{
        setClickedEmoji([]);
        setCards(Shuffle(Emojis));
      }
    } else{
      const newClickedEmoji = [...clickedEmoji,emoji];
      setClickedEmoji(newClickedEmoji);

      const newScore = score + 1;
      setScore(newScore)

      if (newScore > topScore) {
        setTopScore(newScore);
      }

      if( newClickedEmoji.length === Emojis.length){
        setGameStatus('won')
      }
      setCards(Shuffle(Emojis))
    }
  };

  const gameReset = () => {
    setClickedEmoji([]);
    setLives(3);
    setScore(0);
    setGameStatus('playing');
    setCards(Shuffle(Emojis))
  };

  return (
    <div className="app">
      <div className="header">
        <div className="logo">🤝 Emoji Game</div>
        <div className="stats">
          <span>Score: {score}</span>
          <span>Top Score: {topScore}</span>
        </div>
      </div>

      <div className="game-board">
        {gameStatus === 'playing' ? (
          <div className='emoji-grid'>
            {cards.map((emoji, index) => (
              <button key={index} className="emoji-card" onClick={() => handleCardClick(emoji)}>
                {emoji}
              </button>
            ))}
          </div>
        ) : (
          <div className="game-over">
            {gameStatus === 'won' ? (
              <>
                <h2>🏆 YOU WIN!</h2>
                <p>Perfect memory! All emojis clicked.</p>
              </>
            ) : (
              <>
                <h2>💀 GAME OVER</h2>
                <p>Final Score: {score}</p>
              </>
            )}
            <button className="reset-btn" onClick={gameReset}>Play Again</button>
          </div>
        )}
      </div>

      <button className="help-btn">Help</button>
    </div>
  );
}

export default App;
