// import React, { useState } from 'react';
// import './style.css';
// import { StrictMode } from 'react';
// import { createRoot } from 'react-dom/client';

// // Komponen Square: merepresentasikan 1 kotak pada papan Tic Tac Toe
// function Square({ value, onSquareClick }) {
//   // Render sebuah button dengan className 'square'
//   // 'value' adalah isi kotak (X, O, atau null)
//   // 'onSquareClick' adalah fungsi yang akan dipanggil ketika kotak diklik
//   return (
//     <button className="square" onClick={onSquareClick}>
//       {value}
//     </button>
//   );
// }

// // Fungsi untuk menentukan pemenang permainan
// function calculateWinner(squares) {
//   // Semua kemungkinan kombinasi menang dalam Tic Tac Toe
//   const lines = [
//     [0, 1, 2], // baris atas
//     [3, 4, 5], // baris tengah
//     [6, 7, 8], // baris bawah
//     [0, 3, 6], // kolom kiri
//     [1, 4, 7], // kolom tengah
//     [2, 5, 8], // kolom kanan
//     [0, 4, 8], // diagonal kiri-atas ke kanan-bawah
//     [2, 4, 6], // diagonal kanan-atas ke kiri-bawah
//   ];

//   // Periksa semua kemungkinan menang
//   for (let i = 0; i < lines.length; i++) {
//     const [a, b, c] = lines[i];
//     // Jika kotak a tidak kosong dan a = b = c, berarti ada pemenang
//     if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
//       return squares[a]; // kembalikan 'X' atau 'O'
//     }
//   }
//   return null; // jika belum ada pemenang
// }

// // Komponen Board: papan utama yang berisi 9 kotak
// function Board({ xIsNext, squares, onPlay }) {
//   // Fungsi ketika kotak diklik
//   function handleClick(i) {
//     // Jika kotak sudah terisi atau sudah ada pemenang, klik diabaikan
//     if (squares[i] || calculateWinner(squares)) {
//       return;
//     }
//     // Salin array squares agar tidak memodifikasi state langsung
//     const nextSquares = squares.slice();
//     // Isi kotak sesuai giliran
//     if (xIsNext) {
//       nextSquares[i] = 'X';
//     } else {
//       nextSquares[i] = 'O';
//     }

//     onPlay(nextSquares);

//     // Update state squares dan ubah giliran pemain
//   }

//   // Cek apakah sudah ada pemenang
//   const winner = calculateWinner(squares);
//   let status;
//   if (winner) {
//     // Jika ada pemenang, tampilkan "Winner X/O"
//     status = 'Winner' + winner;
//   } else {
//     // Jika belum, tampilkan giliran pemain selanjutnya
//     status = 'Next Player: ' + (xIsNext ? 'X' : 'O');
//   }
//   // Render papan 3x3
//   return (
//     <>
//       <div className="status">{status}</div>
//       <div className="board-row">
//         <Square value={squares[0]} onSquareClick={() => handleClick(0)} />
//         <Square value={squares[1]} onSquareClick={() => handleClick(1)} />
//         <Square value={squares[2]} onSquareClick={() => handleClick(2)} />
//       </div>
//       <div className="board-row">
//         <Square value={squares[3]} onSquareClick={() => handleClick(3)} />
//         <Square value={squares[4]} onSquareClick={() => handleClick(4)} />
//         <Square value={squares[5]} onSquareClick={() => handleClick(5)} />
//       </div>
//       <div className="board-row">
//         <Square value={squares[6]} onSquareClick={() => handleClick(6)} />
//         <Square value={squares[7]} onSquareClick={() => handleClick(7)} />
//         <Square value={squares[8]} onSquareClick={() => handleClick(8)} />
//       </div>
//     </>
//   );
// }

// function Game() {
//   const [xIsNext, setXIsNext] = useState(true);
//   const [history, setHistory] = useState([Array(9).fill(null)]);
//   const [currentMove, setCurrentMove] = useState(0);
//   const currentSquares = history[currentMove];

//   function handlePlay(nextSquares) {
//     const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
//     setHistory(nextHistory);
//     setCurrentMove(nextHistory.length - 1);
//     setXIsNext(!xIsNext);
//   }

//   function jumpTo(nextMove) {
//     setCurrentMove(nextMove);
//     setXIsNext(nextMove % 2 === 0);
//   }

//   const moves = history.map((squares, move) => {
//     let description;
//     if (move > 0) {
//       description = 'Go to move #' + move;
//     } else {
//       description = ' Go to game Start';
//     }

//     return (
//       <li key={move}>
//         <button onClick={() => jumpTo(move)}>{description}</button>
//       </li>
//     );
//   });

//   return (
//     <div className="game">
//       <div className="game-board">
//         <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay} />
//       </div>
//       <div className="game-info">
//         <ol>{moves}</ol>
//       </div>
//     </div>
//   );
// }

// // Komponen utama aplikasi
// const App = () => {
//   return (
//     <>
//       <Game />
//     </>
//   );
// };

// export default App;

// import React, { useRef, useState } from 'react';
// import FilterProductTable from './components/FilterProductTable';
// import Products from './list.json';

// const MyButton = ({ onClick }) => {
//   return <button onClick={onClick}>Hello i am button </button>;
// };

// const user = {
//   name: 'Akmal Maulana',
//   imageUrl: 'https://images.unsplash.com/photo-1755048796967-75a82d214846?q=80&w=385&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
//   imageSize: 90,
// };

// const InLogin = () => {
//   return (
//     <div>
//       <h1>ini Login</h1>
//     </div>
//   );
// };

// const InHome = () => {
//   return (
//     <div>
//       <h1>ini home</h1>
//     </div>
//   );
// };

// const products = [
//   { id: 1, brand: 'Adidas', aktivasi: true },
//   { id: 2, brand: 'Puma', aktivasi: false },
//   {
//     id: 3,
//     brand: 'New Balance',
//     aktivasi: true,
//   },
// ];

// function getImage(person, size = 's') {
//   return 'https://i.imgur.com/' + person.imageId + size + '.jpg';
// }

// function Avatar({ person, size }) {
//   return <img src={getImage(person)} alt={person.name} width={size} height={size} className="" />;
// }

// const App = () => {
//   const [isNext, setIsNext] = useState(true);
//   const clickTimeout = useRef(null);
//   const [count, setCount] = useState(0);

//   // if (isNext === false) {
//   //   content = <InLogin />;
//   // } else {
//   //   content = <InHome />;
//   // }

//   const listItem = products.map((product) => (
//     <li style={{ color: product.aktivasi ? 'black' : 'red' }} key={product.id}>
//       {product.brand}
//     </li>
//   ));

//   // function handle click
//   function handClick() {
//     if (clickTimeout.current) {
//       alert('Mouse di klik 2 kali');
//       clearTimeout(clickTimeout.current);
//       clickTimeout.current = null;

//       alert('Mouse di klik 2 kali');
//     } else {
//       clickTimeout.current = setTimeout(() => {
//         alert('Mouse di klik 1 kali');
//         clickTimeout.current = null;
//       }, 250);
//     }
//   }

//   // function tambah
//   function tambah() {
//     setCount(count + 1);
//   }

//   return (
//     <div>
//       <ul>{listItem}</ul>
//       <h1 className="">Welcome to my app</h1>
//       <img src={user.imageUrl} className="avatar" style={{ width: user.imageSize }} alt="" />
//       {isNext === true ? <InLogin /> : <InHome />}

//       <MyButton onClick={handClick} />
//       <button onClick={tambah}> angka {count} </button>
//       <Avatar size={100} person={{ name: 'Katsuko Saruhashi', imageId: 'YfeOqp2' }} />
//       <Avatar size={80} person={{ name: 'Aklilu Lemma', imageId: 'OKS67lh' }} />
//       <Avatar size={50} person={{ name: 'Lin Lanying', imageId: '1bX5QH6' }} />
//     </div>
//   );
// };

// export default App;

// CODE KALKULATOR
import React, { useState } from 'react';
import './style.css';

// component judul
function Judul() {
  return (
    <div>
      <h1
        className="judul
          "
      >
        Kalkulator Simple
      </h1>
    </div>
  );
}

function Angka({ value, onClick }) {
  return (
    <>
      <div className="angka" onClick={() => onClick(value)}>
        <p className="item-angka">{value}</p>
      </div>
    </>
  );
}

// Content
function Content({ inputValue, setInputValue }) {
  // fungsi untuk klik angka/operator
  function handleClick(val) {
    if (val === 'X') val = '*'; // ubah X jadi * agar bisa di hitung
    if (val === ':') val = '/'; // ubah : jadi / agar bisa di hitung
    setInputValue((prev) => prev + val);
  }

  // fungsi hapus semua
  function handleClear() {
    setInputValue('');
  }

  // fungsi delete(X)
  function handleDelete() {
    setInputValue((prev) => prev.slice(0, -1));
  }

  function handleEqual() {
    try {
      // gunakan eval untuk evaluasi string
      const result = eval(inputValue);
      setInputValue(String(result));
    } catch (error) {
      alert('Ekspresi tidak valid' + error);
    }
  }

  return (
    <div className="content">
      <div className="p-angka">
        <Angka value={1} onClick={handleClick} />
        <Angka value={2} onClick={handleClick} />
        <Angka value={3} onClick={handleClick} />
        <Angka value={'X'} onClick={handleClick} />
        <Angka value={'%'} onClick={handleClick} />
      </div>
      <div className="p-angka">
        <Angka value={4} onClick={handleClick} />
        <Angka value={5} onClick={handleClick} />
        <Angka value={6} onClick={handleClick} />
        <Angka value={':'} onClick={handleClick} />
        <Angka value={'('} onClick={handleClick} />
      </div>
      <div className="p-angka">
        <Angka value={7} onClick={handleClick} />
        <Angka value={8} onClick={handleClick} />
        <Angka value={9} onClick={handleClick} />
        <Angka value={'+'} onClick={handleClick} />
        <Angka value={')'} onClick={handleClick} />
      </div>
      <div className="p-angka">
        <Angka value={'AC'} onClick={handleClear} />
        <Angka value={0} onClick={handleClick} />
        <Angka value={'='} onClick={handleEqual} />
        <div className="hapus" onClick={handleDelete}>
          <p>HAPUS</p>
        </div>
      </div>

      <div className="hasil">
        <input type="text" className="text-input" placeholder="0" value={inputValue} readOnly />
      </div>
    </div>
  );
}

// Kalkulator
function Kalkulator() {
  const [inputValue, setInputValue] = useState('');

  return (
    <>
      <section className="">
        <Judul />
        <Content inputValue={inputValue} setInputValue={setInputValue} />
      </section>
    </>
  );
}

const App = () => {
  return (
    <div>
      <Kalkulator />
    </div>
  );
};

export default App;
// AKHIR CODE KALKULATOR

// code belajar daftar rendering
// import React from 'react';

// const App = () => {
//   const people = [
//     {
//       id: 0,
//       name: 'Creola Katherine Johnson',
//       profession: 'mathematician',
//       accomplishment: 'spaceflight calculations',
//       imageId: 'MK3eW3A',
//     },
//     {
//       id: 1,
//       name: 'Mario José Molina-Pasquel Henríquez',
//       profession: 'chemist',
//       accomplishment: 'discovery of Arctic ozone hole',
//       imageId: 'mynHUSa',
//     },
//     {
//       id: 2,
//       name: 'Mohammad Abdus Salam',
//       profession: 'physicist',
//       accomplishment: 'electromagnetism theory',
//       imageId: 'bE7W1ji',
//     },
//     {
//       id: 3,
//       name: 'Percy Lavon Julian',
//       profession: 'chemist',
//       accomplishment: 'pioneering cortisone drugs, steroids and birth control pills',
//       imageId: 'IOjWm71',
//     },
//     {
//       id: 4,
//       name: 'Subrahmanyan Chandrasekhar',
//       profession: 'astrophysicist',
//       accomplishment: 'white dwarf star mass calculations',
//       imageId: 'lrWQx8l',
//     },
//     {
//       id: 5,
//       name: 'Apocalipto',
//       profession: 'chemist',
//       accomplishment: 'pioneering cortisone drugs, steroids and birth control pills',
//       imageId: 'IOjWm71',
//     },
//   ];

//   const getImageUrl = (person) => {
//     return 'https://i.imgur.com/' + person.imageId + 's.jpg';
//   };

//   const chemists = people.filter((person) => person.profession === 'chemist');

//   const listItems = people.map((person) => (
//     <li key={person.id}>
//       <img src={getImageUrl(person)} alt={person.name} />
//       <p>
//         <b>{person.name}:</b>
//         {' ' + person.profession + ' '}
//         know for {person.accomplishment}
//       </p>
//     </li>
//   ));

//   return (
//     <div>
//       <ul>{listItems}</ul>
//     </div>
//   );
// };

// export default App;
