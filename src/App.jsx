import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CategoryFilter from './components/CategoryFilter';
import PostList from './components/PostList';

const App = () => {
  return(
    <main>
      <Navbar />
      <Hero />
      <div id='categories'>
        <CategoryFilter/>
      </div>
      <PostList/>
    </main>
  );
}

export default App;