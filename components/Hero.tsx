export default function Hero() {
  return (
    <section
      style={{
        minHeight: "100vh",
        background: "#0f1f17",
        color: "#f8f4ef",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "2rem",
      }}
    >
      <div style={{ maxWidth: 760 }}>
        <img
          src="/logo.png"
          alt="Selahu"
          style={{
            width: 110,
            marginBottom: 30,
          }}
        />

        <h1
          style={{
            fontSize: "4rem",
            marginBottom: 20,
          }}
        >
          Selahu
        </h1>

        <h2
          style={{
            fontSize: "2rem",
            fontWeight: 400,
            marginBottom: 40,
          }}
        >
          Become the person you want to be.
        </h2>

        <p
          style={{
            fontSize: "1.3rem",
            lineHeight: 1.8,
            opacity: .9,
          }}
        >
          There are two ways to change your life.
          <br /><br />
          You can chase goals.
          <br /><br />
          Or you can become the kind of person
          <br />
          who naturally achieves them.
        </p>

        <button
          style={{
            marginTop: 50,
            background: "#b7dd8d",
            color: "#0f1f17",
            border: "none",
            padding: "18px 42px",
            borderRadius: 999,
            fontSize: "1rem",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          Join the Waitlist
        </button>
      </div>
    </section>
  );
}