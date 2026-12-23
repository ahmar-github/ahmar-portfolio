const fs = require("fs");
let s = fs.readFileSync("prisma/schema.prisma", "utf8");
if (!s.includes("model SiteSetting")) {
  s += `\nmodel SiteSetting {\n  id        String   @id @default("singleton")\n  data      String   @default("{}")\n  updatedAt DateTime @updatedAt\n}\n`;
  fs.writeFileSync("prisma/schema.prisma", s, "utf8");
  console.log("Added SiteSetting model");
} else {
  console.log("SiteSetting already exists");
}
