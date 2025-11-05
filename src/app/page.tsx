import Image from "next/image";

export default function Home() {
  return (
    <div>
      <article>
        <div>
          <h1>Discover digital art & Collect NFTs</h1>
          <p>NFT marketplace UI created with Anima for Figma. Collect, buy and sell art from more than 20k NFT artists.</p>
          <button>Get Started</button>
          <div>
            <ul>
              <li>
                <span>240k+</span>
                <span>Total Sale</span>
              </li>
              <li>
                <span>240k+</span>
                <span>Total Sale</span>
              </li>
              <li>
                <span>240k+</span>
                <span>Total Sale</span>
              </li>
            </ul>
          </div>
        </div>
        <div>image</div>
      </article>

      <article>
        <div>
          <h2>Trending Collection</h2>
          <p>Checkout our weekly updated trending collection.</p>
          <div>
            <ul>
              <li>
                <div>
                  <img src={"/"} alt={"img"}/>
                  <div>list</div>
                  <p>DSGN Animals</p>
                  <span>author</span>
                </div>
              </li>
              <li>
                <div>
                  <img src={"/"} alt={"img"}/>
                  <div>list</div>
                  <p>DSGN Animals</p>
                  <span>author</span>
                </div>
              </li>
              <li>
                <div>
                  <img src={"/"} alt={"img"}/>
                  <div>list</div>
                  <p>DSGN Animals</p>
                  <span>author</span>
                </div>
              </li>
            </ul>
          </div>
        </div>
        <div>image</div>
      </article>

      <article>
        <div>
          <h2>Top creators</h2>
          <p>Checkout Top Rated Creators on the NFT Marketplace</p>
          <button>View Rankings</button>
          <div>
            <ul>
              <li>Creator</li>
              <li>Creator</li>
              <li>Creator</li>
            </ul>
          </div>
        </div>
        <div>image</div>
      </article>

    </div>
  );
}
