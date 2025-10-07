export default function QuizPage() {
  const cekJawaban = async () => {
    const res = await fetch("/api/cekjawaban?angka=3");
    const data = await res.text();
    alert(data);
  };

  return (
    <div style={{ padding: "2rem", fontFamily: "Arial" }}>
      <h1>Kuis Matematika Dasar</h1>
      <p>1 + 2 = ?</p>
      <button onClick={cekJawaban}>Jawaban 3</button>
    </div>
  );
}
