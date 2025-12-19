import React from 'react';
import './page.css';


export default function Home() {
  return (
    <>
      <main >
        <div >
          <h1 className='text-4xl font-bold mb-4 text-red-600'>Welcome to the Practice Page</h1>

        </div>

        < a href="/about" className="text-lg text-green-500 underline">Go to About Page</a>
        <a href="/profile" className="text-lg text-red-500 underline ml-4">Go to Shiva Page</a>
        <a href='/dashboard' className="text-lg text-red-500 underline ml-4">Go to dashboard Page</a>
      </main>
    </>
  );
}
