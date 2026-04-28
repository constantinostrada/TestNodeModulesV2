import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "testchachenodev2 — Home",
};

export default function HomePage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "2rem",
        gap: "2rem",
      }}
    >
      <div style={{ textAlign: "center", maxWidth: "640px" }}>
        <h1
          style={{
            fontSize: "2.5rem",
            fontWeight: 700,
            background: "linear-gradient(135deg, #6c63ff, #9d97ff)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            marginBottom: "0.5rem",
          }}
        >
          testchachenodev2
        </h1>
        <p style={{ color: "var(--color-text-muted)", fontSize: "1.1rem" }}>
          Next.js · TypeScript · Clean Architecture
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "1rem",
          width: "100%",
          maxWidth: "860px",
        }}
      >
        <Card
          title="Domain Layer"
          description="Entities, Value Objects, Domain Services, Repository Interfaces. Zero external dependencies."
          path="src/domain/"
        />
        <Card
          title="Application Layer"
          description="Use Cases, DTOs, Mappers. Orchestrates domain objects. No I/O."
          path="src/application/"
        />
        <Card
          title="Infrastructure Layer"
          description="Repository implementations, DB clients, HTTP clients, external adapters."
          path="src/infrastructure/"
        />
        <Card
          title="Interfaces Layer"
          description="Next.js API routes, controllers. Thin adapters between HTTP and use cases."
          path="src/interfaces/"
        />
      </div>

      <div
        style={{
          background: "var(--color-surface)",
          border: "1px solid var(--color-border)",
          borderRadius: "var(--radius)",
          padding: "1.5rem 2rem",
          maxWidth: "640px",
          width: "100%",
        }}
      >
        <h2
          style={{ fontSize: "1rem", fontWeight: 600, marginBottom: "0.75rem", color: "#9d97ff" }}
        >
          REST API — try it out
        </h2>
        <pre
          style={{
            fontSize: "0.8rem",
            color: "var(--color-text-muted)",
            overflowX: "auto",
            lineHeight: 1.8,
          }}
        >
          {`GET    /api/users
POST   /api/users        { firstName, lastName, email }
GET    /api/users/:id
PATCH  /api/users/:id    { firstName?, lastName?, email? }
DELETE /api/users/:id`}
        </pre>
      </div>
    </main>
  );
}

function Card({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}) {
  return (
    <div
      style={{
        background: "var(--color-surface)",
        border: "1px solid var(--color-border)",
        borderRadius: "var(--radius)",
        padding: "1.25rem",
        display: "flex",
        flexDirection: "column",
        gap: "0.5rem",
      }}
    >
      <h3 style={{ fontSize: "1rem", fontWeight: 600, color: "var(--color-text)" }}>{title}</h3>
      <p style={{ fontSize: "0.875rem", color: "var(--color-text-muted)", flex: 1 }}>
        {description}
      </p>
      <code style={{ fontSize: "0.75rem", color: "var(--color-primary-light)" }}>{path}</code>
    </div>
  );
}
