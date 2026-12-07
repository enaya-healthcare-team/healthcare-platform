function LandingPage() {
  return (
    <main style={{ padding: "40px" }}>
      <h1>منصة عناية للخدمات الطبية المنزلية</h1>{" "}
      <p>Welcome to our healthcare platform.</p>
      <button
        style={{
          backgroundColor: "var(--color-primary)",
          color: "var(--color-text-white)",
          border: "none",
          padding: "14px 30px",
          borderRadius: "8px",
          marginTop: "20px",
        }}
      >
        احجز طبيب الآن
      </button>
    </main>
  );
}

export default LandingPage;
