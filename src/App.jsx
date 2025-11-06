import Header from './components/Header';
import Section from './components/Section';
import ViewCart from './components/ViewCart';
import Section2 from './components/section2';
import Footer from './components/Footer';
import styles from './App.module.css';

function App() {
  return (
    <div className={styles.container}>
      <Header />
      <Section />
      <ViewCart />
      <Section2 />
      <Footer />
    </div>
  );
}

export default App;
