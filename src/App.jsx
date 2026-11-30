import React, { useState, useEffect } from "react";
import { IMG } from "./images";
import "./App.css";

const Ico = ({ d, s = 22 }) => (
    <svg
        width={s}
        height={s}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
    >
        <path d={d} />
    </svg>
);

const P = {
    leaf: "M5 19c0-8 5-13 14-14 0 9-5 14-13 14M5 19l7-7",
    flask: "M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3",
    award: "M7 9a5 5 0 1 0 10 0a5 5 0 1 0-10 0M9 13l-1 8 4-2 4 2-1-8",
    search: "M4 11a7 7 0 1 0 14 0a7 7 0 1 0-14 0M20 20l-4-4",
    user: "M8 8a4 4 0 1 0 8 0a4 4 0 1 0-8 0M4 21c0-4 4-6 8-6s8 2 8 6",
    bag: "M6 8h12l1 12H5zM9 8a3 3 0 0 1 6 0",
    shield: "M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z",
    box: "M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10",
};

const cats = ["Powders", "Whole Spices", "Blends", "Herbs", "Seeds", "Specialty"].map(
    (c, i) => [c, IMG.cat[i]],
);
const allCats = [
    ...cats,
    ["Dry Chillies", "https://i.pinimg.com/736x/59/ed/6a/59ed6aac45f16b98157002b1cd4f7d77.jpg"],
    ["Masala Mixes", "https://i.pinimg.com/736x/72/46/cd/7246cd3e0db72ae56f3a57c7fa164be0.jpg"],
    ["Tea Spices", "https://i.pinimg.com/736x/82/64/80/8264808f4840845e96abc7f7ec60b82f.jpg"],
    ["Gift Boxes", "https://i.pinimg.com/736x/81/eb/ec/81ebec84e7f65b7cf08364a6ef52cf27.jpg"],
    ["Salt & Pepper", "https://i.pinimg.com/736x/4a/3b/37/4a3b37c2ef7e9246c626166d20abc582.jpg"],
    ["Organic", "https://i.pinimg.com/736x/46/bf/37/46bf37f4e27988f5c670b5dddd78c282.jpg"],
];

const Pouch = ({ n, c }) => (
    <div className="pouch">
        <div style={{ background: c }}>
            <small>SpiceVera</small>
            <b>{n}</b>
        </div>
    </div>
);

const prods = [
    { n: "Turmeric Powder", r: "4.9 (2.3k)", p: "$60.99", img: "https://i.pinimg.com/736x/76/e6/a6/76e6a65fd95bf356fd68848c3da37567.jpg" },
    { n: "Red Chilli Powder", r: "4.8 (1.9k)", p: "$70.49", img: "https://i.pinimg.com/736x/09/17/0b/09170bd81cf3f95026d9adaf63c21418.jpg" },
    { n: "Coriander Powder", r: "4.9 (3.1k)", p: "$53.99", img: "https://i.pinimg.com/736x/31/64/0a/31640a92765d11a4a327343a40ed1c4a.jpg" },
{ n: "Black Pepper", r: "4.9 (2.8k)", p: "$80.49", img: "https://i.pinimg.com/736x/89/32/e6/8932e6b92706108186f4e5e0e4247a5e.jpg" },
    { n: "Green Cardamom", r: "4.8 (1.2k)", p: "$110.99", c: "#3f7a3a",img:"https://i.pinimg.com/736x/1a/62/d0/1a62d0528146fd6d4efea128724c8150.jpg" },
    { n: "Cumin Powder", r: "4.7 (1.6k)", p: "$57.49", c: "#a8742a",img:"https://i.pinimg.com/736x/ee/70/91/ee7091df8604ba067895518187b73334.jpg" },
    { n: "Garam Masala", r: "4.9 (2.1k)", p: "$75.99", c: "#8a3b1f",img:"https://i.pinimg.com/736x/da/19/69/da1969dbb351c44f96ee0ab7836df88b.jpg" },
].map((x, i) => ({ ...x, img: IMG.prod[i] }));

const feats = [
    ["leaf", "Farm Sourced", "Direct from trusted growers"],
    ["shield", "Quality Tested", "Strict quality checks"],
    ["leaf", "Freshly Packed", "To lock in natural flavors"],
    ["box", "Sustainable Choice", "Good for you & the planet"],
];

const Ctx = React.createContext({});
const useA = () => React.useContext(Ctx);
const go = id => {
    const el = id === "top" ? document.body : document.getElementById(id);
    el && el.scrollIntoView({ behavior: "smooth", block: "start" });
};

const Btn = ({ c, children, on }) => (
    <a
        href="#"
        className={"btn " + c}
        onClick={e => {
            e.preventDefault();
            on && on();
        }}
    >
        {children}
    </a>
);

function Nav() {
    const A = useA();

    return (
        <header className="nav">
            <a
                className="logo"
                href="#"
                onClick={e => {
                    e.preventDefault();
                    go("top");
                }}
            >
                <Ico d={P.leaf} s={26} />
                SpiceVera
            </a>
            <nav className="links">
                {[["Home", "top"], ["Shop", "shop"], ["Collections", "collections"], ["Recipes", "recipes"], ["About", "about"]].map(
                    ([l, id]) => (
                        <a
                            key={l}
                            href="#"
                            onClick={e => {
                                e.preventDefault();
                                go(id);
                            }}
                        >
                            {l}
                        </a>
                    ),
                )}
            </nav>
            <div className="ic">
                <button className="ib" aria-label="Search" onClick={() => A.open("search")}>
                    <Ico d={P.search} s={20} />
                </button>
                <button className="ib" aria-label="Sign in" onClick={() => A.open("login")}>
                    <Ico d={P.user} s={20} />
                </button>
                <button className="ib cart" aria-label="Cart" onClick={() => A.open("cart")}>
                    <Ico d={P.bag} s={20} />
                    <b>{A.count}</b>
                </button>
            </div>
        </header>
    );
}

function Hero() {
    return (
        <section className="hero">
            <div>
                <p className="eye">Premium Spices &amp; Herbs</p>
                <h1>
                    Authentic <em>Flavors</em> From Around the World
                </h1>
                <p className="s">Handpicked, sun-dried, and packed with nature’s purest goodness.</p>
                <div className="bt">
                    <Btn c="red" on={() => go("shop")}>
                        Shop Spices →
                    </Btn>
                    <Btn on={() => go("collections")}>Explore Collections</Btn>
                </div>
                <div className="badges">
                    {[["leaf", "100% Natural"], ["flask", "No Preservatives"], ["leaf", "Rich Aroma"], ["award", "Premium Quality"]].map(
                        ([i, t]) => (
                            <span key={t}>
                                <Ico d={P[i]} s={20} />
                                {t}
                            </span>
                        ),
                    )}
                </div>
            </div>
        </section>
    );
}

function Cats() {
    const [all, setAll] = useState(false);
    const list = all ? allCats : cats;
    const A = useA();

    return (
        <section className="cats" id="collections">
            <p className="eye" style={{ color: "#8a6a55", marginBottom: 6 }}>
                Shop by Category
            </p>
            <div className="hd">
                <h2>Explore Our Spice World</h2>
                <a
                    href="#"
                    onClick={e => {
                        e.preventDefault();
                        setAll(!all);
                    }}
                >
                    {all ? "Show Less ←" : "View All Categories →"}
                </a>
            </div>
            <div className="tiles">
                {list.map(([c, src]) => (
                    <div
                        className="tile"
                        key={c}
                        onClick={() => {
                            A.toast("Browsing " + c);
                            go("shop");
                        }}
                    >
                        <img src={src} alt={c} />
                        <span>{c}</span>
                        <i>→</i>
                    </div>
                ))}
            </div>
        </section>
    );
}

function Fav() {
    const [list, setList] = useState(prods);
    const [k, setK] = useState(0);
    const A = useA();
    const go = d => {
        setList(l => (d > 0 ? [...l.slice(1), l[0]] : [l[l.length - 1], ...l.slice(0, -1)]));
        setK(x => x + 1);
    };

    useEffect(() => {
        const t = setInterval(() => go(1), 4200);
        return () => clearInterval(t);
    }, []);

    return (
        <section className="fav" id="shop">
            <div>
                <p className="eye">Best Sellers</p>
                <h2>Customer Favorites</h2>
                <p className="d">The most loved spices by home cooks and professional chefs alike.</p>
                <div className="ar">
                    <button aria-label="Previous" onClick={() => go(-1)}>←</button>
                    <button aria-label="Next" onClick={() => go(1)}>→</button>
                </div>
            </div>
            <div className="track" key={k}>
                {list.slice(0, 3).map(p => (
                    <div className="pc" key={p.n}>
                        {p.img ? <img src={p.img} alt={p.n} /> : <Pouch n={p.n} c={p.c} />}
                        <div className="nm">{p.n}</div>
                        <div className="r">
                            <b>★</b> {p.r}
                        </div>
                        <div className="pr">
                            {p.p}
                            <button aria-label="Add to cart" onClick={() => A.add(p)}>
                                <Ico d={P.bag} s={16} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

function Story() {
    const [more, setMore] = useState(false);

    return (
        <section className="story" id="about">
            <div className="arch">
                <img src={IMG.story} alt="Tea farm at sunrise" />
            </div>
            <div>
                <p className="eye" style={{ color: "#8a6a55" }}>Our Story</p>
                <h2>
                    Rooted in Nature, Crafted for <em>Your Kitchen</em>
                </h2>
                <p>
                    We bring you authentic, ethically sourced spices directly from trusted farms, preserving their natural aroma, taste, and goodness.
                </p>
                <Btn c="out" on={() => setMore(!more)}>
                    {more ? "Show Less ←" : "Read Our Story →"}
                </Btn>
                {more && (
                    <p style={{ marginTop: 18 }}>
                        From small family farms to your kitchen, every batch is sun-dried, stone-ground, and packed within days to lock in aroma. We work with growers we know by name and test every lot before it ships.
                    </p>
                )}
            </div>
            <div className="feats">
                {feats.map(([i, t, s]) => (
                    <div className="ft" key={t}>
                        <i><Ico d={P[i]} s={20} /></i>
                        <div>
                            <b>{t}</b>
                            <small>{s}</small>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

function Recipes() {
    const [i, setI] = useState(0);
    const n = IMG.slides.length;
    const A = useA();

    useEffect(() => {
        const t = setInterval(() => setI(x => (x + 1) % n), 3200);
        return () => clearInterval(t);
    }, []);

    return (
        <section className="rec" id="recipes">
            <div className="ban">
                <div>
                    <p className="eye" style={{ color: "#8a6a55" }}>Recipes &amp; Inspiration</p>
                    <h2>
                        Turn Everyday Meals Into <em>Extraordinary</em> Flavors
                    </h2>
                    <p>Discover chef-curated recipes, cooking tips, and creative ways to use our spices.</p>
                    <Btn c="red" on={() => A.open("recipes")}>
                        Explore Recipes →
                    </Btn>
                </div>
                <div className="car">
                    {IMG.slides.map((s, j) => (
                        <img key={j} src={s} className={j === i ? "on" : ""} alt={"Recipe inspiration " + (j + 1)} />
                    ))}
                    <div className="ar">
                        <button aria-label="Previous" onClick={() => setI((i + n - 1) % n)}>←</button>
                        <button aria-label="Next" onClick={() => setI((i + 1) % n)}>→</button>
                    </div>
                    <div className="dots">
                        {IMG.slides.map((_, j) => (
                            <i key={j} className={j === i ? "on" : ""} onClick={() => setI(j)} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

function Footer() {
    const A = useA();
    const [em, setEm] = useState("");
    const sub = () => {
        /^\S+@\S+\.\S+$/.test(em)
            ? (A.toast("Subscribed! Check your inbox"), setEm(""))
            : A.toast("Enter a valid email address");
    };
    const dest = {
        "All Products": "shop",
        "Spice Powders": "collections",
        "Whole Spices": "collections",
        "Blends & Mixes": "collections",
        "Herbs & Seasonings": "collections",
        "About Us": "about",
        "Our Farms": "about",
        Sustainability: "about",
    };
    const col = (t, a) => (
        <div>
            <h4>{t}</h4>
            {a.map(x => (
                <a
                    key={x}
                    href="#"
                    onClick={e => {
                        e.preventDefault();
                        dest[x] ? go(dest[x]) : A.toast(x + " page coming soon");
                    }}
                >
                    {x}
                </a>
            ))}
        </div>
    );

    return (
        <footer>
            <div>
                <a
                    className="logo"
                    href="#"
                    onClick={e => {
                        e.preventDefault();
                        go("top");
                    }}
                >
                    <Ico d={P.leaf} s={26} />
                    SpiceVera
                </a>
                <p>Premium spices for flavorful, healthier, and more joyful cooking.</p>
                <div className="soc">
                    {["IG", "f", "YT", "P", "TT"].map(x => (
                        <button key={x} aria-label={x} onClick={() => A.toast("Social link coming soon")}>
                            {x}
                        </button>
                    ))}
                </div>
            </div>
            {col("Shop", ["All Products", "Spice Powders", "Whole Spices", "Blends & Mixes", "Herbs & Seasonings"])}
            {col("Company", ["About Us", "Our Farms", "Sustainability", "Quality & Safety", "Contact Us"])}
            {col("Help", ["FAQs", "Shipping & Returns", "Payment Methods", "Privacy Policy", "Terms & Conditions"])}
            <div>
                <h4>Stay in the Flavor Loop</h4>
                <p style={{ margin: 0 }}>Get recipes, special offers, and new arrivals in your inbox.</p>
                <div className="nl">
                    <input
                        value={em}
                        onChange={e => setEm(e.target.value)}
                        onKeyDown={e => e.key === "Enter" && sub()}
                        placeholder="Enter your email address"
                        aria-label="Email"
                    />
                    <button aria-label="Subscribe" onClick={sub}>→</button>
                </div>
            </div>
        </footer>
    );
}

const Modal = ({ close, children }) => (
    <div className="ov" onClick={close}>
        <div className="md" onClick={e => e.stopPropagation()}>
            <button className="x" aria-label="Close" onClick={close}>×</button>
            {children}
        </div>
    </div>
);

const money = n => "$" + n.toFixed(2);

function CartView({ cart, setCart, total, close, toast }) {
    const chg = (n, d) =>
        setCart(c => c.map(x => (x.n === n ? { ...x, q: x.q + d } : x)).filter(x => x.q > 0));

    if (!cart.length) {
        return (
            <>
                <h3>Your cart</h3>
                <p style={{ color: "var(--muted)" }}>Your cart is empty.</p>
                <Btn c="red" on={() => { close(); go("shop"); }}>
                    Shop spices →
                </Btn>
            </>
        );
    }

    return (
        <>
            <h3>Your cart</h3>
            {cart.map(x => (
                <div className="row" key={x.n}>
                    <span>{x.n}</span>
                    <span className="q">
                        <button onClick={() => chg(x.n, -1)}>−</button> {x.q} <button onClick={() => chg(x.n, 1)}>+</button>
                    </span>
                    <b>{money(x.q * parseFloat(x.p.slice(1)))}</b>
                </div>
            ))}
            <div className="row">
                <span>Total</span>
                <b>{money(total)}</b>
            </div>
            <div style={{ marginTop: 16 }}>
                <Btn c="red" on={() => { setCart([]); close(); toast("Order placed. Thank you!"); }}>
                    Checkout →
                </Btn>
            </div>
        </>
    );
}

function SearchView({ add }) {
    const [q, setQ] = useState("");
    const r = prods.filter(p => p.n.toLowerCase().includes(q.toLowerCase()));

    return (
        <>
            <h3>Search spices</h3>
            <input autoFocus placeholder="Search turmeric, pepper…" value={q} onChange={e => setQ(e.target.value)} />
            {r.length ? (
                r.map(p => (
                    <div className="row" key={p.n}>
                        <span>{p.n}</span>
                        <b>{p.p}</b>
                        <Btn c="red" on={() => add(p)}>Add</Btn>
                    </div>
                ))
            ) : (
                <p style={{ color: "var(--muted)" }}>No spices found.</p>
            )}
        </>
    );
}

function LoginView({ done, toast }) {
    const [e, setE] = useState("");
    const [p, setP] = useState("");
    const ok = () => {
        if (!/^\S+@\S+\.\S+$/.test(e) || p.length < 4) return toast("Enter a valid email and password");
        done();
        toast("Signed in");
    };

    return (
        <>
            <h3>Sign in</h3>
            <input placeholder="Email" value={e} onChange={x => setE(x.target.value)} />
            <input type="password" placeholder="Password" value={p} onChange={x => setP(x.target.value)} />
            <Btn c="red" on={ok}>Sign in →</Btn>
        </>
    );
}

const recs = [
    "Chilli Heat Blend",
    "Pepper & Herb Rub",
    "Golden Turmeric Mix",
    "Garam Masala Classic",
    "Whole Spice Tadka",
];

function RecView({ toast }) {
    return (
        <>
            <h3>Chef-curated recipes</h3>
            <div className="rg">
                {recs.map((r, i) => (
                    <div key={r}>
                        <img src={IMG.slides[i]} alt={r} />
                        <div className="row" style={{ border: 0 }}>
                            <span>{r}</span>
                            <Btn c="out" on={() => toast(r + " recipe coming soon")}>View</Btn>
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
}

function App() {
    const [cart, setCart] = useState([]);
    const [modal, setModal] = useState(null);
    const [msg, setMsg] = useState("");
    const toast = m => {
        setMsg(m);
        clearTimeout(window._t);
        window._t = setTimeout(() => setMsg(""), 2200);
    };
    const add = p => {
        setCart(c =>
            c.find(x => x.n === p.n)
                ? c.map(x => (x.n === p.n ? { ...x, q: x.q + 1 } : x))
                : [...c, { n: p.n, p: p.p, q: 1 }],
        );
        toast(p.n + " added to cart");
    };
    const count = cart.reduce((s, x) => s + x.q, 0);
    const total = cart.reduce((s, x) => s + x.q * parseFloat(x.p.slice(1)), 0);
    const close = () => setModal(null);

    return (
        <Ctx.Provider value={{ count, add, toast, open: setModal }}>
            <Nav />
            <Hero />
            <Cats />
            <Fav />
            <Story />
            <Recipes />
            <Footer />
            {modal && (
                <Modal close={close}>
                    {modal === "cart" ? (
                        <CartView cart={cart} setCart={setCart} total={total} close={close} toast={toast} />
                    ) : modal === "search" ? (
                        <SearchView add={add} />
                    ) : modal === "login" ? (
                        <LoginView done={close} toast={toast} />
                    ) : (
                        <RecView toast={toast} />
                    )}
                </Modal>
            )}
            {msg && <div className="toast">{msg}</div>}
        </Ctx.Provider>
    );
}

export default App;