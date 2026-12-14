import { existsSync } from "node:fs";
import { join } from "node:path";
import { DatabaseSync } from "node:sqlite";
const file = join(process.env.FLUXFORM_DATA_DIR || "data", "inquiries.sqlite");
if (!existsSync(file)) {
  console.log("접수된 문의가 없습니다.");
} else {
  const db = new DatabaseSync(file);
  db.exec("DELETE FROM inquiries WHERE received < unixepoch('now','-90 days')");
  const rows = db
    .prepare("SELECT * FROM inquiries ORDER BY received DESC")
    .all();
  console.log("접수 내역", rows.length, "건");
  for (const row of rows) {
    console.dir(
      {
        ...row,
        received: new Date(row.received * 1000).toLocaleString("ko-KR", {
          timeZone: "Asia/Seoul",
        }),
      },
      { maxStringLength: null },
    );
  }
  db.close();
}
