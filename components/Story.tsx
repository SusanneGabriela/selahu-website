export default function Story() {
  return (
    <section
      style={{
        background: "#f8f4ef",
        color: "#0f1f17",
        padding: "100px 20px",
        textAlign: "center",
      }}
    >
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <h2
          style={{
            fontSize: "3rem",
            marginBottom: 20,
          }}
        >
          Change doesn't happen overnight.
        </h2>

        <p
          style={{
            fontSize: "1.3rem",
            maxWidth: 700,
            margin: "0 auto 60px",
            lineHeight: 1.8,
            opacity: 0.8,
          }}
        >
          Every small decision is a vote for the person you're becoming.
          Over time, those votes grow into something beautiful.
        </p>

        <img
          src="/story.jpg"
          alt="Selahu Story"
          style={{
            width: "100%",
            borderRadius: 30,
            boxShadow: "0 25px 70px rgba(0,0,0,.18)",
          }}
        />
      </div>
    </section>
  );
}