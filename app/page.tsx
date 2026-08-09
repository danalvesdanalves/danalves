const linkStyle = { textDecoration: "underline" };

export default function Home() {
  return (
    <main
      style={{
        width: 402,
        padding: 36,
        boxSizing: "border-box",
      }}
    >
      <div>Dan Alves</div>

      <div style={{ height: "1em" }} />

      <div>
        Call:{" "}
        <a href="tel:+19736186887" style={linkStyle}>
          +1 973 618 6887
        </a>
      </div>
      <div>
        Write:{" "}
        <a href="mailto:da@comunal.nyc" style={linkStyle}>
          da@comunal.nyc
        </a>
      </div>

      <div style={{ height: "1em" }} />

      <div>
        Currently building{" "}
        <a
          href="https://comunal.nyc"
          target="_blank"
          rel="noopener noreferrer"
          style={linkStyle}
        >
          Comunal
        </a>
      </div>
      <div>Raised $325K @ $2.5M</div>

      <div style={{ height: "1em" }} />

      <div>
        IG:{" "}
        <a
          href="https://instagram.com/dalves"
          target="_blank"
          rel="noopener noreferrer"
          style={linkStyle}
        >
          @dalves
        </a>
      </div>
      <div>
        X:{" "}
        <a
          href="https://x.com/finke"
          target="_blank"
          rel="noopener noreferrer"
          style={linkStyle}
        >
          @finke
        </a>
      </div>
    </main>
  );
}
