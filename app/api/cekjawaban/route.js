export async function GET(request) {
  const jawaban = request.nextUrl.searchParams.get("angka");

  if (jawaban === "3") {
    return new Response("Benar!");
  } else {
    return new Response("Salah!");
  }
}
