<!doctype html>
Marketplace | SWACHH
Retailer reference listings · availability may vary

    <a class="brand" href="index.html"><span class="logo">↻</span> SWACHH</a>
    <button class="menu-toggle" aria-label="Open navigation">Menu</button>
    <nav class="navlinks" aria-label="Main navigation">
      <a href="index.html" data-nav="home">Home</a>
      <a href="marketplace.html" data-nav="shop">Shop</a>
      <a href="pilot.html" data-nav="returns">Return &amp; earn</a>
      <a href="rewards.html" data-nav="rewards">Rewards</a>
      <a href="orders.html" data-nav="orders">Orders</a>
      <a href="about.html" data-nav="about">About</a>
    </nav>
    <div class="navcta">
      <a class="btn btn-outline" href="signin.html">Sign in</a>
      <button class="btn btn-soft" data-open-cart>Basket <span id="cartCount">0</span></button>
      <a class="btn btn-primary" href="pilot.html">Join the pilot</a>
    </div>

Home / Marketplace

      <div>
        <div class="eyebrow">THE SWACHH MARKETPLACE</div>
        <h1>Everyday essentials,<br><em>closer to home.</em></h1>
        <p>Browse selected non-perishable products, compare reference prices and visit retailer listings.</p>
      </div>
      <div class="market-promo">
        <span>GOOD FOR EVERYDAY</span>
        <strong>Shop local.<br>Choose reusable.</strong>
        <small>Small choices, lighter footprint.</small>
        <a href="#catalog">Explore the collection</a>
      </div>
    </div>
    <div class="market-search">
      <label class="sr-only" for="productSearch">Search the marketplace</label>
      <input id="productSearch" type="search" placeholder="Search products, categories and shops">
      <button type="button" id="searchProducts" aria-label="Search">Search</button>
    </div>
    <div class="market-meta">
      <span>Retailer reference prices · availability may vary</span>
      <span>Product reference catalogue</span>
    </div>

↻

      <span>THE SWACHH LOOP</span>
      <h2>Finished with a bottle? Bring it back.</h2>
      <p>Log a sample return, earn demo points and explore the rewards journey.</p>
    </div>
    <a class="return-cta" href="pilot.html">Return &amp; earn rewards</a>
    <a class="return-secondary" href="rewards.html">View rewards wallet</a>

      <div>
        <div class="eyebrow">CURATED FOR YOUR DAY</div>
        <h2>Shop the marketplace</h2>
        <p>Browse non-perishable products from familiar brands.</p>
      </div>
      <button class="btn btn-primary basket-action" data-open-cart>
        Basket <span id="cartCount">0</span>
      </button>
    </div>

    <div class="catalog-tools">
      <div class="toolbar">
        <button class="chip active" data-filter="all">All products</button>
        <button class="chip" data-filter="electronics">Electronics</button>
        <button class="chip" data-filter="personal">Personal care</button>
        <button class="chip" data-filter="home">Home and kitchen</button>
      </div>
      <label class="sort-control">
        Sort by
        <select id="productSort" aria-label="Sort products">
          <option value="featured">Featured</option>
          <option value="price-low">Price: low to high</option>
          <option value="price-high">Price: high to low</option>
          <option value="name">Name</option>
        </select>
      </label>
    </div>

    <div class="results-count" id="resultsCount" aria-live="polite"></div>
    <div class="products" id="products"></div>

    <div class="notice market-disclosure">
      Prices are retailer references and may change. Basket and checkout are simulated; SWACHH does not process payments or fulfil orders.
    </div>

    <div class="footer-grid">
      <div>
        <a class="brand" href="index.html"><span class="logo">↻</span> SWACHH</a>
        <p>Local commerce, circular future.</p>
        <span class="creator">Created by Hrishab Shukla · Class IX</span>
      </div>
      <div>
        <h4>Explore</h4>
        <div class="footer-links">
          <a href="ecoreward.html">EcoReward Loop</a>
          <a href="rewards.html">Rewards</a>
          <a href="pilot.html">Pilot dashboard</a>
        </div>
      </div>
      <div>
        <h4>Important</h4>
        <p>Demo basket only. No payments, delivery or real orders.</p>
      </div>
    </div>
    <div class="copyright">
      <span>© 2026 SWACHH</span>
      <span>Student project prototype</span>
    </div>

    <div class="modalhead">
      <div>
        <span class="drawer-kicker">YOUR ORDER</span>
        <h2 id="cartTitle">Basket &amp; checkout</h2>
      </div>
      <button class="close" onclick="closeCart()" aria-label="Close basket">×</button>
    </div>
    <div class="drawer-progress">
      <span class="step-current">1 · Basket</span>
      <span>2 · Review</span>
    </div>
    <div id="cartItems"></div>
    <div id="cartSummary"></div>
    <p class="drawer-note">Demo only: no payment is collected and no real order is placed.</p>
    <button class="btn btn-primary drawer-checkout" onclick="checkoutDemo()">Continue to checkout</button>
    <a class="drawer-continue" href="#catalog" onclick="closeCart()">Continue shopping</a>

⌂Home ⌕Shop ↻Return ♧Rewards ▤Orders ♙Account
