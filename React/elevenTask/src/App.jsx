import './App.css'

const imageBase = 'https://images.contentstack.io/v3/assets/bltbb619fd5c667ba2d'

const heroImages = {
  desktop: `${imageBase}/blt3a98de6a0b7cb07d/69d92c600830ae93bc92a525/WaffleSandwich-Hero-26-7E-dfg.png`,
  tablet: `${imageBase}/blt345424c1ddc80cbc/69d92c6b0830ae1d6e92a529/WaffleSandwich-Hero-26-7E-tfg.png`,
  mobile: `${imageBase}/blt9c2c4658f73a87b9/69d92c789054692e7822af3e/WaffleSandwich-Hero-26-7E-mfg.png`,
}

const promos = [
  {
    title: 'Get 7NOW Delivery',
    body: '$7 off your first 7NOW Delivery order with code GET7NOW.',
    image: `${imageBase}/blt9382ac8aa14c370b/69a0c0657faa5f0e63ff553b/7NOW-26-HP-Tile.png`,
    cta: 'Order Now',
  },
  {
    title: 'Scan. Sip. Score.',
    body: 'Buy a qualifying drink, scan your app, and keep the rewards coming.',
    image: `${imageBase}/blt32569a1f18735ff8/69a5fa34c461db6ca56a2e17/ScanSipScore-26-HP-Tile.png`,
    cta: 'Learn More',
  },
]

const articles = [
  {
    title: 'What is espresso?',
    image: `${imageBase}/blt7e13ab51f185e522/661ec8fae9e60354c23930a9/WhatIsEspresso-Hero-ContentHub.jpg`,
  },
  {
    title: 'Taste the difference',
    image: `${imageBase}/blt7c566d284686ee5e/65a804a1c3bf062252fdee3d/TasteTheDifference-Hero-ContentHub.jpg`,
  },
  {
    title: 'What is a latte?',
    image: `${imageBase}/bltab2fa2d16ea37e27/6539873e68c1012e294b0706/WhatIsALatte-Hero-ContentHub.jpg`,
  },
]

function App() {
  return (
    <div className="site-shell">
      <header className="topbar">
        <button className="hamburger" aria-label="Open navigation">
          <span></span>
          <span></span>
          <span></span>
        </button>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#food">Food</a>
          <a href="#drinks">Drinks</a>
          <a href="#rewards">7REWARDS</a>
          <a href="#delivery">Order 7NOW Delivery</a>
          <a href="#collection">Shop 7Collection</a>
        </nav>
        <a className="brand" href="/" aria-label="7-Eleven home">
          <img src="https://www.7-eleven.com/assets/img/header/7e-logo-color.svg" alt="7-Eleven" />
        </a>
        <div className="nav-actions">
          <a className="store-link" href="#locator">Find a Store</a>
          <a className="order-button" href="#delivery">Order Now</a>
        </div>
      </header>

      <main id="main-content">
        <section className="hero" id="food">
          <div className="hero-copy">
            <p className="eyebrow">Limited-time offer</p>
            <h1>A Lil' Savory, A Lil' Sweet</h1>
            <p>
              Wake up with a sausage, egg and cheese waffle sandwich for only $3 with
              7REWARDS.
            </p>
            <div className="hero-actions">
              <a className="primary-button" href="#locator">Find a Store</a>
              <a className="secondary-button" href="#rewards">Join 7REWARDS</a>
            </div>
          </div>
          <picture className="hero-art">
            <source media="(max-width: 680px)" srcSet={heroImages.mobile} />
            <source media="(max-width: 1024px)" srcSet={heroImages.tablet} />
            <img src={heroImages.desktop} alt="7-Eleven waffle breakfast sandwich offer" />
          </picture>
        </section>

        <section className="promo-grid" id="delivery" aria-label="Promotions">
          {promos.map((promo) => (
            <article className="promo-card" key={promo.title}>
              <img src={promo.image} alt="" />
              <div>
                <h2>{promo.title}</h2>
                <p>{promo.body}</p>
                <a href="#promo">{promo.cta}</a>
              </div>
            </article>
          ))}
        </section>

        <section className="dew-feature" id="drinks">
          <div className="dew-copy">
            <p className="eyebrow">Exclusive flavor</p>
            <h2>MTN DEW Infinite Swirl</h2>
            <p>
              Bright pineapple berry flavor made for a convenience-store run, a cold
              cup, and a reward scan.
            </p>
            <a className="primary-button dark" href="#locator">Find It Near You</a>
          </div>
          <picture>
            <source
              media="(max-width: 680px)"
              srcSet={`${imageBase}/blt501d066aabbcb90b/69ca9daac242621fc45b470a/MtnDewBronco-mfg.png`}
            />
            <source
              media="(max-width: 1024px)"
              srcSet={`${imageBase}/bltb28ed7284b327903/69ca92cae0856f0f5df8ceab/MtnDewBronco-tfg.png`}
            />
            <img
              src={`${imageBase}/blt7e3c6fc960fee33b/69ca95b1310e3402eb5f1b08/MtnDewBronco-dfg2.png`}
              alt="MTN DEW Infinite Swirl bottles and Bronco promotion"
            />
          </picture>
        </section>

        <section className="rewards-band" id="rewards">
          <div>
            <p className="eyebrow">7REWARDS</p>
            <h2>Deals, points, and fuel savings live in the app.</h2>
          </div>
          <a className="secondary-button light" href="#download">Get the App</a>
        </section>

        <section className="content-hub">
          <div className="section-heading">
            <p className="eyebrow">Fresh reads</p>
            <h2>From coffee know-how to craveable ideas</h2>
          </div>
          <div className="article-grid">
            {articles.map((article) => (
              <article className="article-card" key={article.title}>
                <img src={article.image} alt="" />
                <h3>{article.title}</h3>
                <a href="#article">Read More</a>
              </article>
            ))}
          </div>
        </section>

        <section className="collection" id="collection">
          <picture>
            <source
              media="(max-width: 680px)"
              srcSet={`${imageBase}/blt95a3b3d30e450b5b/698a1d17626f6461554723b0/7Collection-Homepage-mbg.png`}
            />
            <source
              media="(max-width: 1024px)"
              srcSet={`${imageBase}/blt033f79cec0ab4a16/698a17f2bf8f68f5fff762a0/7Collection-Homepage-tbg.png`}
            />
            <img
              src={`${imageBase}/blt5cfd9a7d2251d8fc/698a1adde1dd636ca7a14761/7Collection-Homepage-dbg.png`}
              alt="7Collection apparel and accessories"
            />
          </picture>
          <div className="collection-copy">
            <img
              src={`${imageBase}/blt077a515172276b19/69a8531c0b360ace9ab8f1c7/7Collection-Homepage-Logo-Pill.png`}
              alt="7Collection"
            />
            <a className="primary-button" href="#shop">Shop Now</a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <strong>LET'S SOCIALIZE</strong>
        <div>
          <a href="#instagram">Instagram</a>
          <a href="#twitter">Twitter</a>
          <a href="#facebook">Facebook</a>
          <a href="#youtube">YouTube</a>
          <a href="#tiktok">TikTok</a>
        </div>
      </footer>
    </div>
  )
}

export default App
