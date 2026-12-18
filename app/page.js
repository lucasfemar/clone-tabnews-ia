import Confetti from "./confetti";

// Página estática regenerada a cada 5 minutos (ISR), em vez de renderizar
// e bater na API externa a cada requisição.
export const revalidate = 300;

const TABNEWS_URL = "https://www.tabnews.com.br";

async function getTotalContents() {
  try {
    const response = await fetch(
      `${TABNEWS_URL}/api/v1/contents?strategy=new&with_children=true&per_page=1`,
      { next: { revalidate: 300 }, signal: AbortSignal.timeout(3000) },
    );
    if (!response.ok) return null;
    // Só o header importa: descarta o corpo sem baixá-lo.
    await response.body?.cancel();
    const header = response.headers.get("x-pagination-total-rows");
    const total = header === null ? NaN : Number(header);
    return Number.isFinite(total) ? total : null;
  } catch {
    return null;
  }
}

export default async function Home() {
  const total = await getTotalContents();

  return (
    <main>
      {/* Adianta a resolução de DNS do TabNews para o clique no link ser mais
          rápido. dns-prefetch em vez de preconnect: é barato e não abre uma
          conexão que pode nunca ser usada. O React leva o <link> pro <head>. */}
      <link rel="dns-prefetch" href={TABNEWS_URL} />
      <Confetti />
      <h1>Em Construção</h1>
      <p className="message">
        Estamos nesse exato momento reconstruindo o TabNews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdos
        com valor concreto
      </p>
      <p className="total">
        {total === null
          ? "Total de conteúdos publicados indisponível no momento"
          : `${total.toLocaleString("pt-BR")} conteúdos publicados no TabNews`}
      </p>
      <a href={TABNEWS_URL} target="_blank" rel="noopener noreferrer">
        Visitar o TabNews oficial
      </a>
    </main>
  );
}
