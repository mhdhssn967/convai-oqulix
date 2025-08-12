import './App.css';
import { PixelStreamComponent } from '@convai/experience-embed';

function App() {
  return (
    <>
      <h1>Oqulix</h1>
      <h2>Happy Moves</h2>
      <div style={{ width: '800px', height: '600px' }}>
        <PixelStreamComponent expId="6f81ebb6-774e-11f0-84ee-42010a7be01f" />
      </div>
    </>
  );
}

export default App;
