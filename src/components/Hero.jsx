import SearchBar from './SearchBar';

const Hero = () => {
    return(
        <section className='hero'>
        <svg
            viewBox="0 0 160 145"
            width="120"
            height="110"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label="Chuppah wedding illustration"
          >
        <path
            d="M31 57 Q80 8 129 57 L124 65 Q80 27 36 65 Z"
            fill="#C4775D"
        />
        <path
            d="M39 62 L39 116 M121 62 L121 116"
            stroke="#C4775D"
            strokeWidth="4"
            strokeLinecap="round"
        />
        <circle cx="73" cy="87" r="9"
            fill="none" stroke="#A95F48" strokeWidth="2.5" />
        <circle cx="87" cy="87" r="9"
            fill="none" stroke="#A95F48" strokeWidth="2.5" />
        <path d="M20 34 L23 42 L31 45 L23 48 L20 56 L17 48 L9 45 L17 42Z"
            fill="#D9AD82" />
        <path d="M139 26 L141 32 L147 34 L141 36 L139 42 L137 36 L131 34 L137 32Z"
            fill="#D9AD82" />
        </svg>
        <h1>Find inspiration for your special day</h1>
        <h2>Discover inspiration for your perfect wedding.</h2>
        <p>Explore real conversations, creative ideas and inspiration from the wedding community.</p>
        <SearchBar/>
      </section>
    )
}

export default Hero;