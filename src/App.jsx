
import mango from '/mango.png'
import './App.css'

/**
 * App component - Landing page for fruit juice products
 * @returns {JSX.Element} The rendered App component
 */
function App() {
  return (
    <main>
      <div className="logo">
        <img src="./logo.png" alt="logo" width={125} />
      </div>

      <nav className="nav">
        <div className="nav__dot" onClick={() => document.getElementById('mango').scrollIntoView({ behavior: 'smooth' })} />
        <div className="nav__dot" onClick={() => document.getElementById('orange').scrollIntoView({ behavior: 'smooth' })} />
        <div className="nav__dot" onClick={() => document.getElementById('apple').scrollIntoView({ behavior: 'smooth' })} />
      </nav>

      <section id="mango" className="section section--mango">
        <div className="section__content">
          <div className="image-container">
            <img
              src={mango}
              className="section__image"
              alt="Fresh mango fruit"
            />
          </div>
          <div className="section__text">
            <h1 className="section__title">MANGO</h1>
            <p className="section__description">
              This juice is made from the top class mangoes that are
              handpicked by me personally
            </p>
          </div>
        </div>
      </section>

      <section id="orange" className="section section--orange">
        <div className="section__content">
          <div className="image-container">
            <img
              src="/orange.png"
              className="section__image"
              alt="Fresh orange fruit"
            />
          </div>
          <div className="section__text">
            <h1 className="section__title">ORANGE</h1>
            <p className="section__description">
              Sweet and tangy oranges sourced from the finest orchards,
              packed with vitamin C
            </p>
          </div>
        </div>
      </section>

      <section id="apple" className="section section--apple">
        <div className="section__content">
          <div className="image-container">
            <img
              src="/apple.png"
              className="section__image"
              alt="Fresh apple fruit"
            />
          </div>
          <div className="section__text">
            <h1 className="section__title">APPLE</h1>
            <p className="section__description">
              Crisp and refreshing apple juice made from premium
              hand-selected apples
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}

export default App
