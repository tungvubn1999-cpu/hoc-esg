// Gộp ngay-XX/bai-N.json thành app/lessons.json, mỗi bài một dòng.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const rows = [];
for (const dir of readdirSync(".").filter((d) => /^ngay-\d+$/.test(d)).sort()) {
  const day = Number(dir.slice(5));
  for (const file of readdirSync(dir).filter((f) => /^bai-\d+\.json$/.test(f)).sort()) {
    const n = Number(file.match(/\d+/)[0]);
    const lesson = JSON.parse(readFileSync(`${dir}/${file}`, "utf8"));
    for (const q of lesson.quiz) {
      if (!q.options.includes(q.correct_answer)) {
        throw new Error(`${dir}/${file}: correct_answer không có trong options: ${q.question}`);
      }
    }
    rows.push(JSON.stringify({ id: `bai-${day}-${n}`, day, n, ...lesson }));
  }
}
writeFileSync("app/lessons.json", `[\n${rows.join(",\n")}\n]\n`);
console.log(`Đã gộp ${rows.length} bài.`);
